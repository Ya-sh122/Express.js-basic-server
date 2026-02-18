//<-----------index.js--------
const express = require('express');
const app = express();
const bookRouter = require('./routes/books');

app.use('/books', bookRouter);


app.listen(2000,()=>{console.log('Server is  running at port 2000')});



//<--------------books.js-------is a separate file made via express-Router
const express = require('express');
const routers = express.Router();

routers.get('/',(req, res)=>{
    res.send('Here is the list of books!');
})

routers.post('/',(req,res)=>{
    res.send('Book has been added!');
})

module.exports = routers;
