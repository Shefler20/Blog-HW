import {NavLink, Outlet, useMatch, useNavigate, useParams} from "react-router-dom";
import {useCallback, useEffect, useState} from "react";
import axiosAPI from "../../axiosAPI.ts";
import type {IBlog, IBlogForm} from "../../types";
import {Button, CardActions, LinearProgress, Typography} from "@mui/material";
import BlogCard from "../../components/BlogCard/BlogCard.tsx";
import {toast} from "react-toastify";


const FullPost = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const params = useParams<{id: string}>();
    const [post, setPost] = useState<IBlog | null>(null);
    const navigate = useNavigate();
    const isEditPage = useMatch("/post/:id/edit");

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

    const deletePost = async () => {
        if (!params.id) return;

        try {
            setLoading(true);
            await axiosAPI.delete(`/blog/${params.id}.json`);
            toast.success("Post deleted successfully!");
            navigate("/");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {loading && <LinearProgress />}

            {!loading && post && (
                <BlogCard post={post} >
                    <Typography variant="h6" component="h2" mb={2} fontWeight="bold">
                        {post.description}
                    </Typography>
                    <CardActions sx={{ justifyContent: "flex-end" }}>
                        {!isEditPage &&
                            <Button size="small"
                                    variant="contained"
                                    color="info"
                                    component={NavLink}
                                    to={`/post/${post.id}/edit`}
                            >
                                Edit
                            </Button>}
                        <Button
                            size="small"
                            variant="contained"
                            color="warning"
                            onClick={deletePost}
                        >
                            Delete
                        </Button>
                    </CardActions>
                </BlogCard>
            )}
            <Outlet/>
        </div>
    );
};

export default FullPost;