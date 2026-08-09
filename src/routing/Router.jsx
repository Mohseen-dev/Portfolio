import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Work from "../pages/Work";
import ProjectDetails from "../pages/ProjectDetails";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  { path: "/work", element: <Work /> },
  // {path:"/DropPin",element:<ProjectDetails/>},
  { path: "/work/:project", element: <ProjectDetails /> },
]);

export default router;
