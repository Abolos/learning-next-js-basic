"use client";
import { deleteBlog, getBlogs } from '@/app/apis/blog';
import Table from 'react-bootstrap/Table';
import { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import { useRouter } from 'next/navigation';

interface IBlogs {
    id: string;
    title: string;
    author: string;
    content: string;
}

function AppTable() {
    const [blogs, setBlogs] = useState<IBlogs[]>([]);
    const router = useRouter();
    const createTable = () => {
        router.push("/components/tables/create-table");
    }

    const updateTable = (id: string) => {
        router.push(`/components/tables/update-table/${id}`);
    }
    const handleDelete = async (id: string) => {
        try {
            const blog = await deleteBlog(id);
            if (blog.status === 200) {
                alert("Delete success");
                fetchBlogs();
            } else {
                alert("Delete failed");
            }
        } catch (error) {
            alert("Delete failed");
        }
    }

    const fetchBlogs = async () => {
        const blogs = await getBlogs();
        setBlogs(blogs);
    }
    useEffect(() => {
        fetchBlogs();
    }, [])
    return (
        <>
            <Button onClick={createTable} variant="primary mt-2 mb-2">Create</Button>
            <Table striped bordered hover size="sm">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>title</th>
                        <th>author</th>
                        <th>content</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {blogs.map((blog) => (
                        <tr key={blog.id}>
                            <td>{blog.id}</td>
                            <td>{blog.title}</td>
                            <td>{blog.author}</td>
                            <td>{blog.content}</td>
                            <td className='text-center'>
                                <button onClick={() => handleDelete(blog.id)} className='btn btn-danger m-2'>Delete</button>
                                <button onClick={() => updateTable(blog.id)} className='btn btn-warning m-2'>update</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </>
    );
}

export default AppTable;