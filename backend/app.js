import express from 'express'
import mongoose from 'mongoose';
import cors from 'cors'
import dotenv from 'dotenv'
import connectionDB from "./config/db.js";
import router from './router/route.js';
import productRoute from './router/productRoute.js'
import cartRouter from './router/cartRouter.js';
import AddressRouter from './router/AddressRouter.js'
import adminRoutes from './router/adminRoute.js'
import OrderRoute from './router/orderRouter.js'

dotenv.config()
const app = express();
const PORT = process.env.PORT;

app.use(cors())


app.use(express.json())




app.use('/',router)
app.use('/api/product', productRoute)
app.use('/cart',cartRouter)
app.use('/address',AddressRouter)
app.use('/admin',adminRoutes)
app.use('/order', OrderRoute)


    

const startServer = async() =>{
    await connectionDB();
    app.listen(PORT,()=>{
        console.log(`server is listening on ${PORT}`)
    })
}

startServer()
