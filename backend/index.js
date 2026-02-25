import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import userRouter from './route/user.route.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: process.env.FRONTEND_URL || ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'],
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Add Routes
app.use('/api/user', userRouter);

app.get('/', (req, res) => {
    res.json({ message: "Welcome to Knowledge Graph Builder API" });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
