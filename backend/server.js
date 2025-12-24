const express = require('express');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

// Import routes
const userRoutes = require('./Routes/user');
const postRoutes = require('./Routes/posts');
const likeRoutes = require('./Routes/likes');
const commmentRoutes = require('./Routes/comments');
const topicsRoutes = require('./Routes/topics');
const followRoutes = require('./Routes/followers');
const faceRoutes = require('./Routes/face')

app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/likes', likeRoutes);
app.use('/api/comments', commmentRoutes);
app.use('/api/topics', topicsRoutes);
app.use('/api/followers', followRoutes);
app.use('/api/face', faceRoutes)

app.post('/api/login', async (req, res) => {

  const { email, password } = req.body;
  try {

    const result = await pool.query('SELECT * FROM users WHERE Email = $1 AND PasswordHash = $2', [email, password]);

    if (result.rows.length > 0) {

      const token = jwt.sign(
        { UserId: result.rows[0].userid, Username: result.rows[0].email },
        process.env.SECRET_KEY,
        { expiresIn: '30m' }
      );


      res.json({ message: 'Login successful', user: result.rows[0], token: token });
    }
    else {
      res.status(401).json({ error: 'Invalid credentials' });
    }

  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working' });
});


app.post('/api/register', async (req, res) => {

  const { Username, Email, Password} = req.body;
  try 
  {
    const existingUser = await pool.query('SELECT * FROM users WHERE Email = $1', [Email]);
    if (existingUser.rows.length > 0) 
      {
      return res.status(400).json({ error: 'User with this email already exists' });
      }
    await pool.query('INSERT INTO users (Username, Email, PasswordHash) VALUES ($1, $2, $3)', [Username, Email, Password]);
    res.json({ message: 'User registered successfully' });
  } catch (err)
   {
    res.status(500).json({ error: err.message });
  }
});


const Port = process.env.PORT || 5000;

app.listen(Port, "0.0.0.0", () => {
  console.log(`Backend listening on ${Port}`);
});
