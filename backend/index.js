const express = require('express');
const connectDB = require('./config/db');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const cors = require('cors');
const postRoutes = require("./routes/postRoutes");



dotenv.config();
connectDB();

const app = express();

app.use(cors());

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use("/api/posts", postRoutes);

app.get('/', (req, res) => {
    res.send("Mini Social App backend running 🚀");
})

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT || 5000} 🚀`);
});
