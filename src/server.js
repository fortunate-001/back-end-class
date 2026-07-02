require('dotenv').config();
const express = require('express')
const product = require('./model/productModel')
const cors = require('cors')
const connectDB = require('./config/database');
const productRoutes = require('./routes/productRoutes');
const app = express();
const authRoutes = require('./routes/authRoutes')


connectDB();
const PORT = process.env.PORT || 5001;

app.use(cors())
app.use(express.json())

app.use('/api/products', productRoutes);

app.use('/', authRoutes); 
 


app.use('/api/auth', authRoutes);
 

 

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})