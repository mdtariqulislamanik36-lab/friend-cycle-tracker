
const express = require('express');
const router = express.Router();
const Member = require('../models/Member');

// @route   GET /api/members
// @desc    Get all members
router.get('/', async (req, res) => {
  try {
    const members = await Member.find();
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/members
// @desc    Create a member
router.post('/', async (req, res) => {
  try {
    const { name, email, role, phone } = req.body;
    const member = new Member({ name, email, role, phone });
    const savedMember = await member.save();
    res.status(201).json(savedMember);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/members/:id
// @desc    Delete a member
router.delete('/:id', async (req, res) => {
  try {
    await Member.findByIdAndDelete(req.params.id);
    res.json({ message: 'Member deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
