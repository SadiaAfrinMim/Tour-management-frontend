import App from "@/App";
import LoginPage from "@/components/modules/Authentication/LoginFrom";


import About from "@/pages/About";
import Register from "@/pages/Register";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    Component: App,
    path: "/",
    children: [
      {
        Component: About,
        path: "about",
      },
    ],
  },
  {
    Component: LoginPage,
    path:"/login"
  },
  {
    Component:Register,
    path:"/registration"
  }
]);
