const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const faqRoute = require('./routes/faq');

const app = express();
app.use(cors());
app.use(express.json());

// Local MongoDB URI
const MONGO_URI = "mongodb://127.0.0.1:27017/college_chatbot";

mongoose.connect(MONGO_URI)
.then(()=>console.log("MongoDB connected locally"))
.catch(err=>console.log("MongoDB connection error:", err));

app.use('/api', faqRoute);

const PORT = 4000;
app.listen(PORT, ()=>console.log(`Server running on port ${PORT}`));
