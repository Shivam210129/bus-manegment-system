const express = require("express");

const userRoutes = require("./routes/userRoutes");
const busRoutes = require("./routes/busRoutes");

const app = express();

app.use(express.json());

app.use(userRoutes);
app.use(busRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});