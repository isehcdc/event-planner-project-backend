const pool = require('../config/db');

exports.getEvents = async (req, res) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query('SELECT * FROM events WHERE user_id = ? ORDER BY date, time', [userId]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.createEvent = async (req, res) => {
  try {
    const userId = req.user.id;
    const { title, description, date, time, location, guests } = req.body;
    const [result] = await pool.query(
      'INSERT INTO events (user_id, title, description, date, time, location, guests) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [userId, title, description, date || null, time || null, location || null, guests || null]
    );
    const insertId = result.insertId;
    const [rows] = await pool.query('SELECT * FROM events WHERE id = ?', [insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const userId = req.user.id;
    const eventId = req.params.id;
    
    const [check] = await pool.query('SELECT * FROM events WHERE id = ? AND user_id = ?', [eventId, userId]);
    if (!check.length) return res.status(404).json({ message: 'Event not found or not yours' });

    const { title, description, date, time, location, guests } = req.body;
    await pool.query(
      'UPDATE events SET title=?, description=?, date=?, time=?, location=?, guests=? WHERE id=?',
      [title, description, date || null, time || null, location || null, guests || null, eventId]
    );
    const [rows] = await pool.query('SELECT * FROM events WHERE id = ?', [eventId]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const userId = req.user.id;
    const eventId = req.params.id;
    const [check] = await pool.query('SELECT * FROM events WHERE id = ? AND user_id = ?', [eventId, userId]);
    if (!check.length) return res.status(404).json({ message: 'Event not found or not yours' });

    await pool.query('DELETE FROM events WHERE id = ?', [eventId]);
    res.json({ message: 'Event deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
