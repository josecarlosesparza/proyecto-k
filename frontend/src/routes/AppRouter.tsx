import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";

import AdminRoute from "./AdminRoute";
import ProtectedRoute from "./ProtectedRoute";

import AdminLayout from "@/layouts/AdminLayout";
import AuthLayout from "@/layouts/AuthLayout";
import PublicLayout from "@/layouts/PublicLayout";

import AdminBrands from "@/pages/admin/AdminBrands";
import AdminCategories from "@/pages/admin/AdminCategories";
import AdminCreateProduct from "@/pages/admin/AdminCreateProduct";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminEditProduct from "@/pages/admin/AdminEditProduct";
import AdminInventory from "@/pages/admin/AdminInventory";
import AdminOrderDetail from "@/pages/admin/AdminOrderDetail";
import AdminOrders from "@/pages/admin/AdminOrders";
import AdminProducts from "@/pages/admin/AdminProducts";

import Brands from "@/pages/Brands";
import Cart from "@/pages/Cart";
import Categories from "@/pages/Categories";
import Checkout from "@/pages/Checkout";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import MyOrders from "@/pages/MyOrders";
import OrderConfirmation from "@/pages/OrderConfirmation";
import OrderDetail from "@/pages/OrderDetail";
import ProductDetail from "@/pages/ProductDetail";
import Products from "@/pages/Products";
import Register from "@/pages/Register";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Terms from "@/pages/Terms";
import Privacy from "@/pages/Privacy";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* RUTAS PÚBLICAS */}
        <Route element={<PublicLayout />}>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/productos"
            element={<Products />}
          />

          <Route
            path="/productos/:slug"
            element={<ProductDetail />}
          />

          <Route
            path="/categorias"
            element={<Categories />}
          />

          <Route
            path="/marcas"
            element={<Brands />}
          />

          <Route
            path="/carrito"
            element={<Cart />}
          />

          {/* RUTAS DE CLIENTE AUTENTICADO */}
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mis-pedidos"
            element={
              <ProtectedRoute>
                <MyOrders />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mis-pedidos/:id"
            element={
              <ProtectedRoute>
                <OrderDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/pedido-confirmado/:id"
            element={
              <ProtectedRoute>
                <OrderConfirmation />
              </ProtectedRoute>
            }
          />
          <Route
            path="/nosotros"
            element={<About />}
          />
          <Route
            path="/contacto"
            element={<Contact />}
          />
          <Route
            path="/terminos"
            element={<Terms />}
          />
          <Route
            path="/privacidad"
            element={<Privacy />}
          />
        </Route>

        {/* RUTAS DE AUTENTICACIÓN */}
        <Route element={<AuthLayout />}>
          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />
          
          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/restablecer-contrasena"
            element={<ResetPassword />}
          />
        </Route>

        {/* RUTAS ADMINISTRATIVAS */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route
            index
            element={<AdminDashboard />}
          />

          <Route
            path="productos"
            element={<AdminProducts />}
          />

          <Route
            path="productos/nuevo"
            element={<AdminCreateProduct />}
          />

          <Route
            path="productos/:id/editar"
            element={<AdminEditProduct />}
          />

          <Route
            path="inventario"
            element={<AdminInventory />}
          />

          <Route
            path="categorias"
            element={<AdminCategories />}
          />

          <Route
            path="marcas"
            element={<AdminBrands />}
          />

          <Route
            path="pedidos"
            element={<AdminOrders />}
          />

          <Route
            path="pedidos/:id"
            element={<AdminOrderDetail />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;