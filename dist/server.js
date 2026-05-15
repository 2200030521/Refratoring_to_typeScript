import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import investorRoute from './routes/investorRoute.js';
import fundRoute from "./routes/fundRoute.js";
import sipRoute from "./routes/sipRoute.js";
import "./database/schema.js";
const app = express();
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
}));
app.use(cookieParser());
app.use(express.json());
app.use("/api/investors", investorRoute);
app.use("/api/funds", fundRoute);
app.use("/api/sips", sipRoute);
app.listen(4000, () => {
    console.log("Server running on port 4000");
});
export default app;
