import express from 'express';
import cors from 'cors';
import userRoutes from './routes/userRoutes.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filenamename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filenamename);

const app = express();
app.use(cors());
app.use(express.json());

// servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, '../frontend')));

app.use('/users', userRoutes);

app.listen(3000, () => {
    console.log('Server Dandole En http://localhost:3000');
});