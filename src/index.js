const express = require('express')

const app = express();

app.use('/homepage',(req,res)=>{
    res.send('Welcome to the HomePage :(')
})

app.listen(5000,()=>{
    console.log('Server Listening at port 5000.....')
})