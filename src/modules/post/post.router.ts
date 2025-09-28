import express from "express"
import { PostService } from "./post.service";
import { UserContrller } from "./post.controller";

const router = express.Router()
router.get("/stats", UserContrller.getBlogStats)
router.post("/", UserContrller.createPost)
router.get("/", UserContrller.getAllPost)
router.get("/:id", UserContrller.getPostById)
router.patch("/:id", UserContrller.UpdatePost)
router.delete("/:id", UserContrller.deletePost)


export const postRouter= router;