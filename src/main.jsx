
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import App from "./App.jsx";
import Home from "./Pages/Home.jsx";
import { SettingsContextProvider } from "./Context/SettingsContext.jsx";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

import { Provider } from "react-redux";
import store from "./redux/store.js";
import Signup from "./Pages/Signup.jsx";
import Courses from "./Pages/Courses.jsx";
import Login from "./Pages/Login.jsx";
import Shop from "./Pages/Shop.jsx";
import { CartProvider } from "./Context/CartContext.jsx";
import CartPage from "./Pages/CartPage.jsx";

// ROUTER
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<App />}>
      <Route index path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/courses" element={<Courses />} />
        <Route path="/cart" element={<CartPage />} />
    </Route>
  )
);

// RENDER APP
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CartProvider>
    <SettingsContextProvider>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
    </SettingsContextProvider>
    </CartProvider>
  </StrictMode>
);
