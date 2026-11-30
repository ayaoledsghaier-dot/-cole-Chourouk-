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
      etat: { rendu: {}, },
      devoirs: [],
      creneaux: [],
      controles: []
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});