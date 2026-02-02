import { useEffect, useState } from 'react';
import { Shield, ShieldAlert, CheckCircle, Activity } from 'lucide-react';
import Layout from '../components/Layout';
import StatsCard from '../components/StatsCard';
import AttacksTable from '../components/AttacksTable';
import TrafficChart from '../components/TrafficChart';
import { statsAPI, attackAPI } from '../services/api';
import { socketService } from '../services/socket';
import { DashboardStats, Attack, TrafficData } from '../types';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [trafficData, setTrafficData] = useState<TrafficData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
    
    const token = localStorage.getItem('accessToken');
    if (token) {
      socketService.connect(token);
      
      socketService.on('stats_update', handleStatsUpdate);
      socketService.on('new_attack', handleNewAttack);
      
      return () => {
        socketService.off('stats_update', handleStatsUpdate);
        socketService.off('new_attack', handleNewAttack);
      };
    }
  }, []);

  const loadDashboardData = async () => {
    try {
      const [dashboardRes, trafficRes] = await Promise.all([
        statsAPI.getDashboard(),
        statsAPI.getTraffic('day')
      ]);
      
      setStats(dashboardRes.data);
      setTrafficData(trafficRes.data);
    } catch (error) {
      console.error('Failed to load dashboard:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatsUpdate = (newStats: Partial<DashboardStats>) => {
    setStats(prev => prev ? { ...prev, ...newStats } : null);
  };

  const handleNewAttack = ({ attack }: { attack: Attack }) => {
    setStats(prev => {
      if (!prev) return null;
      
      return {
        ...prev,
        totalAttacks: prev.totalAttacks + 1,
        blockedAttacks: attack.isBlocked ? prev.blockedAttacks + 1 : prev.blockedAttacks,
        recentAttacks: [attack, ...prev.recentAttacks.slice(0, 9)]
      };
    });

    if (attack.isBlocked) {
      toast.success(`Attack from ${attack.sourceIp} blocked!`, {
        icon: '🛡️'
      });
    }
  };

  const handleBlockIp = async (attackId: string) => {
    try {
      await attackAPI.blockIp(attackId);
      toast.success('IP blocked successfully!');
      loadDashboardData();
    } catch (error) {
      toast.error('Failed to block IP');
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Protection Status"
            value={stats?.protectionStatus === 'active' ? 'Active' : 'Inactive'}
            icon={Shield}
            color={stats?.protectionStatus === 'active' ? 'success' : 'danger'}
          />
          
          <StatsCard
            title="Total Attacks (24h)"
            value={stats?.totalAttacks || 0}
            icon={ShieldAlert}
            color="danger"
          />
          
          <StatsCard
            title="Blocked Attacks"
            value={stats?.blockedAttacks || 0}
            icon={CheckCircle}
            color="success"
          />
          
          <StatsCard
            title="Successful Requests"
            value={stats?.successfulRequests.toLocaleString() || 0}
            icon={Activity}
            color="primary"
          />
        </div>

        <TrafficChart data={trafficData} period="day" />

        <AttacksTable 
          attacks={stats?.recentAttacks || []} 
          onBlockIp={handleBlockIp}
        />
      </div>
    </Layout>
  );
};

export default Dashboard;
