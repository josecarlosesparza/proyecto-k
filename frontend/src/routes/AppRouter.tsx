import { BrowserRouter, Route, Routes } from "react-router-dom";

import AdminRoute from "./AdminRoute";

import AdminLayout from "@/layouts/AdminLayout";
import AuthLayout from "@/layouts/AuthLayout";
import PublicLayout from "@/layouts/PublicLayout";

import AdminBrands from "@/pages/admin/AdminBrands";
import AdminCategories from "@/pages/admin/AdminCategories";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminInventory from "@/pages/admin/AdminInventory";
import AdminOrders from "@/pages/admin/AdminOrders";
import AdminProducts from "@/pages/admin/AdminProducts";
import AdminCreateProduct from "@/pages/admin/AdminCreateProduct";
import AdminEditProduct from "@/pages/admin/AdminEditProduct";
import AdminOrderDetail from "@/pages/admin/AdminOrderDetail";
import ProtectedRoute from "./ProtectedRoute";
import Brands from "@/pages/Brands";
import Categories from "@/pages/Categories";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Products from "@/pages/Products";
import Register from "@/pages/Register";
import ProductDetail from "@/pages/ProductDetail";
import Cart from "@/pages/Cart";
import Checkout from "@/pages/Checkout";
import OrderConfirmation from "@/pages/OrderConfirmation";
import MyOrders from "@/pages/MyOrders";
import OrderDetail from "@/pages/OrderDetail";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />

          <Route
            path="/productos/:slug"
            element={<ProductDetail />}
          />

          <Route
            path="/productos"
            element={<Products />}
          />

          <Route
            path="/categorias"
            element={<Categories />}
          />

          <Route
            path="/marcas"
            element={<Brands />}
          />

          <Route path="/carrito" element={<Cart />} />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/pedido-confirmado/:id"
            element={<OrderConfirmation />}
          />
          <Route
            path="/mis-pedidos"
            element={<MyOrders />}
          />

          <Route
            path="/mis-pedidos/:id"
            element={<OrderDetail />}
          />
        </Route>

        {/* Rutas de autenticación */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Rutas administrativas */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<AdminDashboard />} />

          <Route path="productos" element={<AdminProducts />} />
          <Route
            path="productos/:id/editar"
            element={<AdminEditProduct />}
          />

          <Route
            path="pedidos/:id"
            element={<AdminOrderDetail />}
          />

          <Route
            path="productos/nuevo"
            element={<AdminCreateProduct />}
          />

          <Route path="inventario" element={<AdminInventory />} />

          <Route path="categorias" element={<AdminCategories />} />

          <Route path="marcas" element={<AdminBrands />} />

          <Route path="pedidos" element={<AdminOrders />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;