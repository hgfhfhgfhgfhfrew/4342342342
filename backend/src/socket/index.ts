import { Server as SocketServer } from 'socket.io';
import { Server as HttpServer } from 'http';
import { verifyAccessToken } from '../utils/jwt';
import Attack from '../models/Attack';
import Domain from '../models/Domain';
import Notification from '../models/Notification';
import { generateRandomAttack, shouldGenerateAttack } from '../utils/attackGenerator';
import { NotificationType } from '../types';

export const initializeSocket = (httpServer: HttpServer) => {
  const io = new SocketServer(httpServer, {
    cors: {
      origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
      credentials: true
    }
  });

  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) {
        return next(new Error('Authentication error'));
      }

      const decoded = verifyAccessToken(token);
      socket.data.user = decoded;
      next();
    } catch (error) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket) => {
    const userId = socket.data.user.userId;
    console.log(`User connected: ${userId}`);

    socket.join(`user_${userId}`);

    socket.on('get_stats', async () => {
      try {
        const stats = await getRealtimeStats(userId);
        socket.emit('stats_update', stats);
      } catch (error) {
        console.error('Error getting stats:', error);
      }
    });

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${userId}`);
    });
  });

  startAttackSimulation(io);

  return io;
};

const getRealtimeStats = async (userId: string) => {
  const now = new Date();
  const last24Hours = new Date(now.getTime() - 24 * 60 * 60 * 1000);

  const [totalAttacks, blockedAttacks] = await Promise.all([
    Attack.countDocuments({ userId, timestamp: { $gte: last24Hours } }),
    Attack.countDocuments({ userId, isBlocked: true, timestamp: { $gte: last24Hours } })
  ]);

  return {
    totalAttacks,
    blockedAttacks,
    successfulRequests: Math.floor(Math.random() * 10000) + 5000
  };
};

const startAttackSimulation = (io: SocketServer) => {
  setInterval(async () => {
    try {
      const domains = await Domain.find({ isProtected: true });

      for (const domain of domains) {
        if (shouldGenerateAttack()) {
          const attackData = generateRandomAttack(
            domain.userId.toString(),
            domain._id.toString()
          );

          const attack = await Attack.create(attackData);

          io.to(`user_${domain.userId}`).emit('new_attack', {
            attack: {
              ...attack.toObject(),
              domainId: { domain: domain.domain }
            }
          });

          if (attack.isBlocked) {
            const notification = await Notification.create({
              userId: domain.userId,
              type: NotificationType.NEW_ATTACK,
              title: 'Attack Blocked',
              message: `Attack from ${attack.sourceIp} has been blocked on ${domain.domain}`,
              metadata: {
                attackId: attack._id,
                attackType: attack.type,
                sourceIp: attack.sourceIp
              }
            });

            io.to(`user_${domain.userId}`).emit('notification', notification);
          }

          const stats = await getRealtimeStats(domain.userId.toString());
          io.to(`user_${domain.userId}`).emit('stats_update', stats);
        }
      }
    } catch (error) {
      console.error('Attack simulation error:', error);
    }
  }, 5000);
};
