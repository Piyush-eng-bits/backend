require('dotenv').config()
const express = require('express')
// OR 
// import express from 'express'

const app = express()

const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/twitter', (req, res)=>{
    res.send('Piyush Yadav')
})
app.get('/login', (req, res)=>{
    res.send('<h1>Please login at login.com</h1>');
})
app.get('/youtube', (req, response)=>{
    response.send("<h2>Welcome to youtube</h2>");
})

// app.listen(port, callback)
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
