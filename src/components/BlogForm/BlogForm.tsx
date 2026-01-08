import {Box, Button, CircularProgress, Paper, TextField, Typography} from "@mui/material";
import {useForm} from "react-hook-form";
import type {IBlogForm} from "../../types";
import * as React from "react";
import {useState} from "react";
import {toast} from "react-toastify";
import axiosAPI from "../../axiosAPI.ts";
import {useNavigate} from "react-router-dom";

interface Props {
    isEdit?: boolean;
    initialValues?: IBlogForm;
    postId?: string | null;
}


const BlogForm: React.FC<Props> = ({isEdit=false,postId=null, initialValues={
    title: '',
    description: '',
    time: ''
}}) => {
    const [loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();
    const {register, handleSubmit, reset, formState: {errors}} = useForm<IBlogForm>({
        defaultValues: initialValues
    });

    const onSubmit = async (blog: IBlogForm) => {
        const dataToSend = {
            ...blog,
            time: new Date().toISOString(),
        }

        try {
            setLoading(true);

            if (isEdit && postId) {
                await axiosAPI.put(`/blog/${postId}.json`, dataToSend);
            } else {
                await axiosAPI.post('/blog.json', dataToSend);
            }
        }finally {
            setLoading(false);
        }
        toast.success(`Post ${isEdit ? "edited" : "added"} successfully!`);
        navigate("/");
        reset();
    }
    return (
        <>
            <Paper
                elevation={4}
                sx={{
                    maxWidth: 600,
                    mx: "auto",
                    mt: 5,
                    p: 4,
                    borderRadius: 3,
                }}
            >
                <Typography variant="h5" mb={3} fontWeight="bold">
                    {isEdit ? "Edit" : "Add new"} post
                </Typography>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Box display="flex" flexDirection="column" gap={3}>
                        <TextField
                            {...register('title' , {
                                required: 'Title is required',
                                minLength: {value: 5, message: 'Title must be more than 5 symbols'}
                            })}
                            name="title"
                            label="Title"
                            variant="outlined"
                            disabled={loading}
                            fullWidth
                            placeholder="Enter title"
                            error={Boolean(errors.title)}
                            helperText={errors.title?.message}
                        />

                        <TextField
                            {...register('description', {
                                required: 'Description is required',
                                minLength: {value:10, message: 'Description must be more than 10 symbols'}
                            })}
                            name="description"
                            label="Description"
                            variant="outlined"
                            fullWidth
                            multiline
                            disabled={loading}
                            rows={4}
                            placeholder="Enter a description"
                            error={Boolean(errors.description)}
                            helperText={errors.description?.message}
                        />

                        <Button
                            variant="contained"
                            size="large"
                            sx={{ alignSelf: "flex-end", px: 4 }}
                            type="submit"
                        >
                            {loading ? <CircularProgress size={24} color="inherit" /> : (isEdit ? "Edit" : "Add")}
                        </Button>
                    </Box>
                </form>
            </Paper>
        </>
    );
};

export default BlogForm;