import express from "express"
import { AuthContrller } from "./auth.controller";

const router = express.Router()

router.post("/login", AuthContrller.loginWithEmailAndPassword)
router.post("/google", AuthContrller.authWithGoogle)

export const authRouter= router;