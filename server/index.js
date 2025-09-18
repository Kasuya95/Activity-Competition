const express = require("express");

const app = express();
const dotenv = require("dotenv");
dotenv.config();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development"
const cors = require("cors");
const FRONTEND_URL = process.env.FRONTEND_URL


// ต้องอยู่ข้างบน .json
app.use(
  cors({
    // origin ต้นทางมาจากไหนได้บ้าง
    origin: ["http://localhost:5173", "127.0.0.1:5173",FRONTEND_URL],
    // อุญาติให้ ใช้ method ไรบ้าง หรือ service
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization","x-access-token"],
  })
);

const authRouter = require("./routers/auth.router");

const db = require("./models/index");

// db.sequelize.sync({ force: true }).then(() => {
//   initRole();
//   console.log("Drop and Sync");
// });

// แปลง จาก string(text) เป็น json
app.use(express.json());
// tooltip
app.use(express.urlencoded({ extended: true }));

const initDatabase = async () => {
  try {
    await db.sequelize.authenticate();
    console.log("Database connection established successfully");
    if (NODE_ENV === "development") {
      await db.sequelize.sync({ alter: true });
      console.log("database synced in development mode");
    }
  } catch (error) {
    console.error("unable to connect to database", error);
  }
};

initDatabase();

app.get("/", (req, res) => {
  res.send("Restaurant Restful API");
});

// auth router
app.use("/api/auth", authRouter);
app.use("/api/activities", require("./routers/activity.router"));
app.listen(PORT, () => {
  console.log(`Listening to http://localhost:${PORT}`);
});
