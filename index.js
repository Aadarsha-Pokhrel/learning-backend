
require('dotenv').config()

const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Aaku Paku ye sachi jacket ko lagi thankyou hahaha')
})

app.get('/facebook',(req,res)=>{
    res.send('AadarshaPokhrel.com')
})

app.get('/login',(req,res)=>{
   res.send('<h1> please login here </h1>');
})

app.get('/youtube',(req,res)=>{
  res.send("<h2> chai aur code </h2>")
})

app.get('/trying',(req,res)=>{
  res.send("This is just trying if it works or not")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})

