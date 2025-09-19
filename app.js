require('dotenv').config();

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');  
const postRoutes = require('./routes/postLogRoutes'); 
const bodyParser = require('body-parser'); 


const app = express();

app.use(cors()); 
app.use(bodyParser.json()); 

app.use('/api', postRoutes); 

const port = process.env.PORT || 3000; 
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});