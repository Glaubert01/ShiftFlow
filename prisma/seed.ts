import { PrismaClient, Cargo, LetraTurno } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed...");

  /* ======================
     SUPERVISOES
  ====================== */
  const supervisoes = await prisma.$transaction([
    prisma.supervisao.upsert({
      where: { nome: "Abastecimento" },
      update: {},
      create: { nome: "Abastecimento" },
    }),
    prisma.supervisao.upsert({
      where: { nome: "Produção" },
      update: {},
      create: { nome: "Produção" },
    }),
    prisma.supervisao.upsert({
      where: { nome: "Laminação" },
      update: {},
      create: { nome: "Laminação" },
    }),
    prisma.supervisao.upsert({
      where: { nome: "Escoamento" },
      update: {},
      create: { nome: "Escoamento" },
    }),
    prisma.supervisao.upsert({
      where: { nome: "Oficina" },
      update: {},
      create: { nome: "Oficina" },
    }),
    prisma.supervisao.upsert({
      where: { nome: "Via Permanente" },
      update: {},
      create: { nome: "Via Permanente" },
    }),
  ]);

  const [
    abastecimento,
    producao,
    laminacao,
    escoamento,
    oficina,
    viaPermanente,
  ] = supervisoes;

  console.log("✅ Supervisões criadas");

  /* ======================
     POSTOS DE TRABALHO
  ====================== */
  await prisma.postoTrabalho.createMany({
    data: [
      { nome: "Virador de minério", supervisaoId: abastecimento.id },
      { nome: "Virador de carvão", supervisaoId: abastecimento.id },
      { nome: "Descarga #3", supervisaoId: abastecimento.id },
      { nome: "Clínquer", supervisaoId: abastecimento.id },
      { nome: "PPS", supervisaoId: abastecimento.id },
      { nome: "PPC", supervisaoId: abastecimento.id },
      { nome: "Cimentos escoamento", supervisaoId: abastecimento.id },
      { nome: "Volta Grande", supervisaoId: abastecimento.id },
      { nome: "PPC escoamento", supervisaoId: abastecimento.id },
      { nome: "RA Formação", supervisaoId: abastecimento.id },
      { nome: "Pool 1", supervisaoId: abastecimento.id },
      { nome: "Pool 2", supervisaoId: abastecimento.id },

      { nome: "AF#3", supervisaoId: producao.id },
      { nome: "CDG", supervisaoId: producao.id },
      { nome: "AF#2", supervisaoId: producao.id },
      { nome: "Pote 1", supervisaoId: producao.id },
      { nome: "Pote 2", supervisaoId: producao.id },
      { nome: "Caixa PMP", supervisaoId: producao.id },
      { nome: "Caixa PMS", supervisaoId: producao.id },
      { nome: "Estação de gusa", supervisaoId: producao.id },

      { nome: "GPA 1", supervisaoId: laminacao.id },
      { nome: "GPA 2", supervisaoId: laminacao.id },
      { nome: "GPA 3", supervisaoId: laminacao.id },
      { nome: "GDA", supervisaoId: laminacao.id },
      { nome: "GBQ", supervisaoId: laminacao.id },
      { nome: "Beira Rio", supervisaoId: laminacao.id },
      { nome: "Pool", supervisaoId: laminacao.id },

      { nome: "Fábrica de cal", supervisaoId: escoamento.id },
      { nome: "Entreposto Central", supervisaoId: escoamento.id },
      { nome: "Pool 1", supervisaoId: escoamento.id },
      { nome: "Pool 2", supervisaoId: escoamento.id },
      { nome: "Pool 3", supervisaoId: escoamento.id },
      { nome: "Pool 4", supervisaoId: escoamento.id },
      { nome: "Pool 5", supervisaoId: escoamento.id },

      { nome: "Manutenção preventiva 1", supervisaoId: oficina.id },
      { nome: "Manutenção preventiva 2", supervisaoId: oficina.id },
      { nome: "Corretiva", supervisaoId: oficina.id },
      { nome: "RG", supervisaoId: oficina.id },
      { nome: "Truques", supervisaoId: oficina.id },
    ],
    skipDuplicates: true,
  });

  console.log("✅ Postos de trabalho criados");

  /* ======================
     USUÁRIO LÍDER TESTE
  ====================== */
  const senhaHash = await bcrypt.hash("123456", 10);

  await prisma.usuario.create({
    data: {
      nome: "Líder Turno A - Abastecimento",
      matricula: "LIDER001",
      senhaHash,
      cargo: Cargo.LIDER_TURNO,
      letraTurno: LetraTurno.A,
      supervisaoId: abastecimento.id,
    },
  });

  console.log("✅ Usuário líder criado (LIDER001 / 123456)");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
