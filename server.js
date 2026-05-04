const express = require('express');

const app = express();
const PORT =3000;
app.use(express.json());
app.use(express.urlencoded({extended : true}));

app.use(express.static('public'));

let users = [];

app.post('/signup',(req,res)=>{
    const{name,email,password} = req.body;
    if(!name|| !email || !password){
        return res.status(400).json({message : `All fields are required`});
    }
    const userExists = users.find(u => u.email === email);
    if(userExists){
        return res.status(400).json({message : "User already exists."});
    }
    
    users.push({name, email, password});
    console.log(users);
    
    res.status(201).json({message:'signup completed!!'});
});

app.listen(PORT, ()=>{
    console.log(`Server is running in PORT: ${PORT}`)
});