const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = 3000;
const SECRET_KEY = "ma_cle_super_secrete_qui_ne_doit_jamais_fuiter";

const utilisateursDB = [
    { id: 1, email: "test@test.fr", password: "password123" }
];

app.post('/login', (req, res) => {
    const { email, password } = req.body;

    const utilisateur = utilisateursDB.find(
        u => u.email === email && u.password === password
    );

    if (utilisateur) {
        const payload = { userId: utilisateur.id, email: utilisateur.email };
        const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '2h' });

        res.status(200).json({
            message: "Authentification réussie",
            token: token
        });
    } else {
        res.status(401).json({ message: "Email ou mot de passe incorrect" });
    }
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});