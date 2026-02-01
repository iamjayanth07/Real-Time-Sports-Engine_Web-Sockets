import express from "express";
import { matchRouter } from "./routes/matches.js";


const app = express();
const PORT = 8000;

// JSON middleware
app.use(express.json());

// GET route
app.get("/", (req, res) => {
  res.json({
    message: "Express server is running successfully"
  });
});

app.use('/matches',matchRouter);

// Start server
app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});
