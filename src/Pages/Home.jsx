import { Box, Typography, Button, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import bgImage from "../assets/images/blood.jpg";

export default function Home() {
    return (
        <Box
            sx={{
                p: 5,
                textAlign: "center",
                minHeight: "90vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                backgroundImage: `url(${bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                color: "white"
            }}
        >
            <Typography variant="h3" sx={{ fontWeight: 700 }}>
                Donate Blood, Save Lives ❤️
            </Typography>

            <Typography variant="h6" sx={{ mt: 2, maxWidth: 600 }}>
                My Blood Foundation connects donors with people in need.
                Join our community to save lives.
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 4 }}>
                <Button
                    variant="contained"
                    color="error"
                    component={Link}
                    to="/donor"
                >
                    Become a Donor
                </Button>

                <Button
                    variant="outlined"
                    color="inherit"
                    component={Link}
                    to="/gallery"
                    sx={{ borderColor: "white" }}
                >
                    View Gallery
                </Button>

                <Button
                    variant="outlined"
                    color="inherit"
                    component={Link}
                    to="/camps"
                    sx={{ borderColor: "white" }}
                >
                    Upcoming Camps
                </Button>
            </Stack>

            <Typography sx={{ mt: 5, maxWidth: 700 }}>
                Every donation counts. Together, we can build a healthier community.
            </Typography>
        </Box>
    );
}
