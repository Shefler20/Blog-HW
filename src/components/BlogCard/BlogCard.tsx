import { Card, CardContent, Typography} from "@mui/material";
import type {IBlog} from "../../types";
import * as React from "react";
import dayjs from "dayjs";
import type {PropsWithChildren} from "react";

interface Props extends PropsWithChildren{
    post: IBlog;
    handleDelete?: () => void;
}

const BlogCard: React.FC<Props> = ({post, children}) => {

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
            </CardContent>
                {children}
        </Card>
    );
};

export default BlogCard;