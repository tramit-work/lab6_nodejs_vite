import { Button, Tag, message } from 'antd';
import { ShoppingCartOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80';

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
}

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    message.success({
      content: `Đã thêm "${product.name}" vào giỏ hàng`,
      icon: <ShoppingCartOutlined />,
    });
  };

  return (
    <div className="product-card bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer group">
      {/* Image */}
      <div
        className="relative overflow-hidden h-52 bg-slate-50"
        onClick={() => navigate(`/products/${product._id}`)}
      >
        <img
          src={product.image || PLACEHOLDER}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => { e.target.src = PLACEHOLDER; }}
        />
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
              Hết hàng
            </span>
          </div>
        )}
        {product.category && (
          <div className="absolute top-3 left-3">
            <Tag color="default" className="!bg-white/90 !text-slate-600 !border-0 !text-xs font-medium backdrop-blur-sm">
              {product.category}
            </Tag>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3
          className="text-sm font-semibold text-slate-800 leading-snug mb-1 line-clamp-2 hover:text-slate-600 transition-colors cursor-pointer"
          onClick={() => navigate(`/products/${product._id}`)}
        >
          {product.name}
        </h3>

        <p className="text-xs text-slate-400 mb-3 line-clamp-1">
          {product.description || 'Không có mô tả'}
        </p>

        <div className="flex items-center justify-between mb-4">
          <span className="text-base font-bold text-slate-800">
            {formatPrice(product.price)}
          </span>
          <span className="text-xs text-slate-400">
            Còn {product.stock ?? 0}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            icon={<EyeOutlined />}
            onClick={() => navigate(`/products/${product._id}`)}
            className="flex-1 !border-slate-200 !text-slate-600 hover:!border-slate-800 hover:!text-slate-800 text-xs"
            size="medium"
          >
            Chi tiết
          </Button>
          <Button
            icon={<ShoppingCartOutlined />}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="flex-1 !bg-slate-800 !text-white !border-slate-800 hover:!bg-slate-700 disabled:!opacity-50 text-xs"
            size="medium"
            type="primary"
          >
            Thêm vào giỏ
          </Button>
        </div>
      </div>
    </div>
  );
}
