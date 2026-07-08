const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static('public'));

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {       
    user: process.env.EMAIL,
    pass: process.env.PASSWORD
  }
});

app.post("/send", async (req, res) => {
  const { name, email, message } = req.body;
  try{
    await transporter.sendMail({
      from: email,
      to: process.env.EMAIL,
        subject: "New Contact message", 
        text: `Name: ${name}
        Email: ${email}

        Message:
        ${message}`
    });
    res.json({ message: "Email sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ message: "Failed to send email." });         
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});