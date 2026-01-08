import {Button, Card, CardActions, CardContent, Typography} from "@mui/material";
import type {IBlog} from "../../types";
import * as React from "react";
import dayjs from "dayjs";


interface Props {
    post: IBlog;
}

const BlogCard: React.FC<Props> = ({post}) => {
    return (
        <Card
            sx={{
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
            </CardContent>

            <CardActions sx={{ justifyContent: "flex-end" }}>
                <Button size="small" variant="contained" >
                    Read More
                </Button>
            </CardActions>
        </Card>
    );
};

export default BlogCard;