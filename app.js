const express =  require('express');

const app=express();

app.get('/',(req,res)=>{
    res.send('<h1>Hello i am your dad</h1>')
})

app.get('/message',(req,res)=>{
    res.send('<h1> Hello i am your grand father</h1>')
}) 

app.get('/message1',(req,res)=>{
    res.send('<h1> i am your grand dad father</h1>')
})

app.use((req,res)=>{
    res.send('<h1>Who are you</h1>');
})


app.listen(3000,()=>{console.log("Server is up and running on port 3000! Ready to handle requests.")});