const express = require('express');
const router = express.Router();
const pool = require('../db');
const verifyToken = require('../middlewares/auth');
const { use } = require('react');


router.get('/getPosts', async (req, res) => {

    try {

        const result = await pool.query('SELECT * FROM posts where isdeleted = false');
        res.json({ posts: result.rows });

    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }

});


router.post('/addPost', verifyToken, async (req, res) => {

    const { content, title, description, image } = req.body;

    try {

        const userId = req.user.UserId;
        const result = await pool.query('Insert into posts(userId, content, title, description, image)values($1, $2, $3, $4, $5) RETURNING *', [userId, content, title, description, image]);

        res.json({ message: 'Post added successfully', post: result.rows[0] });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }

});


router.get('/getLatestPosts', async (req, res) => {

    try {
        // const result = await pool.query('select p.postId, p.userId, p.content, p.title, p.description, p.image , p.CreatedAt, count(pl.postId) as likes from posts p left join postlikes pl on pl.postid = p.postid where p.postid in(select postid from posts order by postid desc limit 20) group by p.postid,p.userId,p.content, p.title, p.description, p.image, p.CreatedAt order by p.postid desc');
        const result = await pool.query('select u.username, p.* from posts p left join users u on u.userid = p.userid where p.isdeleted = false order by p.postid desc limit 20');

        res.json({ posts: result.rows });

    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }

});



// router.get('/getPostById/:id', verifyToken, async (req, res) => {
//     const { id } = req.params;

//     try {
//         const userId = req.user.UserId;

//         isPostExist = await pool.query('select * from posts where postId = $1', [id]);
//         if (isPostExist.rowCount === 0) {
//             return res.status(400).json({ error: 'Post does not exist' });
//         }

//         const isLikedByUser = await pool.query('select * from postLikes where postid  = $1 and userid = $2 and isLiked = true', [id, userId]);

//         let isLiked = false;

//         if (isLikedByUser.rowCount > 0) {
//             isLiked = true;
//         }
//         else {
//             isLiked = false;
//         }

//         const isSavedByUser = await pool.query('select * from savedposts where postid  = $1 and userid = $2 and issaved = true', [id, userId]);

//         let isSaved = false;

//         if (isSavedByUser.rowCount > 0) {
//             isSaved = true;
//         }

//         const postComments = await pool.query('select * from postcomments where postid = $1', [id]);

//         const loggedInUserComments = await pool.query('select * from postcomments where userid = $1 and postid = $2', [userId, id]);

//         const result = await pool.query('select * from posts where postid = $1 and isdeleted = false', [id]);
//         res.json({ post: result.rows[0], comments: postComments.rows, loggedInUserComments: loggedInUserComments.rows, isLikedByUser: isLiked, isSavedByUser: isSaved });

//     }
//     catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

router.get('/getPostById/:id', verifyToken, async (req, res) => {
    const { id } = req.params;

    try {
        const userId = req.user.UserId;
        console.log(userId)

        const result = await pool.query('SELECT get_post_details($1, $2)', [id, userId]);
        res.json(result.rows[0].get_post_details);

    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }

});




router.get('/searchByTitle/:title', async (req, res) => 
{
    const { title } = req.params;
    try
    {
        const result = await pool.query(`select p.*, u.username from posts p join users u on u.userid = p.userid where title ilike '%' || $1 || '%' and p.isdeleted = false`, [title]);
        res.json({ posts: result.rows } );

    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }

});



router.get('/getPostByUserId/:userId', async (req, res) => {

    const { userId } = req.params;
    try {

        const checkUser = await pool.query('select * from users where userid = $1', [userId]);

        if (checkUser.rowCount === 0) {
            return res.status(400).json({ error: 'User does not exist' });
        }

        const result = await pool.query('select * from posts where userid = $1', [userId]);
        res.json({ posts: result.rows });


    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }


});



router.put('/deletePost', verifyToken, async (req, res) => {

    const { postId } = req.body;

    try {
        const userId = req.user.UserId;

        const isPostExist = await pool.query('select * from posts where postid = $1 and userid = $2', [postId, userId]);

        if (isPostExist.rowCount === 0) {
            return res.status(400).json({ error: 'Post does not exist or you are not authorized to delete this post' });
        }

        await pool.query('update posts set isdeleted = true where postid = $1 and userid = $2', [postId, userId]);
        res.json({ message: 'Post deleted successfully' });

    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }

});


router.post('/savePost', verifyToken, async (req, res) => {
    const { postId } = req.body;

    try {
        const userId = req.user.UserId;

        const existingEntry = await pool.query('select * from savedposts where userid = $1 and postid = $2 and issaved = false', [userId, postId]);
        if (existingEntry.rowCount > 0) {

            await pool.query('update savedposts set issaved = true where userid = $1 and postid = $2', [userId, postId]);
            return res.json({ message: 'Post saved successfully' });
        }

        await pool.query('Insert into savedposts(userid, postid)values($1, $2)', [userId, postId]);
        res.json({ message: 'Post saved successfully' });

    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/unsavePost', verifyToken, async (req, res) => {
    const { postId } = req.body;

    try {
        const userId = req.user.UserId;

        const existingEntry = await pool.query('select * from savedposts where userid = $1 and postid = $2 and issaved = true', [userId, postId]);
        if (existingEntry.rowCount > 0) {

            await pool.query('update savedposts set issaved = false where userid = $1 and postid = $2', [userId, postId]);
            return res.json({ message: 'Post Unsaved successfully' });
        }

        res.status(400).json({ error: 'Post is not saved by user' });
        
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});


router.post('/deleteUnsaveEntries', verifyToken, async (req, res) => {
    

    try {
       
        await pool.query('delete from savedposts where issaved = false');
        res.json({ message: 'Unsave entries deleted successfully' });
        
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;