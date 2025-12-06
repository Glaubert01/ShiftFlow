import { Request, Response, NextFunction } from "express";

export function requireRole(roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ error: "Não autenticado" });
    }

    if (!roles.includes(user.cargo)) {
      return res.status(403).json({ error: "Acesso negado" });
    }

    return next();
  };
}
