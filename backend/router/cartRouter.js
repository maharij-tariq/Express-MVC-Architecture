import express from 'express'
import { addItemCart, deleteCart, fetchCart, updatedCart } from '../controller/logicCart.js'
import { protect } from '../middleware/prod_auth_middleware.js'

const router = express.Router()


router.post('/add',protect, addItemCart)
router.post('/update',protect, updatedCart)
router.post('/delete',protect, deleteCart)
router.get('/:userId',protect, fetchCart)

export default router;