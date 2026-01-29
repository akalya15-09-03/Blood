import { useState } from "react";
import { Box, Typography, Button, Card, CardMedia, CardContent, TextField, Stack, Table, TableBody, TableCell, TableHead, TableRow, } from "@mui/material";


import DonateImage from "../assets/images/donate.jpg";
import img1 from "../assets/images/b1.jpg";
import img2 from "../assets/images/b2.jpg";
import img3 from "../assets/images/b3.jpg";
import img4 from "../assets/images/b4.jpg";
import img5 from "../assets/images/b5.jpg";

const camps = [
  { name: "Chennai Mega Blood Camp", image: img1 },
  { name: "Madurai Life Saver Camp", image: img2 },
  { name: "Coimbatore Youth Camp", image: img3 },
  { name: "Trichy Emergency Camp", image: img4 },
  { name: "Salem Rural Camp", image: img5 },
];

export default function Awareness() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    amount: "",
  });

  const [donations, setDonations] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });


  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone || !form.amount) {
      alert("Please fill all fields!");
      return;
    }

    if (editIndex !== null) {
      const updated = [...donations];
      updated[editIndex] = form;
      setDonations(updated);
      setEditIndex(null);
    } else {
      setDonations([...donations, form]);
    }

    setForm({ name: "", email: "", phone: "", amount: "" });
    setShowForm(false);
  };


  const handleEdit = (index) => {
    setForm(donations[index]);
    setEditIndex(index);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    const filtered = donations.filter((_, i) => i !== index);
    setDonations(filtered);
  };

  return (
    <Box sx={{ p: 3, bgcolor: "#fff5f5", minHeight: "100vh" }}>

      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
        <Button variant="contained" color="error" onClick={() => setShowForm(true)}>
          Payment / Donate
        </Button>
      </Box>

      <Typography variant="h4" mb={3} color="error">
        Blood Donation Awareness Camps
      </Typography>


      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 2,
          mb: 4,
        }}
      >
        {camps.map((camp, i) => (
          <Card key={i}>
            <CardMedia
              component="img"
              height="140"
              image={camp.image}
              alt={camp.name}
            />
            <CardContent>
              <Typography variant="h6">{camp.name}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>


      {showForm && (
        <Box
          sx={{
            display: "flex",
            gap: 2,
            mt: 4,
            border: "1px solid #f28c8c",
            borderRadius: 2,
            overflow: "hidden",
            height: { xs: "auto", md: "400px" },
          }}
        >
          <Box sx={{ flex: 1 }}>
            <img
              src={DonateImage}
              alt="Donate"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </Box>

          <Box sx={{ flex: 1, p: 4 }}>
            <Typography variant="h5" mb={2} color="error">
              {editIndex !== null ? "Edit Payment" : "Donation Form"}
            </Typography>

            <Stack spacing={2}>
              <TextField label="Full Name" name="name" value={form.name} onChange={handleChange} />
              <TextField label="Email" name="email" value={form.email} onChange={handleChange} />
              <TextField label="Phone" name="phone" value={form.phone} onChange={handleChange} />
              <TextField
                label="Donation Amount (₹)"
                name="amount"
                type="number"
                value={form.amount}
                onChange={handleChange}
              />

              <Button variant="contained" color="error" onClick={handleSubmit}>
                {editIndex !== null ? "Update" : "Donate"}
              </Button>
            </Stack>
          </Box>
        </Box>
      )}


      {donations.length > 0 && (
        <>
          <Typography variant="h5" mt={5} mb={2} color="error">
            Payment Details
          </Typography>

          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Name</b></TableCell>
                <TableCell><b>Email</b></TableCell>
                <TableCell><b>Phone</b></TableCell>
                <TableCell><b>Amount (₹)</b></TableCell>
                <TableCell><b>Actions</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {donations.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell>{item.phone}</TableCell>
                  <TableCell>₹{item.amount}</TableCell>
                  <TableCell>
                    <Button size="small" onClick={() => handleEdit(index)}>
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => handleDelete(index)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      )}
    </Box>
  );
}
