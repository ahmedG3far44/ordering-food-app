import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import { createBrowserRouter } from "react-router";

import App from "./App.tsx";
import LoginPage from "./pages/login.tsx";
import NotFoundPage from "./pages/error.tsx";
import RegisterPage from "./pages/register.tsx";
import AuthProvider from "./context/AuthProvider.tsx";
// import RestaurantProvider from "./context/RestaurantProvider.tsx";

import "./index.css";
import FoodPage from "./pages/food.tsx";
import CategoryPage from "./pages/categories.tsx";
import ItemsByCategory from "./pages/items-by-category.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/food",
    element: <FoodPage />,
  },
  {
    path: "/categories",
    element: <CategoryPage />,
  },
  {
    path: "/categories/:id",
    element: <ItemsByCategory />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      {/* <RestaurantProvider> */}
        <RouterProvider router={router} />
      {/* </RestaurantProvider> */}
    </AuthProvider>
  </StrictMode>
);
