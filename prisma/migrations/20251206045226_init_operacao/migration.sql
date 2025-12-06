-- CreateEnum
CREATE TYPE "Cargo" AS ENUM ('OPERADOR_I', 'OPERADOR_II', 'OPERADOR_III', 'LIDER_TURNO', 'SUPERVISOR', 'GERENTE', 'STAFF', 'INSPETOR', 'TECNICO', 'MECANICO', 'ELETRICISTA');

-- CreateEnum
CREATE TYPE "LetraTurno" AS ENUM ('A', 'B', 'C', 'D');

-- CreateEnum
CREATE TYPE "StatusPresenca" AS ENUM ('PRESENTE', 'DISPENSA_MEDICA', 'TREINAMENTO', 'AFASTADO', 'COMPENSACAO', 'FALTA', 'FERIAS');

-- CreateTable
CREATE TABLE "Supervisao" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "Supervisao_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Usuario" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "matricula" TEXT NOT NULL,
    "senhaHash" TEXT NOT NULL,
    "cargo" "Cargo" NOT NULL,
    "letraTurno" "LetraTurno",
    "supervisaoId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Operador" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "matricula" TEXT NOT NULL,
    "cargo" "Cargo" NOT NULL,
    "letraTurno" "LetraTurno" NOT NULL,
    "supervisaoId" INTEGER NOT NULL,

    CONSTRAINT "Operador_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PostoTrabalho" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "supervisaoId" INTEGER NOT NULL,

    CONSTRAINT "PostoTrabalho_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Turno" (
    "id" SERIAL NOT NULL,
    "data" TIMESTAMP(3) NOT NULL,
    "letra" "LetraTurno" NOT NULL,
    "liderId" INTEGER NOT NULL,
    "iniciadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "finalizadoEm" TIMESTAMP(3),

    CONSTRAINT "Turno_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Alocacao" (
    "id" SERIAL NOT NULL,
    "turnoId" INTEGER NOT NULL,
    "operadorId" INTEGER NOT NULL,
    "postoId" INTEGER,
    "status" "StatusPresenca" NOT NULL,
    "horaExtra" BOOLEAN NOT NULL DEFAULT false,
    "observacao" TEXT,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Alocacao_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Supervisao_nome_key" ON "Supervisao"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_matricula_key" ON "Usuario"("matricula");

-- CreateIndex
CREATE UNIQUE INDEX "Operador_matricula_key" ON "Operador"("matricula");

-- AddForeignKey
ALTER TABLE "Usuario" ADD CONSTRAINT "Usuario_supervisaoId_fkey" FOREIGN KEY ("supervisaoId") REFERENCES "Supervisao"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Operador" ADD CONSTRAINT "Operador_supervisaoId_fkey" FOREIGN KEY ("supervisaoId") REFERENCES "Supervisao"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PostoTrabalho" ADD CONSTRAINT "PostoTrabalho_supervisaoId_fkey" FOREIGN KEY ("supervisaoId") REFERENCES "Supervisao"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Turno" ADD CONSTRAINT "Turno_liderId_fkey" FOREIGN KEY ("liderId") REFERENCES "Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Alocacao" ADD CONSTRAINT "Alocacao_turnoId_fkey" FOREIGN KEY ("turnoId") REFERENCES "Turno"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Alocacao" ADD CONSTRAINT "Alocacao_operadorId_fkey" FOREIGN KEY ("operadorId") REFERENCES "Operador"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Alocacao" ADD CONSTRAINT "Alocacao_postoId_fkey" FOREIGN KEY ("postoId") REFERENCES "PostoTrabalho"("id") ON DELETE SET NULL ON UPDATE CASCADE;
