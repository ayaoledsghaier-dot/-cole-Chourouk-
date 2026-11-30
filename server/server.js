import express from "express";
import cors from "cors";
import pkg from "pg";
import dotenv from "dotenv";
dotenv.config();

const { Pool } = pkg;
const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Test simple
app.get("/api/eleves", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM eleves");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Objet kemel li App.jsx yestana
app.get("/api/data", async (req, res) => {
  try {
    const classes = await pool.query("SELECT * FROM classes");
    const eleves = await pool.query("SELECT * FROM eleves");
    const matieres = await pool.query("SELECT * FROM matieres");
    const salles = await pool.query("SELECT * FROM salles");
    const paiements = await pool.query("SELECT * FROM paiements");
    const notes = await pool.query("SELECT * FROM notes");

    res.json({
      classes: classes.rows,
      eleves: eleves.rows,
      matieres: matieres.rows,
      salles: salles.rows,
      paiements: paiements.rows,
      notes: notes.rows,
      notifs: [],
      log: [],
      etat: { rendu: {} },
      devoirs: [],
      creneaux: [],
      controles: []
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log("Server ye5dem 3al port " + PORT));