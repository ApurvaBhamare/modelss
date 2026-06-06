const express = require("express");
const app = express();

app.use(express.json());

const userRoleRoutes = require("./routes/userRole.routes");

app.use("/api", userRoleRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});