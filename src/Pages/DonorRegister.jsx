import { useState } from "react";
import { TextField, Button, Box, Typography, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";

import { saveData, getData } from "./Api";

export default function DonorRegister() {

    const [name, setName] = useState("");
    const [group, setGroup] = useState("");
    const [donors, setDonors] = useState(getData("donors") || []);

    const handleAdd = () => {
        if (!name || !group) return;

        const updated = [...donors, { id: Date.now(), name, group }];
        saveData("donors", updated);
        setDonors(updated);
        setName("");
        setGroup("");
    };

    const handleDelete = (id) => {
        const updated = donors.filter(d => d.id !== id);
        saveData("donors", updated);
        setDonors(updated);
    };

    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4">Donor Registration</Typography>

            <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                <TextField
                    label="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <TextField
                    label="Blood Group"
                    value={group}
                    onChange={(e) => setGroup(e.target.value)}
                />

                <Button variant="contained" onClick={handleAdd}>
                    Add
                </Button>
            </Box>

            <Table sx={{ mt: 4 }}>
                <TableHead>
                    <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Blood Group</TableCell>
                        <TableCell>Action</TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {donors.map((d) => (
                        <TableRow key={d.id}>
                            <TableCell>{d.name}</TableCell>
                            <TableCell>{d.group}</TableCell>
                            <TableCell>
                                <Button color="error" onClick={() => handleDelete(d.id)}>
                                    Delete
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Box>
    );
}
