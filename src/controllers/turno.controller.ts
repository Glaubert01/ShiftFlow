import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export class TurnoController {
  static async abrir(req: Request, res: Response) {
    const user = req.user!;

    // ✅ body é COMPLETAMENTE opcional
    const dataTurno = req.body?.data ? new Date(req.body.data) : new Date();

    // ✅ valida se já existe turno aberto
    const turnoExistente = await prisma.turno.findFirst({
      where: {
        liderId: user.userId,
        letra: user.letraTurno!,
        data: dataTurno,
        finalizadoEm: null,
      },
    });

    if (turnoExistente) {
      return res.status(400).json({
        error: "Já existe um turno aberto para este dia",
      });
    }

    const turno = await prisma.turno.create({
      data: {
        data: dataTurno,
        letra: user.letraTurno!,
        liderId: user.userId,
      },
    });

    return res.status(201).json(turno);
  }
}
