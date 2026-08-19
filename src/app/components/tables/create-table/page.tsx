"use client"

import { createBlog } from "@/app/apis/blog";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface IformInput {
    title: string;
    author: string;
    content: string;
}
const CreateTable = () => {
    const router = useRouter();
    const [formInput, setFormInput] = useState<IformInput>({
        title: '',
        author: '',
        content: ''
    });
    const handleInput = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormInput({ ...formInput, [e.target.id]: e.target.value });
    }

    const handleSubmit = async (newBlog: IformInput) => {
        const blog = await createBlog(newBlog);
        console.log(blog)
        if(blog.status === 201){
            alert("Create success")
            setFormInput({
                title: '',
                author: '',
                content: ''
            })
            router.push("/home");
        }else{
            alert("Create failed")
        }
    }
    return (
        <>
            <form>
                <h2>Create Table</h2>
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
                 <button type="button" onClick={()=> handleSubmit(formInput)} className="btn btn-primary mb-2">
                    Submit
                </button>
                <button type="button" onClick={()=> router.back()} className="btn btn-danger mb-2">
                    Back
                </button>
               </div>
            </form>

        </>
    )
}

export default CreateTable;