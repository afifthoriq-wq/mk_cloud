const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

const controllerDir = path.join(__dirname, "controllers");

console.log("=== RAILWAY FILE DIAGNOSTIC ===");
console.log("APP DIRECTORY:", __dirname);
console.log("CONTROLLERS EXISTS:", fs.existsSync(controllerDir));

if (fs.existsSync(controllerDir)) {
  console.log("CONTROLLER FILES:", fs.readdirSync(controllerDir));
}

console.log(
  "TASK CONTROLLER EXISTS:",
  fs.existsSync(path.join(controllerDir, "taskController.js"))
);

const taskRoutes = require("./routes/taskRoutes");

app.use(cors());
app.use(express.json());
app.use("/tasks", taskRoutes);

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Task Management API");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server berjalan pada port ${PORT}`);
});
