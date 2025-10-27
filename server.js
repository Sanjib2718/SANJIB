require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');

const app = express();
app.use(helmet());
app.use(express.json());
app.use(cors());
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, 
  max: 10
});
app.use(limiter);
app.use(express.static('public')); 
app.post('/api/check-cibil', async (req, res) => {
  try {
    const { name, pan, mobile, dob } = req.body;
    if (!name || !pan || !mobile || !dob) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const seed = pan.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const score = 300 + (seed % 601); 

    const category = score >= 750 ? 'Excellent'
                   : score >= 650 ? 'Good'
                   : score >= 550 ? 'Average'
                 : 'Poor';

    return res.json({
      name,
      pan,
      mobile: `+91-${mobile}`,
      dob,
      score,
      category,
      note: 'Demo response — not an official CIBIL score.'
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
