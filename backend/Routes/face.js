const exprees = require('express');
const router = exprees.Router();
const pool = require('../db');


router.post('/addfaces',  async (req, res) =>
{
    const { empId, front, right, left  } = req.body;

    try
    {
        // userId = req.user.UserId;

        const result = await pool.query('Insert into facestore (empid, frontIamge, rightImage, leftImage)values($1, $2, $3, $4) returning *', [empId, front, right, left]);
        res.json({ message: result.rows[0] });
    }
    catch(err)
    {
        res.status(500).json({ error: err.message });
    }
});

router.get('/getfaces/:empid',  async (req, res) => {

    const { empid } = req.params;

    try {
        const result = await pool.query('select * from facestore where empid = $1', [empid]);
        res.json({ result: result.rows });


    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/saveresult',  async (req, res) =>
{
    const { faceStoreId, result1  } = req.body;

    try
    {
        // userId = req.user.UserId;

        const result = await pool.query('Insert into face (faceStoreId, result)values($1, $2) returning *', [faceStoreId, result1]);
        res.json({ message: result.rows[0] });
    }
    catch(err)
    {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
