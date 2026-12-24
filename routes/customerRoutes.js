const {createCustomer, getCustomers, getCustomerById, deleteCustomer} = require('../controllers/customerController');
const {authenticateToken} = require('../middlewares/authenticateToken');

const router = require('express').Router();

router.post('/', authenticateToken, createCustomer);
router.get('/', authenticateToken, getCustomers);
router.get('/:id', authenticateToken, getCustomerById);
router.delete('/:id', authenticateToken, deleteCustomer);

module.exports = router;