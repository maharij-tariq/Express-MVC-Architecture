import express from 'express'
import { deleteData, getData, getProductById, productcCreate, updateData } from '../controller/product.js'
 import {protect} from "./../middleware/prod_auth_middleware.js"

const router = express.Router()


router.post('/add',protect, productcCreate);
router.get('/', getData);
router.get('/:id',protect, getProductById);
router.put('/update/:id',protect, updateData);
router.delete('/delete/:id',protect,  deleteData);


export default router;