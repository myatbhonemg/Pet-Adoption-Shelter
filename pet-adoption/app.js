const express = require("express");
const path = require ("path");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname,"public")));
app.get ("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});

app.get("/about",(req,res)=>{
    res.send("<h1> About this site</h1><p>Pet Adoption & Shelter Management</p>");
});

app.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);

});