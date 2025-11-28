// server.js
import express from "express";
import router from "./routes.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/api", router);

app.get("/", (req, res) => {
  res.json({ message: "Bioskop API is running..." });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
