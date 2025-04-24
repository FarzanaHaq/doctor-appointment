import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./layouts/MainLayout.jsx";
import Home from "./layouts/Home/Home.jsx";
import Bookings from "./Components/Bookings/Bookings.jsx";
import Blogs from "./Components/Blogs/Blogs.jsx";
import Contact from "./Components/Contact/Contact.jsx";
import Details from "./Components/Details/Details.jsx";
import ErrorPage from "./layouts/ErrorPage/ErrorPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
        loader: () => fetch("../doctor.json"),
      },
      {
        path: "/bookings",
        element: <Bookings></Bookings>,
      },
      {
        path: "/blogs",
        element: <Blogs></Blogs>,
      },
      {
        path: "/details/:id",
        element: <Details></Details>,
        loader: () => fetch("../doctor.json"),
      },

    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
