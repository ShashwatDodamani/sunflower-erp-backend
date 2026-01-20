const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const salesRoutes = require("./routes/sales");

dotenv.config();

const connectDB = require("./config/db");

const app = express();

/* CONNECT DATABASE */
connectDB();

/* MIDDLEWARE */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/api/purchases", require("./routes/purchase"));
app.use("/api/sales", require("./routes/sales"));


app.use("/api/sales", salesRoutes);

const dashboardRoutes = require("./routes/dashboard");
app.use("/api/dashboard", dashboardRoutes);

const reportRoutes = require("./routes/reports");
app.use("/api/reports", reportRoutes);


/* ROUTES */
app.use("/api/auth", require("./routes/auth"));
app.use("/api/employees", require("./routes/employee"));
app.use("/api/attendance", require("./routes/attendance"));

/* START SERVER */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
