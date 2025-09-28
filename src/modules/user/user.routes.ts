import express from "express"
import { UserContrller } from "./user.controller"
const router = express.Router()
router.get("/", UserContrller.getAllFromDB)
router.post("/", UserContrller.createUser)
router.get("/:id", UserContrller.getUserById)
router.patch("/:id", UserContrller.updateUser)
router.delete("/:id", UserContrller.deleteUser)
export const userRouter= router;