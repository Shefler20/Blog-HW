import {useCallback, useEffect, useState} from "react";
import axiosAPI from "../../axiosAPI.ts";
import type {IBlog, IBlogAPI} from "../../types";
import {Button, CardActions, Grid, LinearProgress, Typography} from "@mui/material";
import BlogCard from "../../components/BlogCard/BlogCard.tsx";
import {NavLink} from "react-router-dom";


const Home = () => {
    const [loading, setLoading] = useState(false);
    const [posts, setPosts] = useState<IBlog[]>([]);

    const fetchAllPosts = useCallback(async () => {
        try {
            setLoading(true);
            const response = await axiosAPI<IBlogAPI | null>('/blog.json');
            const postsObject = response.data;

            if (postsObject) {
                const postArray = Object.keys(postsObject).map(idPost => {
                    return {
                        ...postsObject[idPost],
                        id: idPost,
                    }
                });
                setPosts(postArray.reverse());
            }
        }finally {
            setLoading(false);
        }
    }, [])

    useEffect(() => {
        void fetchAllPosts();
    }, [fetchAllPosts]);
    return (
        <div>
            {loading && <LinearProgress />}

            {!loading && posts.length === 0 && <Typography sx={{textAlign: "center", mt:3}}>No posts.</Typography>}

            {!loading && posts.length > 0 && <>
            <Grid container spacing={2} sx={{mt:3}}>
                {posts.map(post => (
                    <Grid size={12} key={post.id} sx={{mb:3}}>
                        <BlogCard post={post}>
                            <CardActions sx={{ justifyContent: "flex-end" }}>
                                <Button size="small"
                                        variant="contained"
                                        sx={{backgroundColor: "grey.700"}}
                                        component={NavLink}
                                        to={`/post/${post.id}`}
                                >
                                    Read More
                                </Button>
                            </CardActions>
                        </BlogCard>
                    </Grid>
                ))}
            </Grid>
            </>}
        </div>
    );
};

export default Home;