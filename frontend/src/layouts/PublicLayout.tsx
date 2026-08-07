import { Outlet } from "react-router-dom";

import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import { useCart } from "@/context/CartContext";

const PublicLayout = () => {
  const { totalItems } = useCart();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar totalItems={totalItems} />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default PublicLayout;