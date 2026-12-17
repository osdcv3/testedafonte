const express = require("express");

const app = express();
const port = Number(process.env.PORT) || 3200;

app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => {
  res.status(200).json({
    name: "testedafonte",
    author: "Joaquim Zim",
    year: 2026,
    animal: "Cavalo",
    animal2: "Galinha",
    animal3: "Porco",
    animal4: "Macaco",
    animal5: "Égua",
    animal6: "Cachorro",
    animal7: "Pato",
    animal8: "Galo",
    animal9: "Lagartixa",
    status: "online",
    message: "API Node.js funcionando."
  });
});

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Erro interno do servidor." });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`testedafonte iniciado na porta ${port}`);
});
