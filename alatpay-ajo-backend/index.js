// index.js
require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors()); // Allows your React app to talk to this server

const ALATPAY_API_KEY = process.env.ALATPAY_API_KEY;
const ALATPAY_API_URL = 'https://apibox.alatpay.ng'; // Fictional API URL

// Endpoint to create a new group (and associated virtual account)
app.post('/api/create-group', async (req, res) => {
  const { groupName, adminEmail } = req.body;

  if (!groupName || !adminEmail) {
    return res.status(400).json({ message: 'Group name and email are required.' });
  }

  try {
    const response = await axios.post(
      `${ALATPAY_API_URL}/v1/virtual-accounts`,
      {
        account_name: groupName,
        email: adminEmail,
      },
      {
        headers: {
          'Authorization': `Bearer ${ALATPAY_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    // Send the successful response from ALATPay back to the React front-end
    res.status(201).json(response.data);

  } catch (error) {
    console.error('Error creating virtual account:', error.response?.data || error.message);
    res.status(500).json({ message: 'Failed to create virtual account.' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));