const session = require("express-session");
const express = require("express");
const path = require ("path");
const pool = require("./db/db");

const app = express();
const PORT = 3000;

app.use(session({
    secret: "super-secret-key",
    resave: false,
    saveUninitialized: false
}));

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

app.get("/login", (req,res)=>{
    res.render("login");
});

app.post("/login", async (req, res) => {
    try {
        const {username, password} = req.body;
        const [rows] = await pool.query(
            "SELECT * FROM users WHERE username = ? AND password = ? AND role = 'shelter'",
            [username, password]
        );
        if (rows.length ===0){
            return res.status(401).render("login", {error: "Invalid credentials or not a shelter account."});           
        }
        const user = rows[0];

        req.session.userId = user.user_id;
        req.session.username = user.username;
        req.session.role = user.role;

        res.redirect("/mypets");
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Error during login");
    }
});
app.get("/logout", (req,res)=>{
    res.session.destroy(()=>{
        res.redirect("/");
    });
});

app.get("/mypets", async (req,res)=>{
    if(!req.session.userId || req.session.role != "shelter"){
        return res.redirect("/login");
    }
    
    try{
        const[pets]=await pool.query(
            "SELECT * FROM pets WHERE shelter_id = ?",
            [req.session.userId]
        );
        res.render("mypets",{
            pets,
            username: req.session.username
        });
    }catch(err){
        console.error("Database error:", err);
        res.status(500).send("Error loading dashboard");
    }
});

app.get("/pets/add", (req,res) =>{
    if(!req.session.userId || req.session.role != "shelter"){
        return res.redirect("/login");
    }
    res.render("addPet");
});

app.post("/pets/add", async (req, res) => {
    try {
        if(!req.session.userId || req.session.role != "shelter"){
        return res.redirect("/login");
        }

        const shelterId = req.session.userId;
        const{name, species_breed, photo_url,age,size,temperament,description} = req.body;

        await pool.query(
            `INSERT INTO pets (name, species_breed, photo_url, age, size, temperament, description, shelter_id)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, species_breed, photo_url,age,size,temperament,description,shelterId]
        );

        res.redirect("/mypets");
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Error adding pet");
    }
});

app.listen(PORT,()=>{
    console.log('Server running at http://localhost: ${PORT}');
});