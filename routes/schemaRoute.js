const express = require('express');
const router = express.Router();
const schemaController = require('../controllers/schemaController.js');

router.post('/create-schema', schemaController.createSchema);

module.exports = router;
