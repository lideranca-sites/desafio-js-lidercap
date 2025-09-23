import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './modules/auth/routes';
import userRoutes from './modules/users/routes';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/api', authRoutes);
app.use('/api', userRoutes);


app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});