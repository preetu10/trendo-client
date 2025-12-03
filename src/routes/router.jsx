import React from 'react'
import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home/Home';
import AllProducts from '../pages/Products/AllProducts';
import ViewProduct from '../pages/Products/ViewProduct';
import Root from '../Root';
import Cart from '../pages/Cart/Cart';

const router = createBrowserRouter([
  {
    path: "/",
    element:<Root></Root>,
    children: [
        {
            path:"/",
            element:<Home></Home>
        },
        {
            path:"/all-products",
            element:<AllProducts></AllProducts>
        },
        {
            path:"/view-product/:id",
            element:<ViewProduct></ViewProduct>
        },
        {
          path:"/cart",
          element:<Cart></Cart>
        }
    ],
  },
]);
export default router