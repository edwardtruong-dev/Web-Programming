const express = require('express');
const router = express.Router();

let projects = [
  { id: 1, title: 'Edward Portfolio', tech: 'HTML/CSS/JS' },
  { id: 2, title: 'Random Joke Fetcher', tech: 'Fetch API' },
];
let nextId = 3;

router.get('/', (req, res) => {
  const { tech } = req.query;
  const list = tech
    ? projects.filter((p) => p.tech.toLowerCase().includes(tech.toLowerCase()))
    : projects;
  res.json(list);
});

router.get('/:id', (req, res) => {
  const item = projects.find((p) => p.id === +req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

router.post('/', (req, res) => {
  const { title, tech } = req.body || {};
  if (!title || !tech) return res.status(400).json({ error: 'title and tech are required' });
  const created = { id: nextId++, title, tech };
  projects.push(created);
  res.status(201).json(created);
});

router.put('/:id', (req, res) => {
  const idx = projects.findIndex((p) => p.id === +req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  projects[idx] = { id: +req.params.id, ...req.body };
  res.json(projects[idx]);
});

router.patch('/:id', (req, res) => {
  const item = projects.find((p) => p.id === +req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  Object.assign(item, req.body);
  res.json(item);
});

router.delete('/:id', (req, res) => {
  projects = projects.filter((p) => p.id !== +req.params.id);
  res.status(204).send();
});

module.exports = router;