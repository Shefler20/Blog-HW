import {AppBar, Box, Button, Container, Toolbar, Typography} from "@mui/material";
import {NavLink} from "react-router-dom";


const MainHeader = () => {
    return (
        <AppBar position="static" sx={{ backgroundColor: "grey.700" }}>
            <Container maxWidth="xl">
                <Toolbar sx={{px:0}}>
                    <Typography variant="h4" sx={{ flexGrow: 1 }}>
                        <NavLink
                            to='/'
                            style={{ textDecoration: 'none', color: 'inherit' }}
                        >Blog</NavLink>
                    </Typography>

                    <Box sx={{ display: "flex", gap: 2 }}>
                        <Button
                            component={NavLink}
                            to="/"
                            sx={{
                                color: "white",
                                '&.active': { color: "#0e0e0e", fontWeight: "bold" },
                            }}
                        >
                            Home
                        </Button>
                        <Button
                            component={NavLink}
                            to="/new-post"
                            sx={{
                                color: "white",
                                '&.active': { color: "#0e0e0e", fontWeight: "bold" },
                            }}
                        >
                            Add
                        </Button>
                        <Button
                            component={NavLink}
                            to="/about-us"
                            sx={{
                                color: "white",
                                '&.active': { color: "#0e0e0e", fontWeight: "bold" },
                            }}
                        >
                            About us
                        </Button>
                        <Button
                            component={NavLink}
                            to="/contacts"
                            sx={{
                                color: "white",
                                '&.active': { color: "#0e0e0e", fontWeight: "bold" },
                            }}
                        >
                            Contacts
                        </Button>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default MainHeader;