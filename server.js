import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import connectDB from './db/dbConfig.js';
import authRoutes from './routes/AuthRoutes.js';
import homeRoutes from './routes/Home.js';
import adminRoutes from './routes/Admin.js';
import userRoutes from './routes/getAllUsers.js';
connectDB();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/home' , homeRoutes);
app.use('/api/admin' , adminRoutes);

app.get('/', (req, res) => {
  res.send('Hello from the auth server!');
});

app.listen(PORT, () => {
  console.log(`Auth server is running on http://localhost:${PORT}`);
});