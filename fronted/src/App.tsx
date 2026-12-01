import React from 'react';
import {createBrowserRouter,Outlet,RouterProvider} from 'react-router';
import {Home} from './pages/Home'
import {Login} from './pages/Login'
import {Signup} from './pages/Signup'
import ProductDetail from './pages/productDetail';
import  {Addproduct}  from './admin/addproduct'
import  {ProductList}  from './admin/productlist';
import  {Productedit}  from './admin/Productedit';
import { Navbar } from './component/Navbar';
import { Cart } from './pages/Cart';
import { AdminRoute } from './component/AdminRoute';
import {AdminDashboard} from './pages/AdminDashboard'

function Layout(){
  return(
  <>
  <Navbar/>
  <Outlet/>
  </>
  )

}
const router = createBrowserRouter([
  {
    element: <Layout/>,
    children:[
   {path:'/',element:<Home/>},
    {
        element: <AdminRoute />,
        children: [
          {
            path: "/admin",
            element: <AdminDashboard />
          }
        ]
      },
  {path:'/login',element:<Login/>},
  {path:'/signup',element: <Signup/>},
       { path: '/cart', element: <Cart /> },
   { path: '/product/:id', element: <ProductDetail /> },
  {path: '/api/product',          element: <ProductList /> },
  {path: '/api/product/add',      element: <Addproduct /> },
  {path: '/api/product/edit/:id', element: <Productedit/> },
    ]
  }




])

export default function App(){
  return <RouterProvider router={router}/>
}




