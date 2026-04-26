import express from 'express';
import axios from 'axios';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.static('public')); 

app.get('/api/weather', async (req, res) => {
    try {
        const city = req.query.city;
        const key = process.env.API_KEY;
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=es&appid=${key}`;
        
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        res.status(404).json({ error: "Ciudad no encontrada" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor activo en http://localhost:${PORT}`));