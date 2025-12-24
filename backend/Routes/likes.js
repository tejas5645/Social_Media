const express = require('express');
const router = express.Router();
const pool = require('../db');
const verifyToken = require('../middlewares/auth');


router.post('/addLike', verifyToken, async(req, res)=>{

    const {postId} = req.body;

    console.log(postId);

    try
    {
        userId = req.user.UserId;

        console.log(userId);

        const checkAlreadyLiked = await pool.query('select * from postlikes where userid = $1 and postid = $2 and isliked = false', [userId, postId]);
        if(checkAlreadyLiked.rowCount > 0)
        {
            await pool.query('update postlikes set isliked = true where userid = $1 and postid = $2', [userId, postId]);
            await pool.query('update posts set likes = likes + 1 where postid = $1', [postId]);
            return res.json({ message: 'Like added successfully' });
        }

        const isLiked = await pool.query('select * from postlikes where UserId = $1 and postId = $2 and isliked = true', [userId, postId]);

        if(isLiked.rowCount > 0)
        {
            return res.status(400).json({ error: 'Post already liked by user' });
        }

        const result = await pool.query('Insert into postlikes(Userid, postid)values($1, $2) RETURNING *', [userId, postId]);
        await pool.query('update posts set likes = likes + 1 where postid = $1', [postId]);
        res.json({ message: 'Like added successfully' , like : result.rows[0]});
    }
    catch(err)
    {
        res.status(500).json({ error: err.message });
    }

});

router.put('/removeLike', verifyToken, async(req, res)=>{

    const {postId} = req.body;

    try
    {
        userId = req.user.UserId;

        const checkAlreadyEntry = await pool.query('select * from postlikes where userid = $1 and postid = $2 and isliked = true', [userId, postId]);
        if(checkAlreadyEntry.rowCount > 0)
        {
            await pool.query('update postlikes set isliked = false where userid = $1 and postid = $2', [userId, postId]);
            await pool.query('update posts set likes = likes - 1  where postid = $1', [postId]);
            return res.json({ message: 'Like remove successfully' });
        }
        else
        {
            return res.status(400).json({ error: 'Post not liked by user' });
        }
    }
    catch(err)
    {
        res.status(500).json({ error: err.message });
    }

});

router.delete('/deleteUnlikeEntries', async(req, res)=>
{
    try
    {

        await pool.query('delete from postlikes where islike = false');
        res.json({ message: 'Unliked entries deleted successfully' });

    }
    catch(err)
    {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;