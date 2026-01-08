import {useParams} from "react-router-dom";
import {useCallback, useEffect, useState} from "react";
import axiosAPI from "../../axiosAPI.ts";
import type {IBlog, IBlogForm} from "../../types";
import {LinearProgress} from "@mui/material";
import BlogCard from "../../components/BlogCard/BlogCard.tsx";


const FullPost = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const params = useParams<{id: string}>();
    const [post, setPost] = useState<IBlog | null>(null);

    const fetchOnePost = useCallback(async (id:string) => {
        try {
            setLoading(true);
            const response = await axiosAPI<IBlogForm  | null>(`/blog/${id}.json`);
            const postObject = response.data;

            console.log(postObject);

            if (postObject) setPost({ ...postObject, id: id });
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
            {loading && <LinearProgress />}

            {!loading && post && (
                <BlogCard post={post} />
            )}
        </div>
    );
};

export default FullPost;