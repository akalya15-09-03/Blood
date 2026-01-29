import { AppBar, Toolbar, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";


export default function Navbar() {
    return (

        <Toolbar sx={{ gap: 2 }}>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
                🩸My Blood
            </Typography>
            <Button color="inherit" component={Link} to="/">Home</Button>
            <Button color="inherit" component={Link} to="/about">About Us</Button>
            <Button color="inherit" component={Link} to="/camp">Organize Camp</Button>
            <Button color="inherit" component={Link} to="/awareness">Awareness</Button>
            <Button color="inherit" component={Link} to="/gallery">Image Gallery</Button>
            <Button variant="contained" color="secondary" component={Link} to="/support">
                Support Us
            </Button>
        </Toolbar>

    );
}