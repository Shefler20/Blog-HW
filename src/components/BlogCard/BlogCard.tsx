import {Button, Card, CardActions, CardContent, Typography} from "@mui/material";
import type {IBlog} from "../../types";
import * as React from "react";
import dayjs from "dayjs";
import {NavLink, useNavigate, useParams} from "react-router-dom";


interface Props {
    post: IBlog;
}

const BlogCard: React.FC<Props> = ({post}) => {
    const navigate = useNavigate();
    const params = useParams<{ id: string }>();
    const isFullPostPage = params.id === post.id;
    return (
        <Card
            sx={{
                mt:2,
                width: "100%",
                p:2,
                borderRadius: 3,
                boxShadow: 4,
                transition: "0.3s",
                "&:hover": { boxShadow: 8, transform: "translateY(-4px)" },
            }}
        >
            <CardContent>
                <Typography variant="subtitle2" color="text.secondary" mb={1}>
                    {dayjs(post.time).format("DD MMM YYYY, HH:mm")}
                </Typography>

                <Typography variant="h6" component="h2" mb={2} fontWeight="bold">
                    {post.title}
                </Typography>

                {isFullPostPage &&
                    <Typography variant="h6" component="h2" mb={2} fontWeight="bold">
                        {post.description}
                    </Typography>}
            </CardContent>

            <CardActions sx={{ justifyContent: "flex-end" }}>
                {!isFullPostPage &&
                    <Button size="small"
                            variant="contained"
                            sx={{backgroundColor: "grey.700"}}
                            component={NavLink}
                            to={`/post/${post.id}`}
                    >
                        Read More
                    </Button>
                }

                {isFullPostPage &&
                    <>
                        <Button size="small"
                                variant="contained"
                                color="info"
                                component={NavLink}
                                to={`/post/${post.id}/edit`}
                        >
                            Edit
                        </Button>
                        <Button
                            size="small"
                            variant="contained"
                            color="warning"
                            onClick={() => navigate(`/`)}
                        >
                            Delete
                        </Button>
                    </>
                }
            </CardActions>
        </Card>
    );
};

export default BlogCard;