const express = require('express');
const router = express.Router();
const pool = require('../db');
const verifyToken = require('../middlewares/auth');

// router.post('/addcomment', verifyToken, async (req, res) =>{

//     const { postId, comment } = req.body;

//     try
//     {

//         const userId = req.user.UserId;

//         ispostExist = await pool.query('select * from posts where postId = $1', [postId]);
//         if(ispostExist.rowCount === 0)
//         {
//             return res.status(400).json({ error: 'Post does not exist' });
//         }   

//         console.log(userId);
//         console.log(postId);
//         console.log(comment);

//         const result = await pool.query('Insert into postcomments(userid, postid , comment)values($1, $2, $3) RETURNING *', [userId, postId, comment]);
//         await pool.query('update posts set comments = comments + 1 where postid = $1', [postId]);
//         console.log(result.rows[0]);
//         res.json({ message: 'Comment added successfully', comment: result.rows[0] });

//     }
//     catch(err)
//     {
//         res.status(500).json({ error: err.message });
//     }

// });

router.post('/addcomment', verifyToken, async (req, res) => {

    const { postId, comment } = req.body;

    try {

        const userId = req.user.UserId;

        ispostExist = await pool.query('select * from posts where postId = $1', [postId]);
        if (ispostExist.rowCount === 0) {
            return res.status(400).json({ error: 'Post does not exist' });
        }

        const result = await pool.query('SELECT add_comment($1, $2, $3 )', [postId, userId, comment]);
        console.log(result.rows[0]);
        res.json({ message: 'Comment added successfully', comment: result.rows[0].add_comment });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }

});



// router.post('/addCommentReply', verifyToken, async (req, res) =>{

//     const { commentId, comment, ToUserId } = req.body;

//     try
//     {
//         const userId = req.user.UserId;

//         const isCommentExist = await pool.query('select * from postcomments where postcommentsid = $1', [commentId]);

//         if(isCommentExist.rowCount === 0)
//         {
//             return res.status(400).json({ error: 'Comment does not exist' });
//         }

//         const result = await pool.query('Insert into commentsreply(postcommentsid, fromuserid, touserid, comment)values($1, $2, $3, $4) RETURNING *', [commentId, userId , ToUserId, comment]);   
//         await pool.query('update posts set comments = comments + 1 where postid = $1', [isCommentExist.rows[0].postid]);
//         res.json({ message: 'Comment reply added successfully', commentReply: result.rows[0] });
//     }
//     catch(err)
//     {
//         res.status(500).json({ error: err.message });
//     }

// });



router.post('/addCommentReply', verifyToken, async (req, res) => {

    const { commentId, comment, ToUserId } = req.body;

    try {
        const userId = req.user.UserId;

        const result = await pool.query('CALL add_commentsReply($1, $2, $3, $4)', [commentId, userId, ToUserId, comment]);
        res.json({ message: 'Comment reply added successfully'});
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }

});

router.get('/getComments/:postid', verifyToken, async (req, res) => {

    const { postid } = req.params;

    try {
        const comments = await pool.query('select pc.*, username from postcomments pc join users u on pc.userid = u.userid where postid =$1', [postid]);

        res.json({ comments: comments.rows });

    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }

});


router.get('/getCommentsReply/:commentid', verifyToken, async (req, res) => {

    const { commentid } = req.params;

    try {
        const commentReply = await pool.query('select cr.*, u.username from commentsreply cr left join users u on u.userid = cr.fromuserid where cr.postcommentsid = $1', [commentid]);
        res.json({ commentReply: commentReply.rows });


    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});




module.exports = router;