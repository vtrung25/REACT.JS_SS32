import { createBrowserRouter } from "react-router";
import App from "../App";
import Register from "../view/Register";
import Login from "../view/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "*",
    element: <div>404 Not Found</div>,
  },
]);

export default router;