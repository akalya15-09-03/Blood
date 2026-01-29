import { Box, Typography } from "@mui/material";


export default function Footer() {
    return (
        <Box sx={{ bgcolor: "#111", color: "white", p: 3, mt: 5 }}>
            <Typography>Navigation: Home | About | Camp | Awareness | Contact</Typography>
            <Typography>Organization Camps: Chennai | Madurai | Coimbatore</Typography>
            <Typography>© 2026 My Blood Foundation</Typography>
        </Box>
    );
}