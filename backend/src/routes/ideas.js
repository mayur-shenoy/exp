const express = require('express');
const Idea = require('../models/Idea');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const ideas = await Idea.find().sort({ updatedAt: -1 });
    res.json(ideas);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const idea = await Idea.create(req.body);
    res.status(201).json(idea);
  } catch (error) {
    next(error);
  }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const idea = await Idea.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    res.json(idea);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const idea = await Idea.findByIdAndDelete(req.params.id);

    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
