import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes";
import meRoutes from "./routes/me.routes";
import turnoRoutes from "./routes/turno.routes";
import operadorRoutes from "./routes/operador.routes";

dotenv.config();

const app = express();

app.use(turnoRoutes);
app.use(operadorRoutes);

// ✅ Middleware para JSON
app.use(express.json());

// ✅ Health check
app.get("/health", (req, res) => {
  return res.json({ status: "ok" });
});

// ✅ Rotas de autenticação
app.use("/auth", authRoutes);

// ✅ Rota protegida do usuário logado
app.use(meRoutes);

const PORT = process.env.PORT || 3333;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
