import { useState } from "react";
import { Box, Typography, Grid, Card, CardContent, TextField, Button, } from "@mui/material";


const camps = [
    {
        name: "Chennai Blood Donation Camp",
        date: "10 March 2026",
        location: "Anna University, Chennai"
    },
    {
        name: "Madurai Mega Camp",
        date: "18 March 2026",
        location: "Madurai Medical College"
    },
    {
        name: "Coimbatore Youth Camp",
        date: "25 March 2026",
        location: "PSG Tech, Coimbatore"
    }
];

export default function Camps() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [selectedCamp, setSelectedCamp] = useState("");

    const handleRegister = () => {
        alert(`Registered Successfully for ${selectedCamp} ✅`);
        setName("");
        setEmail("");
        setMobile("");
        setSelectedCamp("");
    };

    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h3" align="center" sx={{ mb: 4 }}>
                🏕️ Blood Donation Camps
            </Typography>

            <Grid container spacing={3}>
                {camps.map((camp, index) => (
                    <Grid item xs={12} md={4} key={index}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6">{camp.name}</Typography>
                                <Typography>📅 {camp.date}</Typography>
                                <Typography>📍 {camp.location}</Typography>

                                <Button
                                    fullWidth
                                    variant="contained"
                                    color="error"
                                    sx={{ mt: 2 }}
                                    onClick={() => setSelectedCamp(camp.name)}
                                >
                                    Register
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>


            <Box sx={{ mt: 6 }}>
                <Typography variant="h4">📝 Camp Registration</Typography>

                <Card sx={{ maxWidth: 500, mt: 2 }}>
                    <CardContent>
                        <TextField fullWidth label="Name" sx={{ mb: 2 }}
                            value={name} onChange={e => setName(e.target.value)} />

                        <TextField fullWidth label="Email" sx={{ mb: 2 }}
                            value={email} onChange={e => setEmail(e.target.value)} />

                        <TextField fullWidth label="Mobile" sx={{ mb: 2 }}
                            value={mobile} onChange={e => setMobile(e.target.value)} />

                        <TextField fullWidth label="Selected Camp" value={selectedCamp} disabled />

                        <Button fullWidth variant="contained" color="success" sx={{ mt: 2 }}
                            onClick={handleRegister}>
                            Confirm Registration
                        </Button>
                    </CardContent>
                </Card>
            </Box>


        </Box>
    );
}
