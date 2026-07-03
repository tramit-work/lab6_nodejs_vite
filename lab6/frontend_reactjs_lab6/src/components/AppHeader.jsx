import { Badge, Button } from "antd";
import { ShoppingCartOutlined, ShopOutlined } from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function AppHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCart();
  const navItems = [
    { label: "Trang chủ", path: "/" },
    { label: "Sản phẩm", path: "/products" },
    { label: "Danh mục", path: "/categories" },
    { label: "Khuyến mãi", path: "/promotions" },
    { label: "Tin tức", path: "/news" },
    { label: "Giới thiệu", path: "/about" },
    { label: "Liên hệ", path: "/contact" },
  ];
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 rounded-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
            <ShopOutlined className="text-white text-sm" />
          </div>
          <span className="text-xl font-semibold tracking-tight text-slate-800">
            VLUStore
          </span>
        </div>

        {/* Nav */}
        <nav className="hidden md:flex items-center border-none backdrop-blur-md border 0 px-6 py-3 gap-8">
          {navItems.map((item) => {
            const isActive =
              item.path === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.path);

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`relative text-[15px] cursor-pointer font-medium transition-all duration-300 border-none bg-transparent ${
                  isActive
                    ? "text-slate-900"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {item.label}

                <div
                  className={`absolute -bottom-2 left-1/2 h-0.5 rounded-full bg-slate-900 transition-all duration-300 ${
                    isActive ? "w-10 -translate-x-1/2" : "w-0"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Cart button */}
        <Badge count={totalItems} size="small" color="#1e293b">
          <Button
            icon={<ShoppingCartOutlined />}
            onClick={() => navigate("/cart")}
            className="flex items-center gap-2 border-slate-800 text-slate-800 hover:!bg-slate-800 hover:!text-white transition-all"
            size="middle"
          >
            <span className="hidden sm:inline font-medium">Giỏ hàng</span>
          </Button>
        </Badge>
      </div>
    </header>
  );
}
