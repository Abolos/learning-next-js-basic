import axios, { AxiosResponse } from "axios";
import { BASE_URL } from "./base";

export const getBlogs = async () => {
    const req = await axios.get(`${BASE_URL}/blogs`);
    return req.data;
}

export const getBlogById = async (id: string): Promise<IBlogs> => {
    const req = await axios.get(`${BASE_URL}/blogs/${id}`);
    return req.data;
}

interface IBlogs {
    id?: string;
    title: string;
    author: string;
    content: string;
}

export const createBlog = async (blog: IBlogs): Promise<AxiosResponse> => {
    const req = await axios.post(`${BASE_URL}/blogs`, blog);
    return req;
}

export const deleteBlog = async (id: string): Promise<AxiosResponse> => {
    const req = await axios.delete(`${BASE_URL}/blogs/${id}`)
    return req;
}


export const updateBlog = async (id: string, blog: IBlogs): Promise<AxiosResponse> => {
    const req = await axios.put(`${BASE_URL}/blogs/${id}`, blog);
    return req;
}
