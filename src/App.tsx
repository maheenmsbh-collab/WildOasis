import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Bookings from "./pages/Bookings";
import Settings from "./pages/Settings";
import Users from "./pages/Users";
import AppLayout from "./layout/AppLayout";
import Home from "./pages/Home";
import Cabins from "./pages/Cabins";
import { Uploader } from "./data/uploader";
import RoutesSetting from "./features/users/RoutesSetting";
import UserLogin from "./pages/UserLogin";
import AccountPage from "./pages/AccountPage";
import Dashboard from "./pages/dashboard";


const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <RoutesSetting>
        <AppLayout />
      </RoutesSetting>
    ),
    children: [
      { index: true, element: <Home /> },
      { path: "dashboard", element: <Dashboard /> },
      { path: "bookings", element: <Bookings /> },
      { path: "users", element: <Users /> },
      { path: "settings", element: <Settings /> },
      { path: "cabins", element: <Cabins /> },
      { path: "uploader", element: <Uploader /> },
      { path: "account", element: <AccountPage /> },
    ],
  },
  {
    path: "/login",
    element: <UserLogin />,
  },
]);

export default function App() {
  return (
   
      <RouterProvider router={router} />
   
  );
}
