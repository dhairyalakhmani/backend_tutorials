require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter' , (req , res) => {
    res.send('ye mera twitter ka username hai')
})

app.get('/login' , (req , res) => {
    res.send('<h1> Please enter your login credentials </h1>')
})

app.get('/youtube' , (req , res) => {
    res.send('<h2> Mujhe videos dekhni hai </h2>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})