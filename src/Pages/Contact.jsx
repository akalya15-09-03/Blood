import { Box, Typography } from "@mui/material";


export default function Contact() {
    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4">Contact My Blood Foundation</Typography>
            <Typography>Email: myblood@foundation.org</Typography>
            <Typography>Phone: +91 98765 43210</Typography>
            <Typography>Instagram | Facebook | Twitter</Typography>
        </Box>
    );
}