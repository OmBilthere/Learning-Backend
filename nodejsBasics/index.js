const express = require('express');
require("dotenv").config();

const app = express();

app.get('/', (req, res) => {
  res.send('Hello from Express!');
});
app.get('/twitter' , (req , res)=>{
    res.send('Om Bilthere')
})
app.get('/login' , (req , res)=>{
  res.send('<h1>please login at chai aur code</h1>')
})

app.get('/youtube' , (req , res) => {
   res.send("<h2>Chai aur Code </h2>")
})
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
