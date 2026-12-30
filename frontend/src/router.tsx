import { createBrowserRouter, type RouteObject } from "react-router";
import SiteLayout from "./layouts/SiteLayout";
import ExplorePage from "./pages/ExplorePage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import RegisterPage from "./pages/RegisterPage";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <SiteLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "explore", element: <ExplorePage /> },
      {
        path: "play",
        // Load Phaser only when the play route is opened; it needs a real canvas at import time.
        lazy: async () => {
          const { default: PlayPage } = await import("./pages/PlayPage");
          return { Component: PlayPage };
        },
      },
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
