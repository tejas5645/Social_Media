const express = require('express');
const router = express.Router();
const pool = require('../db');
const verifyToken = require('../middlewares/auth');

// Get all users
router.get('/getUsers', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users');
    res.json({ users: result.rows });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add new user
router.post('/addUser', async (req, res) => {

  const { Username, Email, PasswordHash } = req.body;

  try {
    await pool.query('INSERT INTO users (Username, Email, PasswordHash) VALUES ($1, $2, $3)', [Username, Email, PasswordHash]);
    res.json({ message: 'User added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// router.get('/getUserById/:id', verifyToken,  async (req, res) => {
//   const { id } = req.params;
//   try {
//     const result = await pool.query('SELECT * FROM users WHERE UserId = $1', [id]);

//     userId = req.user.UserId;

//         userId = 1

//       if (result.rowCount === 0) 
//       {
//         return res.status(404).json({ error: 'User not found' });
//       }

//       const isFollowedByLoginUser = await pool.query('SELECT * FROM followers WHERE UserId = $1 AND followinguserid = $2 AND isfollowed= true', [userId, id]);

//       let isFollowed = false;


//       if(isFollowedByLoginUser.rowCount > 0)
//       {
//         isFollowed = true;
//       }

//       const posts =  await pool.query('select * from posts where userid = $1 and isdeleted = false', [id]);

//     res.json({ user: result.rows[0] , isFollowedByLoginUser: isFollowed , posts : posts.rows });

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });



router.get('/getUserById/:id', verifyToken, async (req, res) => {
  const { id } = req.params;
  try {
    userId = req.user.UserId;

    console.log(userId)
     console.log(id)

    const result = await pool.query('SELECT * FROM get_userById($1, $2)', [userId, id]);

    // console.log(result.rows[0].get_userbyid);

    res.json(result.rows[0].get_userbyid);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




router.get('/myprofile', verifyToken, async (req, res) => {
  // req.user is available here
  const userId = req.user.UserId;

  // console.log(userId);
  // console.log(req.user.UserId);

  const result = await pool.query('SELECT Username, Email, followers, following FROM users WHERE UserId=$1', [userId]);
  const posts = await pool.query('select * from posts where userid = $1 and isdeleted = false', [userId]);

  res.json({
    Message: 'profile get successfully',
    user: result.rows[0],
    posts: posts.rows
  });
});

router.get('/getUsersLikedPosts', verifyToken, async (req, res) => {

  try {

    const likedPosts = await pool.query('select * from posts where postid in (select postid from postlikes where userid = $1 and isliked = true)', [req.user.UserId]);
    res.json({ likedPosts: likedPosts.rows });
  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }

});


router.post('/changePassword', verifyToken,async(req, res) =>{

  const { oldPasswordHash, newPasswordHash } = req.body;

  try
  {
      const userId = req.user.UserId;
      const result = await pool.query('SELECT change_password($1, $2, $3) AS message', [userId, oldPasswordHash, newPasswordHash]);
      res.json({ message: result.rows[0].message });
  }
  catch(err)
  {      res.status(500).json({ error: err.message });
  }

});


module.exports = router;
