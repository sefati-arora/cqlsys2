const express=require('express');
const app=express();
const PORT=3000;
 require("./connectdb").connectdb();
const adminRouter = require('./routes/usersRoute');
 app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use('/api',adminRouter);
 app.get('/',(req,res)=>{
    res.send("hello");
 })
app.listen(PORT ,() =>
{
    console.log(`server running at http://localhost:${PORT}/`);
})