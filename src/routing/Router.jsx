import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Work from "../pages/Work";
import ProjectDetails from "../pages/ProjectDetails";
import Contact from '../pages/Contact'
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  { path: "/work", element: <Work /> },
  { path: "/work/:project", element: <ProjectDetails /> },
  {path:'/contact',element:<Contact/>}
]);

export default router;
