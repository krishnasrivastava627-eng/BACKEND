const express = require('express');
const app = express();
app.set('views engine','ejs');

app.get('',(req,res)=>{
res.render('home',{name:'Dom'});
})
app.listen(3000,()=>{
    console.log("Server running on port 3000");
});


app.get('/users',(req,res)=>{
    return res.json()
})

app.get('/data',(req,res)=>{
    const html=
    <ul>
        ${users=map}
    </ul>
})