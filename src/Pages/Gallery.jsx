import { useState } from "react";
import { Box, Typography, Grid, Card, CardMedia, CardContent, Modal, Button } from "@mui/material";


import image1 from "../assets/images/camp1.jpeg";
import image2 from "../assets/images/camp.jpg";
import image3 from "../assets/images/camp2.jpg";
import image4 from "../assets/images/poster1.jpg";
import image5 from "../assets/images/poster2.png";
import image6 from "../assets/images/team1.jpg";
import image7 from "../assets/images/team2.jpg";
import image8 from "../assets/images/banner1.png";
import image9 from "../assets/images/banner2.jpg";
import image10 from "../assets/images/association.jpg";


const campGallery = [
    { image: image1, title: "Chennai Mega Camp", note: "120 donors participated", location: "Chennai" },
    { image: image2, title: "Madurai Emergency Camp", note: "Emergency donations collected", location: "Madurai" },
    { image: image3, title: "Coimbatore Youth Camp", note: "Organized by college volunteers", location: "Coimbatore" },
    { image: image4, title: "Blood Awareness Poster", note: "Spread awareness in local communities", location: "Tamil Nadu" },
    { image: image5, title: "Campaign Poster", note: "Promoted via social media", location: "Online" },
    { image: image6, title: "Team Volunteers", note: "Our amazing volunteer team", location: "Chennai" },
    { image: image7, title: "Team in Action", note: "Volunteers at camp site", location: "Madurai" },
    { image: image8, title: "Event Banner", note: "Banner at blood donation camp", location: "Coimbatore" },
    { image: image9, title: "Awareness Banner", note: "Displayed in schools", location: "Trichy" },
    { image: image10, title: "Association Event", note: "Collaboration with local association", location: "Salem" }
];

export default function Gallery() {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(null);

    const handleOpen = (item) => {
        setSelected(item);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setSelected(null);
    };

    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 3, textAlign: "center" }}>
                Camp Gallery
            </Typography>

            <Grid container spacing={3}>
                {campGallery.map((item, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                        <Card
                            onClick={() => handleOpen(item)}
                            sx={{
                                cursor: "pointer",
                                transition: "0.3s",
                                "&:hover": { transform: "scale(1.05)", boxShadow: 6 }
                            }}
                        >
                            <CardMedia
                                component="img"
                                height={200}
                                image={item.image}
                                alt={item.title}
                                sx={{
                                    objectFit: "cover",
                                    width: "100%",
                                }}
                            />

                            <CardContent>
                                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                    {item.title}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>


            <Modal
                open={open}
                onClose={handleClose}
                sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
            >
                <Box
                    sx={{
                        bgcolor: "background.paper",
                        p: 3,
                        borderRadius: 2,
                        width: { xs: "90%", sm: 500 },
                        maxHeight: "90vh",
                        overflowY: "auto",
                        boxShadow: 24,
                        outline: "none",
                        animation: "fadeIn 0.3s"
                    }}
                >
                    {selected && (
                        <>
                            <img
                                src={selected.image}
                                alt={selected.title}
                                width="100%"
                                style={{ borderRadius: 8 }}
                            />
                            <Typography variant="h6" sx={{ mt: 2, fontWeight: 600 }}>
                                {selected.title}
                            </Typography>
                            <Typography sx={{ mt: 1 }}>{selected.note}</Typography>
                            <Typography sx={{ mt: 1, color: "gray" }}>
                                Location: {selected.location}
                            </Typography>

                            <Button
                                variant="contained"
                                sx={{ mt: 2 }}
                                onClick={handleClose}
                                fullWidth
                            >
                                Close
                            </Button>
                        </>
                    )}
                </Box>
            </Modal>
        </Box>
    );
}
