import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./layout";
import { AboutUs } from "../pages/about-us/about-us.page";
import { Contacts } from "../pages/contacts/contacts.page";
import { Collections } from "../pages/сollections/сollections.page";
import { Home } from "../pages/home/home.page";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about-us",
        element: <AboutUs />,
      },
      {
        path: "contacts",
        element: <Contacts />,
      },
      {
        path: "collections",
        element: <Collections />,
      },
    ],
  },
]);
