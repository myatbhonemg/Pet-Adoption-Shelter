const express = require("express");
const path = require ("path");
const pool = require("./db/db");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname,"public")));
app.get ("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});

app.get("/pets",async(req,res)=>{
    try{
        const[rows] =await pool.query("SELECT * FROM pets WHERE status = 'ACTIVE'");
        res.json(rows);
    } catch (err){
        console.error("Database error:", err);
        res.status(500).send("Error fetching pets");
    }
});

app.listen(PORT,()=>{
    console.log('Server running at http://localhost: ${PORT}');
});