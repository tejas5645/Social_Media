const exprees = require('express');
const router = exprees.Router();
const pool = require('../db');
const verifyToken = require('../middlewares/auth');


router.post('/addfollowing', verifyToken, async (req, res) =>
{
    const { followingUserId } = req.body;

    try
    {
        userId = req.user.UserId;

        const result = await pool.query('SELECT add_following($1, $2) AS message', [userId, followingUserId]);
        res.json({ message: result.rows[0].message });
    }
    catch(err)
    {
        res.status(500).json({ error: err.message });
    }
});

router.post('/removefollowing', verifyToken, async (req, res) =>
{

    const { followingUserId } = req.body;

    try
    {
        userId = req.user.UserId;

        const result = await pool.query('SELECT remove_following($1, $2) AS message', [userId, followingUserId]);
        res.json({ message: result.rows[0].message });
    }
    catch(err)
    {
        res.status(500).json({ error: err.message });
    }

});

router.delete('/deleteUnfollowedRows',async (req, res) =>
{
    try
    {
        await pool.query('DELETE FROM followers WHERE isfollowed = false');
        res.json({ message: 'Unfollowed rows deleted successfully' });
    }
    catch(err)
    {
        res.status(500).json({ error: err.message });
    }
});





module.exports = router;