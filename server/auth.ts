import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import { storage } from "./storage";
import type { AdminUser } from "@shared/schema";
import "./types";

declare global {
  namespace Express {
    interface Request {
      admin?: AdminUser;
    }
  }
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!req.session?.adminId) {
    return res.status(401).json({ error: "Autenticação necessária" });
  }
  next();
}

export async function loadAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.session?.adminId && req.session?.adminUsername) {
    const admin = await storage.getAdminByUsername(req.session.adminUsername);
    if (admin) {
      req.admin = admin;
    }
  }
  next();
}
