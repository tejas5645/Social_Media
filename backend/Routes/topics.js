const express = require('express');
const router = express.Router();
const pool = require('../db');
const verifyToken = require('../middlewares/auth');


router.get('/getTopics', async (req, res) => {
    try
    {
        const topics = await pool.query('select * from topics');
        res.json({ topics: topics.rows });

    }
    catch(err)
    {
        res.status(500).json({ error: err.message });
    }
});

router.get('/getSubTopics/:topicid', async (req, res) => {

    const { topicid } = req.params;

    try
    {
        const subtopics = await pool.query('select * from subtopics where topicsid = $1', [topicid]);
        res.json({ subtopics: subtopics.rows });

    }
    catch(err)
    {
        res.status(500).json({ error: err.message });
    }
});


module.exports = router;