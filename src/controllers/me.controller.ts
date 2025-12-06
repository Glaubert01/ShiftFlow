import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export class MeController {
  static async get(req: Request, res: Response) {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({ error: "Não autenticado" });
    }

    const usuario = await prisma.usuario.findUnique({
      where: { id: userId },
      include: { supervisao: true },
    });

    if (!usuario) {
      return res.status(404).json({ error: "Usuário não encontrado" });
    }

    return res.json({
      id: usuario.id,
      nome: usuario.nome,
      matricula: usuario.matricula,
      cargo: usuario.cargo,
      supervisao: usuario.supervisao.nome,
      letraTurno: usuario.letraTurno,
    });
  }
}
