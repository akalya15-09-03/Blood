import { Card, CardMedia, CardContent, Typography, Box } from "@mui/material";

import img1 from "../assets/images/cp1.jpg";
import img2 from "../assets/images/cp2.jpg";
import img3 from "../assets/images/cp3.jpg";
import img4 from "../assets/images/cp4.jpg";
import img5 from "../assets/images/cp5.jpg";
import img6 from "../assets/images/A1.jpg";
import img7 from "../assets/images/A2.jpg";
import img8 from "../assets/images/A3.png";
import img9 from "../assets/images/A4.jpg";
import img10 from "../assets/images/A5.jpg";

const camps = [
    { name: "Chennai Mega Blood Camp", image: img1 },
    { name: "Madurai Life Saver Camp", image: img2 },
    { name: "Coimbatore Youth Camp", image: img3 },
    { name: "Trichy Emergency Camp", image: img4 },
    { name: "Salem Rural Camp", image: img5 },
    { name: "MOHAN Foundation received a certificate of appreciation", image: img6 },
    { name: "Blood Donation Camp-2023 at Darshan College", image: img7 },
    { name: "A free blood donation camp organised by NSS & Blood Bank", image: img8, },
    { name: "Voluntary Blood Donation camp by NSS, YRC and RRC", image: img9 },
    { name: "Blood donation camp Nimapara Autonomous College", image: img10 },
];

export default function Camp() {
    return (
        <Box
            sx={{
                p: 4,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: 2,
            }}
        >
            {camps.map((camp, i) => (
                <Card key={i}>
                    <CardMedia
                        component="img"
                        height="160"
                        image={camp.image}
                        alt={camp.name}
                        sx={{ objectFit: "cover" }}
                    />
                    <CardContent>
                        <Typography variant="h6">{camp.name}</Typography>
                    </CardContent>
                </Card>
            ))}
        </Box>
    );
}
