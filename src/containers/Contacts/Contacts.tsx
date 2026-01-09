import {Box, Divider, Paper, Typography} from "@mui/material";

const Contacts = () => {
    return (
        <Paper sx={{p:3, mt:3}}>
            <Box sx={{ maxWidth: 800, mx: "auto", mt: 4 }}>
                <Typography variant="h4" component="h1" gutterBottom>
                    Contacts
                </Typography>

                <Divider sx={{ my: 4 , width:"100%", borderWidth: 1}} />

                <Typography variant="body1">
                    You can contact us using the information below:
                </Typography>

                <Typography variant="body1">
                    📧 Email: sasha.shefler228@mail.ru
                </Typography>
                <Typography variant="body1">
                    📞 Phone: +996 999295333
                </Typography>
            </Box>
        </Paper>
    );
};

export default Contacts;