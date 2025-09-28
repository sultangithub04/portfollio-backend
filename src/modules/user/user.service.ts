import { Prisma, User } from "@prisma/client";
import { prisma } from "../../config/db";

const createUser = async (payLoad: Prisma.UserCreateInput): Promise<User> => {
    // console.log({payLoad});
    const createUser = await prisma.user.create({
        data: payLoad
    })
    return createUser
}
const getAllFromDB = async () => {
    const result = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            picture: true,
            createdAt: true,
            updatedAt: true,
            role: true,
            status: true,
            Posts: true

        },
        orderBy: {
            createdAt: "desc"
        }
    })
    return result
}
const getUserById = async (id: number) => {
    const result = await prisma.user.findUnique({
        where: {
            id
        },
        select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            picture: true,
            createdAt: true,
            updatedAt: true,
            role: true,
            status: true,
            Posts: true

        },

    })
    return result
}
const updateUser = async (id: number, payLoad: Partial<User>) => {
    const result = await prisma.user.update({
        where: {
            id
        },
        data: payLoad


    })
    return result
}
const deleteUser = async (id: number) => {
    const result = await prisma.user.delete({
        where: {
            id
        }
    })
    return result
}

export const UserService = {
    createUser, getAllFromDB, getUserById, updateUser, deleteUser
}