import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Header from "./component/Header";
import Body from "./component/Body";
import Modal from "./component/Modal";
import { createBrowserRouter, RouterProvider, Route, Routes } from "react-router-dom";
import About from "./component/About";
import Cart from "./component/Cart";
import { Outlet } from "react-router-dom";
import RestMenu from "./component/ResturantMenu";
// swiggy api data 

//  const restaurantList = [
//     {
//       "id": "101",
//       "name": "Spice Garden",
//       "cuisine": ["North Indian", "Chinese"],
//       "avgRating": 4.3,
//       "costForTwo": 400,
//       "deliveryTime": 30,
//       "cloudinaryImageId": "https://via.placeholder.com/300",
//       "areaName": "Koregaon Park",
//       "city": "Pune",
//       "isOpen": true
//     },
//     {
//       "id": "102",
//       "name": "Burger Hub",
//       "cuisine": ["Fast Food", "Burgers"],
//       "avgRating": 4.1,
//       "costForTwo": 250,
//       "deliveryTime": 25,
//       "cloudinaryImageId": "https://via.placeholder.com/300",
//       "areaName": "Viman Nagar",
//       "city": "Pune",
//       "isOpen": true
//     },
//     {
//       "id": "103",
//       "name": "Pizza Palace",
//       "cuisine": ["Italian", "Pizza"],
//       "avgRating": 4.5,
//       "costForTwo": 500,
//       "deliveryTime": 35,
//       "cloudinaryImageId": "https://via.placeholder.com/300",
//       "areaName": "Baner",
//       "city": "Pune",
//       "isOpen": true
//     },
//     {
//       "id": "104",
//       "name": "Desi Tadka",
//       "cuisine": ["North Indian"],
//       "avgRating": 4.2,
//       "costForTwo": 350,
//       "deliveryTime": 28,
//       "cloudinaryImageId": "https://via.placeholder.com/300",
//       "areaName": "Hinjewadi",
//       "city": "Pune",
//       "isOpen": true
//     },
//     {
//       "id": "105",
//       "name": "South Delight",
//       "cuisine": ["South Indian"],
//       "avgRating": 4.4,
//       "costForTwo": 300,
//       "deliveryTime": 22,
//       "cloudinaryImageId": "https://via.placeholder.com/300",
//       "areaName": "Kothrud",
//       "city": "Pune",
//       "isOpen": true
//     }
//   ]


const Applayout = () => {
  return (
    <div className="Container">
      <Header></Header>
      <Outlet />
      <Modal></Modal>
   
    </div>
  )

}

const Approuter = createBrowserRouter([
  {
    index: "/",
    element: <Applayout />,
    children: [
      {
        index: "/",
        element: <Body />,
      },
      {
        path: "About",
        element: <About />,
      },
      {
        path: "Cart",
        element: <Cart />,
      },
      {
        path: "Resmenu",
        element: <RestMenu/>,
      }
    ]
  }


])


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={Approuter} />);