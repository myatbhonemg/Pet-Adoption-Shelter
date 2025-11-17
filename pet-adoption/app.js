const express = require("express");
const path = require ("path");
const pool = require("./db/db");

const app = express();
const PORT = 3000;

app.set("view engine","ejs");
app.set("views",path.join(__dirname, "views"));

app.use(express.urlencoded({extended: true}));

app.use(express.static(path.join(__dirname,"public")));

app.get("/",async(req,res)=>{
    try{
        const[pets] =await pool.query("SELECT * FROM pets WHERE status = 'ACTIVE'");
        res.render("index", {pets});
    } catch (err){
        console.error("Database error:", err);
        res.status(500).send("Error loading homepage");
    }
});

app.get("/pet/:id", async (req, res) => {
    try {
        const petId = req.params.id;

        const [rows] = await pool.query(
            "SELECT p.*, u.email AS shelter_email, u.phone AS shelter_phone FROM pets p JOIN users u ON p.shelter_id = u.user_id WHERE p.pet_id = ?",
            [petId]
        );

        if (rows.length === 0) {
            return res.status(404).send("Pet not found");
        }

        const pet = rows[0];
        res.render("pet-details", { pet });

    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Error loading pet details");
    }
});

app.get("/apply/:petID", async (req, res) => {
    try {
        const petId = req.params.petID;

        const [rows] = await pool.query(
            "SELECT * FROM pets WHERE pet_id = ? ",
            [petId]
        );

        if (rows.length === 0) {
            return res.status(404).send("Pet not found");
        }

        const pet = rows[0];
        res.render("apply", { pet });

    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Error loading application form");
    }
});

app.post("/apply/:petId", async (req, res) => {
    try {
        const petId = req.params.petId;
        const { home_setup, prior_pets} = req.body;
        const adopterId = 1;
        
        await pool.query(
            "INSERT INTO applications (pet_id, adopter_id, home_setup, prior_pets) VALUES(?, ?, ?, ?)",
            [petId, adopterId, home_setup, prior_pets]
        );

        res.send("Your application has been submitted!");

    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Error submitting application");
    }
});

app.get("/pets",async(req,res)=>{
    try{
        const[pets] =await pool.query("SELECT * FROM pets");
        res.json(pets);
    } catch (err){
        console.error("Database error:", err);
        res.status(500).send("Error fetching pets");
    }
});

app.listen(PORT,()=>{
    console.log('Server running at http://localhost: ${PORT}');
});