const {createInvoice,getInvoices} = require('../controllers/invoiceController');
const express = require('express');
const router = express.Router();
const {authenticateToken} = require('../middlewares/authenticateToken');

router.post('/', authenticateToken, createInvoice);
router.get('/', authenticateToken, getInvoices);
module.exports = router;