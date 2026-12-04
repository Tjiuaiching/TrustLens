import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { Home } from "./pages/Home";
import { Analyzer } from "./pages/Analyzer";
import { Methodology } from "./pages/Methodology";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";
import "./styles/app.css";
import { LanguageProvider } from "./i18n/LanguageProvider";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/scam", element: <Analyzer key="scam" mode="scam" /> },
      { path: "/privacy", element: <Analyzer key="privacy" mode="privacy" /> },
      { path: "/methodology", element: <Methodology /> },
      { path: "/about", element: <About /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  </React.StrictMode>,
);
