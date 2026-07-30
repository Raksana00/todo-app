const authRouter = require('./routes/authRoutes');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes=require('./routes/authRoutes');
const todoRoutes=require('./routes/todoRoutes');

// Məxfiləri (.env faylını) yükləyirik
dotenv.config();

const app = express();

// Güvənlik və Məlumat oxuma middleware-ləri
app.use(cors());
app.use(express.json());
app.use('/api/auth',authRoutes);
app.use('/api/todos',todoRoutes);

// Təməl test marşrutu (Route)
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: "Todo App Auth Server uğurla çalışır!"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`=================================`);
  console.log(`Server ${PORT} portunda başladı!`);
  console.log(`=================================`);
});