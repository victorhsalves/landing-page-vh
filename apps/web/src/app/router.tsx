import { createBrowserRouter, RouterProvider } from "react-router";
import { LandingPage } from "../modules/landing/pages/landing-page";

const router = createBrowserRouter([{ path: "/", element: <LandingPage /> }]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
