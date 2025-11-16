
import express from 'express';
import { signup, login, logout, updateProfile } from "../controllers/auth.controller.js"
import { protectRoute } from '../middleware/auth.middleware.js';
import { arcjetProtection } from '../middleware/arcjet.middleware.js';


// according to chatgpt
// ---------------------------------------- gpt
// import multer from "multer";
// const upload = multer({ storage: multer.memoryStorage() });
// ---------------------------------------- gpt

const router = express.Router();

// router.get("/test", arcjetProtection , (req,res) => {
//     res.status(200).json({message: "Test route babe"})
// })

router.use(arcjetProtection);

router.post("/signup", signup);

router.post("/login", arcjetProtection, login);

router.post("/Logout", logout);

router.put("/update-profile", protectRoute, updateProfile) // according to yt
// router.put("/update-profile", protectRoute, upload.single("profilePic"), updateProfile);


router.get("/check", protectRoute, (req,res) => res.status(200).json(req.user));

export default router
