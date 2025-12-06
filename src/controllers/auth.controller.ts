import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma";

export class AuthController {
  static async login(req: Request, res: Response) {
    const { matricula, senha } = req.body;

    if (!matricula || !senha) {
      return res
        .status(400)
        .json({ error: "Matrícula e senha são obrigatórias" });
    }

    const usuario = await prisma.usuario.findUnique({
      where: { matricula },
      include: {
        supervisao: true,
      },
    });

    if (!usuario) {
      return res.status(401).json({ error: "Usuário ou senha inválidos" });
    }

    const senhaOk = await bcrypt.compare(senha, usuario.senhaHash);

    if (!senhaOk) {
      return res.status(401).json({ error: "Usuário ou senha inválidos" });
    }

    const token = jwt.sign(
      {
        userId: usuario.id,
        cargo: usuario.cargo,
        supervisaoId: usuario.supervisaoId,
        letraTurno: usuario.letraTurno,
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "8h" }
    );

    return res.json({
      token,
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        matricula: usuario.matricula,
        cargo: usuario.cargo,
        supervisao: usuario.supervisao.nome,
        letraTurno: usuario.letraTurno,
      },
    });
  }
}
