import express from "express";
import cookieParser from "cookie-parser"
import { ENV } from "./lib/env.js";
import path from "path";
import cors from "cors";

import authRoutes from "./routes/auth.route.js"
import messageRoutes from "./routes/message.route.js"
import { connectDB } from "./lib/db.js";

const app = express();
const __dirname = path.resolve();

const PORT = ENV.PORT || 3000;

// ➡️PayloadTooLargeError: request entity too large সমস্যা সমাধানের জন্য পরিবর্তন
// 50MB পর্যন্ত JSON ডেটা গ্রহণ করার জন্য limit সেট করা হলো
app.use(express.json({ limit: '50mb' })); // req.body

// ➡️URL-encoded payloads-এর জন্যও limit বাড়ানো হলো, যদিও ইমেজের জন্য JSON বেশি প্রযোজ্য
app.use(express.urlencoded({ limit: '50mb', extended: true }));


app.use(cors({
  origin: ENV.CLIENT_URL,
  credentials: true,
}));

app.use(cookieParser());


app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

// make ready for deploy
if(ENV.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")))

    app.get("*" , (_,res) => {
        res.sendFile(path.join(__dirname, "../frontend/dist/index.html"))
    })
}

app.listen(PORT, () => {
    console.log("Server running on port: " + PORT);
    connectDB();
});