import { Box, Typography, Grid, Card, CardContent } from "@mui/material";

import aboutBg from "../assets/images/about.jpg";

export default function AboutPage() {
    return (
        <Box>
            <Box
                sx={{
                    minHeight: "70vh",
                    backgroundImage: `url(${aboutBg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    color: "white"
                }}
            >
                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        bgcolor: "rgba(184, 38, 38, 0.6)"
                    }}
                />

                <Box sx={{ position: "relative", p: 4, maxWidth: 800 }}>
                    <Typography variant="h3" sx={{ fontWeight: 700 }}>
                        About
                    </Typography>

                    <Typography sx={{ mt: 2, fontSize: "1.1rem" }}>
                        We are a non-profit organization committed to saving lives by
                        connecting voluntary blood donors with patients in need across
                        Tamil Nadu.
                    </Typography>

                    <Typography sx={{ mt: 2 }}>
                        Since our inception, we have been working with colleges,
                        corporates, hospitals, and volunteers to ensure timely blood
                        availability during emergencies.
                    </Typography>
                </Box>
            </Box>
            <Box sx={{ p: 4 }}>
                <Grid container spacing={3} sx={{ textAlign: "center", mb: 5 }}>
                    <Grid item xs={12} sm={4}>
                        <Typography variant="h4" color="error">500+</Typography>
                        <Typography>Camps Organized</Typography>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <Typography variant="h4" color="error">20,000+</Typography>
                        <Typography>Lives Saved</Typography>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <Typography variant="h4" color="error">1000+</Typography>
                        <Typography>Active Volunteers</Typography>
                    </Grid>
                </Grid>
                <Typography variant="h4" sx={{ mb: 2 }}>
                    What We Do
                </Typography>

                <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                        <Card sx={{ height: "100%" }}>
                            <CardContent>
                                <Typography variant="h6">Blood Donation Camps</Typography>
                                <Typography sx={{ mt: 1 }}>
                                    We organize regular blood donation camps in colleges,
                                    companies, and public places to encourage voluntary donation.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Card sx={{ height: "100%" }}>
                            <CardContent>
                                <Typography variant="h6">Emergency Support</Typography>
                                <Typography sx={{ mt: 1 }}>
                                    During emergencies, we connect patients with suitable donors
                                    quickly through our volunteer network.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Card sx={{ height: "100%" }}>
                            <CardContent>
                                <Typography variant="h6">Awareness Programs</Typography>
                                <Typography sx={{ mt: 1 }}>
                                    We conduct awareness sessions in schools and colleges to
                                    educate youth about the importance of blood donation.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Card sx={{ height: "100%" }}>
                            <CardContent>
                                <Typography variant="h6">Community Partnership</Typography>
                                <Typography sx={{ mt: 1 }}>
                                    We collaborate with NGOs, hospitals, and local associations
                                    to strengthen community health initiatives.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Box>

        </Box>
    );
}
