const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connexion à MongoDB (NOUVELLE méthode sans options)
mongoose.connect('mongodb://127.0.0.1:27017/todoApp')
  .then(() => console.log('Connecté à la base de données MongoDB'))
  .catch((err) => console.log('Erreur de connexion à MongoDB:', err));

// ROUTES

// Récupérer les tâches
app.get('/tasks', (req, res) => {
  res.send([]); // tu compléteras avec MongoDB
});

// Ajouter une tâche
app.post('/tasks', (req, res) => {
  res.send({ message: 'Tâche ajoutée' }); // tu compléteras avec MongoDB
});

// Lancer le serveur
app.listen(5000, () => {
  console.log('Serveur backend en cours d\'exécution sur le port 5000');
});
