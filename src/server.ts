import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes';
import offerRoutes from './routes/offerRoutes';

dotenv.config();


export const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use('/users', userRoutes);
app.use('/api', offerRoutes);

app.get('/', (req: Request, res: Response) => {
    res.json({ message: "Rewards API is running" });
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}
