const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Simulación de base de datos en memoria
let tareas = [
  { id: 1, nombre: 'Aprender React', estado: 'Sin iniciar' },
  { id: 2, nombre: 'Aprender Angular', estado: 'En progreso' },
  { id: 3, nombre: 'Aprender TypeScript', estado: 'Terminada' },
];

// Endpoints CRUD
app.get('/tareas', (req, res) => res.json(tareas));

app.post('/tareas', (req, res) => {
  const nueva = { ...req.body, id: Date.now() };
  tareas.push(nueva);
  res.json(nueva);
});

app.delete('/tareas/:id', (req, res) => {
  const id = Number(req.params.id);
  tareas = tareas.filter(t => t.id !== id);
  res.json({ ok: true });
});

app.put('/tareas/:id', (req, res) => {
  const id = Number(req.params.id);
  tareas = tareas.map(t => t.id === id ? { ...t, ...req.body } : t);
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`Backend corriendo en http://localhost:${PORT}`));