
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Shkar Bourse Server is running");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "shkar-bourse",
    marketData: "not_connected",
    message: "Market data connection is not configured yet"
  });
});

app.get("/api/market", (req, res) => {
  res.json({
    connected: false,
    updatedAt: null,
    stocks: [],
    message: "Waiting for verified market data source"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
