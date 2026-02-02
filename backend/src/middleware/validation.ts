import { Request, Response, NextFunction } from 'express';
import { z, ZodSchema } from 'zod';

export const validate = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          error: 'Validation failed',
          details: error.errors
        });
      }
      next(error);
    }
  };
};

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  firstName: z.string().min(1),
  lastName: z.string().min(1)
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

export const domainSchema = z.object({
  domain: z.string().min(1),
  ipAddress: z.string().regex(/^(\d{1,3}\.){3}\d{1,3}$/, 'Invalid IP address')
});

export const settingsSchema = z.object({
  requestThreshold: z.number().min(1).optional(),
  timeWindowSeconds: z.number().min(1).optional(),
  protectionMethods: z.array(z.string()).optional(),
  emailNotifications: z.boolean().optional(),
  notificationEmail: z.string().email().optional(),
  autoBlock: z.boolean().optional(),
  geoBlockCountries: z.array(z.string()).optional(),
  whitelistedIps: z.array(z.string()).optional(),
  blacklistedIps: z.array(z.string()).optional()
});
