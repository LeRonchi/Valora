import { createBrowserRouter } from "react-router-dom";

import { SiteLayout } from "./components/layout/site-layout";
import Contato from "./pages/contato";
import Home from "./pages/home";
import NotFound from "./pages/not-found";
import Privacidade from "./pages/politica-de-privacidade";
import Servicos from "./pages/servicos";
import Sobre from "./pages/sobre";

export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/servicos", element: <Servicos /> },
      { path: "/sobre", element: <Sobre /> },
      { path: "/contato", element: <Contato /> },
      { path: "/politica-de-privacidade", element: <Privacidade /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);