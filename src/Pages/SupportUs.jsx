import { useState } from "react";
import {Card,CardContent,TextField,Button,Typography,Box,Dialog,DialogTitle,DialogContent,DialogActions,Divider} from "@mui/material";

import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer} from "recharts";

export default function SupportUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [supporters, setSupporters] = useState([]);
  const [currentSupporter, setCurrentSupporter] = useState(null);
  const [open, setOpen] = useState(false);

  const handleSubmit = () => {
    const supporter = { name, email, mobile, message };
    setSupporters([...supporters, supporter]);
    setCurrentSupporter(supporter);
    setOpen(true);

    setName("");
    setEmail("");
    setMobile("");
    setMessage("");
  };

  const chartData = supporters.map((s, i) => ({
    name: s.name,
    donation: 1
  }));

  return (
    <Box sx={{ p: 4 }}>

      <Card sx={{ maxWidth: 600, mx: "auto", boxShadow: 6 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            ❤️ Support Our Mission
          </Typography>

          <TextField
            fullWidth
            label="Name"
            sx={{ mt: 2 }}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            fullWidth
            label="Email"
            sx={{ mt: 2 }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            fullWidth
            label="Mobile"
            sx={{ mt: 2 }}
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />

          <TextField
            fullWidth
            label="Message"
            multiline
            rows={3}
            sx={{ mt: 2 }}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <Button
            fullWidth
            variant="contained"
            color="success"
            sx={{ mt: 3 }}
            onClick={handleSubmit}
          >
            Proceed
          </Button>
        </CardContent>
      </Card>


      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle> Successful 🎉</DialogTitle>
        <DialogContent>
          <Typography>
            Thank you for supporting My Blood Foundation.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>


      {currentSupporter && (
        <Card sx={{ maxWidth: 500, mx: "auto", mt: 5, boxShadow: 5 }}>
          <CardContent>
            <Typography variant="h4" gutterBottom>
              🧾 Donation Receipt
            </Typography>
            <Divider sx={{ mb: 2 }} />

            <Typography>Name: {currentSupporter.name}</Typography>
            <Typography>Email: {currentSupporter.email}</Typography>
            <Typography>Mobile: {currentSupporter.mobile}</Typography>
            <Typography>Message: {currentSupporter.message}</Typography>

            <Typography sx={{ mt: 2 }}>
              Date: {new Date().toLocaleDateString()}
            </Typography>

            <Typography>
              Receipt ID: #{Math.floor(Math.random() * 100000)}
            </Typography>

            <Button
              fullWidth
              variant="outlined"
              sx={{ mt: 2 }}
              onClick={() => window.print()}
            >
              Print Receipt
            </Button>
          </CardContent>
        </Card>
      )}

      <Card sx={{ maxWidth: 700, mx: "auto", mt: 5, boxShadow: 6 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            📊 Donation Chart
          </Typography>

          <Typography sx={{ mb: 2 }}>
            Total Supporters: {supporters.length}
          </Typography>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="donation" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </Box>
  );
}
