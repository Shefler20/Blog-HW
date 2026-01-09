import {Box, Divider, Paper, Typography} from "@mui/material";


const AboutUs = () => {
    return (
        <Paper sx={{mt:3, p:3}}>
            <Box sx={{ maxWidth: 800, mx: "auto", mt: 4 }}>
                <Typography variant="h4" component="h1" gutterBottom>
                    About Us
                </Typography>

                <Divider sx={{ my: 4 , width:"100%", borderWidth: 1}} />

                <Typography variant="body1">
                    We are a team passionate about creating simple and useful web
                    applications. This project is a demo blog platform built with React,
                    TypeScript, and Material UI.
                </Typography>

                <Typography variant="body1">
                    Our goal is to practice modern frontend development approaches,
                    including routing, state management, and reusable components.
                </Typography>
            </Box>
        </Paper>
    );
};

export default AboutUs;