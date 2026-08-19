"use client"

import { getBlogById, updateBlog } from "@/app/apis/blog";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface IformInput {
    id?: string;
    title: string;
    author: string;
    content: string;
}
const UpdateTable = ({ params }: { params: { id: string } }) => {
    const router = useRouter();
    const { id } = params;
    const [formInput, setFormInput] = useState<IformInput>({
        id: id,
        title: '',
        author: '',
        content: ''
    });
    const handleInput = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormInput({ ...formInput, [e.target.id]: e.target.value });
    }

    const handleSubmit = async (newBlog: IformInput) => {
        try {
            const blog = await updateBlog(id, newBlog);
            if (blog.status == 200) {
                alert("Update success");
                router.push("/home");
            }
        } catch (error) {
            alert("Update faild");
        }
    }

    const getBlog = async (id: string) => {
        const blog = await getBlogById(id);
        setFormInput(blog);
    }

    useEffect(() => {
        getBlog(id);
    }, [id])
    return (
        <>
            <form>
                <h2>Update Table</h2>
                <div className="mb-3">
                    <label htmlFor="exampleInputEmail1" className="form-label">
                        id
                    </label>
                    <input
                        type="text"
                        readOnly
                        className="form-control"
                        id="id"
                        value={formInput.id}
                        onChange={handleInput}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="exampleInputEmail1" className="form-label">
                        title
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="title"
                        value={formInput.title}
                        onChange={handleInput}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="exampleInputPassword1" className="form-label">
                        Author
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="author"
                        value={formInput.author}
                        onChange={handleInput}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="content" className="form-label">
                        content
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="content"
                        value={formInput.content}
                        onChange={handleInput}
                    />
                </div>
                <div className="d-flex gap-2">
                    <button type="button" onClick={() => handleSubmit(formInput)} className="btn btn-primary mb-2">
                        Submit
                    </button>
                    <button type="button" onClick={() => router.back()} className="btn btn-danger mb-2">
                        Back
                    </button>
                </div>
            </form>

        </>
    )
}

export default UpdateTable;