import { Request, Response } from "express";
import { PostService } from "./post.service";
import { error } from "console";


const createPost = async (req: Request, res: Response) => {
    try {
        const result = await PostService.createPost(req.body)
        res.status(201).json(result)
    } catch (error) {
        res.status(500).send(error)
    }
}
const getAllPost = async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 5
    const search = (req.query.search) as string || ""
    const isFeatured = req.query.isFeatured ? req.query.isFeatured === "true" : undefined
    const tags = req.query.tag ? (req.query.tag as string).split(",") : []
    const result = await PostService.getAllPost({ page, limit, search, isFeatured, tags })
    res.json(result)
}
const getPostById = async (req: Request, res: Response) => {
    const post = await PostService.getPostById(Number(req.params.id))
    if (!post) return res.status(404).json({ error: "Post not found" })
    res.json(post)
}
const UpdatePost = async (req: Request, res: Response) => {
    const post = await PostService.UpdatePost(Number(req.params.id), req.body)
    res.json(post)
}
const deletePost = async (req: Request, res: Response) => {
    await PostService.deletePost(Number(req.params.id))
    res.json({ message: "Post deleted" })


}
const getBlogStats = async (req: Request, res: Response) => {
    try {
        const result = await PostService.getBlogStats()
        res.json({ result })
    } catch (err) {
        res.status(500).json({ error: "failed to fetch starts", details: err })
    }


}


export const UserContrller = {
    createPost, getAllPost, getPostById, UpdatePost, deletePost, getBlogStats
}