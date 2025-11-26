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
        const approved = req.query.approved ==="1";
        res.render("pet-details", { pet,approved });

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
    req.session.destroy(err=>{
        if (err){
            console.error("Logout error:", err);
            return res.status(500).send("Logout failid");
        }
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

app.get("/applications", async (req,res)=>{
    if(!req.session.userId || req.session.role != "shelter"){
        return res.redirect("/login");
    }
    
    try{
        const shelterId = req.session.userId;
        const[applications]=await pool.query(
            `SELECT a.application_id, a.status, a.home_setup, a.prior_pets,
                p.name AS pet_name,
                u.username AS adopter_name, u.email AS adopter_email
            FROM applications a
            JOIN pets p ON a.pet_id = p.pet_id
            JOIN users u ON a.adopter_id = u.user_id
            WHERE p.shelter_id = ?`, 
            [shelterId]
            
        );
        res.render("applications",{applications});
    }catch(err){
        console.error("Database error:", err);
        res.status(500).send("Error loading applications");
    }
});

app.post("/applications/:id/status", async (req, res) => {
    try {
        const applicationId = req.params.id;
        const{status} = req.body;

        await pool.query(
            "UPDATE applications SET status =? WHERE application_id=?",
            [status, applicationId]
        );

        if (status!=="Approved"){
            return res.redirect("/applications");
        }

        const[[appData]]=await pool.query(
            "SELECT pet_id FROM applications WHERE application_id=?",
            [applicationId]
        );
        const petId =appData.pet_id;

        await pool.query(
            "UPDATE pets SET status ='Adopted' WHERE pet_id=?",
            [petId]
        );

        console.log(`Pet #${petId} id now marked as Adopted.`);

        await pool.query(
            `UPDATE applications
             SET status = 'Declined'
             WHERE pet_id = ? AND application_id != ?`,
            [petId, applicationId]
        );
        console.log(`All other applications for pet#${petId} have been declined`);

        console.log("Mock Emails:");
        console.log(`Applicant for application #${applicationId}: Approved`);
        console.log(`Other applicants: Declined`);
        return res.redirect(`/pet/${petId}?approved=1`);
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Error updating pet");
    }
});

app.post("/mypets/:id/toggle", async (req, res) => {
    try {
        if(!req.session.userId || req.session.role != "shelter"){
        return res.redirect("/login");
        }
        const petId = req.params.id;

        const[[pet]]=await pool.query(
            "SELECT status FROM pets WHERE pet_id=? AND shelter_id=?",
            [petId, req.session.userId]
        );

        if (!pet){
            return res.status(404).send("Pet not found");
        }

        const newStatus =pet.status === "Active"? "Adopted":"Active";

        await pool.query(
            "UPDATE pets SET status =? WHERE pet_id=?",
            [newStatus, petId]
        );

        console.log(`Pet #${petId} status changed to ${newStatus}`);
        res.redirect("/mypets");
    
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Error toggling pet status");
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