import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { Operador } from "@prisma/client";

export class OperadorController {
  static async listar(req: Request, res: Response) {
    const user = req.user!;

    const operadores: Operador[] = await prisma.operador.findMany({
      where: {
        supervisaoId: user.supervisaoId,
        letraTurno: user.letraTurno!,
        ativo: true,
      },
      orderBy: {
        cargo: "asc",
      },
    });

    const agrupados = operadores.reduce(
      (acc: Record<string, Operador[]>, operador) => {
        if (!acc[operador.cargo]) {
          acc[operador.cargo] = [];
        }

        acc[operador.cargo].push(operador);
        return acc;
      },
      {}
    );

    return res.json(agrupados);
  }
}
