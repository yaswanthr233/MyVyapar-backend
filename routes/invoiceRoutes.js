const {createInvoice,getInvoices, deleteInvoice, getInvoiceById} = require('../controllers/invoiceController');
const express = require('express');
const router = express.Router();
const {authenticateToken} = require('../middlewares/authenticateToken');

router.post('/', authenticateToken, createInvoice);
router.get('/', authenticateToken, getInvoices);
router.get('/:id', authenticateToken, getInvoiceById);
router.delete('/:id', authenticateToken, deleteInvoice);
module.exports = router;