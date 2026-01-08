import BlogForm from "../../components/BlogForm/BlogForm.tsx";
import {useCallback, useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import type { IBlogForm} from "../../types";
import axiosAPI from "../../axiosAPI.ts";
import {CircularProgress} from "@mui/material";


const EditPost = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const params = useParams<{id: string}>();
    const [post, setPost] = useState<IBlogForm | null>(null);

    const fetchOnePost = useCallback(async (id:string) => {
        try {
            setLoading(true);
            const response = await axiosAPI<IBlogForm  | null>(`/blog/${id}.json`);
            const postObject = response.data;

            console.log(postObject);

            if (postObject) setPost(postObject);
        }finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (params.id) {
            void fetchOnePost(params.id);
        }
    },[params.id, fetchOnePost]);
    return (
        <div>
            {loading && <CircularProgress />}

            {!loading && post && <BlogForm isEdit={true} initialValues={post} postId={params.id} />}
        </div>
    );
};

export default EditPost;