import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Tag, InputNumber, Spin, Alert, Breadcrumb, message, Divider } from 'antd';
import {
  ArrowLeftOutlined,
  ShoppingCartOutlined,
  CheckCircleOutlined,
  InboxOutlined,
  TagOutlined,
} from '@ant-design/icons';
import { productService } from '../services/productService';
import { useCart } from '../context/CartContext';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80';

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const res = await productService.getById(id);
        setProduct(res.data);
      } catch {
        setError('Không tìm thấy sản phẩm này.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    message.success({
      content: `Đã thêm ${qty} "${product.name}" vào giỏ hàng`,
      icon: <ShoppingCartOutlined />,
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center py-40">
        <Spin size="large" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-16">
        <Alert type="error" message={error || 'Sản phẩm không tồn tại'} showIcon />
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate('/')}
          className="mt-4"
        >
          Quay lại
        </Button>
      </div>
    );
  }

  const inStock = product.stock > 0;

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <Breadcrumb
        className="mb-6 text-sm"
        items={[
          { title: <span className="cursor-pointer text-slate-500 hover:text-slate-800" onClick={() => navigate('/')}>Sản phẩm</span> },
          { title: <span className="text-slate-800 font-medium">{product.name}</span> },
        ]}
      />

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {/* Image */}
          <div className="bg-slate-50 flex items-center justify-center p-8 min-h-96">
            <img
              src={product.image || PLACEHOLDER}
              alt={product.name}
              className="max-h-80 w-full object-contain rounded-xl"
              onError={(e) => { e.target.src = PLACEHOLDER; }}
            />
          </div>

          {/* Info */}
          <div className="p-8 flex flex-col justify-between">
            <div>
              {product.category && (
                <Tag
                  icon={<TagOutlined />}
                  color="default"
                  className="mb-3 !text-slate-500 !border-slate-200 !bg-slate-50"
                >
                  {product.category}
                </Tag>
              )}

              <h1 className="text-2xl font-bold text-slate-800 leading-tight mb-3">
                {product.name}
              </h1>

              <div className="text-3xl font-extrabold text-slate-800 mb-4 tracking-tight">
                {formatPrice(product.price)}
              </div>

              <Divider className="my-4" />

              <p className="text-slate-500 leading-relaxed text-sm mb-6">
                {product.description || 'Chưa có mô tả cho sản phẩm này.'}
              </p>

              {/* Stock info */}
              <div className="flex items-center gap-2 mb-6">
                {inStock ? (
                  <>
                    <CheckCircleOutlined className="text-emerald-500" />
                    <span className="text-emerald-600 text-sm font-medium">Còn hàng</span>
                    <span className="text-slate-400 text-sm">(SL: {product.stock})</span>
                  </>
                ) : (
                  <>
                    <InboxOutlined className="text-slate-400" />
                    <span className="text-slate-400 text-sm">Hết hàng</span>
                  </>
                )}
              </div>
            </div>

            {/* Actions */}
            <div>
              {inStock && (
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-sm text-slate-500">Số lượng:</span>
                  <InputNumber
                    min={1}
                    max={product.stock}
                    value={qty}
                    onChange={(v) => setQty(v || 1)}
                    size="large"
                    className="w-24"
                  />
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  icon={<ArrowLeftOutlined />}
                  onClick={() => navigate('/')}
                  size="large"
                  className="flex-1 !border-slate-200 !text-slate-600 hover:!border-slate-800 hover:!text-slate-800"
                >
                  Quay lại
                </Button>
                <Button
                  icon={<ShoppingCartOutlined />}
                  onClick={handleAddToCart}
                  disabled={!inStock}
                  size="large"
                  type="primary"
                  className="flex-1 !bg-slate-800 !border-slate-800 hover:!bg-slate-700 disabled:!opacity-50 font-semibold"
                >
                  {inStock ? 'Thêm vào giỏ hàng' : 'Hết hàng'}
                </Button>
              </div>

              <Button
                onClick={() => navigate('/cart')}
                size="large"
                className="w-full mt-3 !border-slate-100 !text-slate-500 !bg-slate-50 hover:!bg-slate-100 text-sm"
              >
                Xem giỏ hàng →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
