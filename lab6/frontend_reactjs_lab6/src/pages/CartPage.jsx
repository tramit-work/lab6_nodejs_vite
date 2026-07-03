import { Button, InputNumber, Empty, Divider, Popconfirm, message } from 'antd';
import {
  DeleteOutlined,
  ArrowLeftOutlined,
  ShoppingOutlined,
  ClearOutlined,
  CheckOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80';

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
}

export default function CartPage() {
  const navigate = useNavigate();
  const { items, removeFromCart, updateQty, clearCart, totalItems, totalPrice } = useCart();

  const handleCheckout = () => {
    message.success('Đặt hàng thành công! Cảm ơn bạn đã mua hàng.');
    clearCart();
  };

  if (items.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-6 py-20 text-center">
        <Empty
          image={<ShoppingOutlined className="text-7xl text-slate-200" />}
          imageStyle={{ height: 80 }}
          description={
            <div>
              <p className="text-slate-800 font-semibold text-lg mb-1">Giỏ hàng trống</p>
              <p className="text-slate-400 text-sm">Thêm sản phẩm để bắt đầu mua sắm</p>
            </div>
          }
        >
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/')}
            type="primary"
            size="large"
            className="!bg-slate-800 !border-slate-800 hover:!bg-slate-700 font-semibold mt-4"
          >
            Tiếp tục mua sắm
          </Button>
        </Empty>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Giỏ hàng</h1>
          <p className="text-slate-400 mt-1 text-sm">{totalItems} sản phẩm</p>
        </div>
        <Popconfirm
          title="Xóa toàn bộ giỏ hàng?"
          description="Hành động này không thể hoàn tác."
          onConfirm={clearCart}
          okText="Xóa"
          cancelText="Hủy"
          okButtonProps={{ danger: true }}
        >
          <Button
            icon={<ClearOutlined />}
            danger
            className="!border-red-200 !text-red-400 hover:!border-red-400 hover:!text-red-600"
          >
            Xóa tất cả
          </Button>
        </Popconfirm>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          {items.map(item => (
            <div
              key={item._id}
              className="bg-white rounded-2xl shadow-sm p-4 flex gap-4 items-start"
            >
              {/* Image */}
              <div
                className="w-20 h-20 rounded-xl overflow-hidden bg-slate-50 flex-shrink-0 cursor-pointer"
                onClick={() => navigate(`/products/${item._id}`)}
              >
                <img
                  src={item.image || PLACEHOLDER}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
                  onError={(e) => { e.target.src = PLACEHOLDER; }}
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3
                  className="text-sm font-semibold text-slate-800 leading-tight mb-1 cursor-pointer hover:text-slate-600 transition-colors truncate"
                  onClick={() => navigate(`/products/${item._id}`)}
                >
                  {item.name}
                </h3>
                {item.category && (
                  <span className="text-xs text-slate-400">{item.category}</span>
                )}
                <div className="mt-2 text-base font-bold text-slate-800">
                  {formatPrice(item.price)}
                </div>
              </div>

              {/* Controls */}
              <div className="flex flex-col items-end gap-3 flex-shrink-0">
                <Button
                  icon={<DeleteOutlined />}
                  size="small"
                  type="text"
                  danger
                  onClick={() => removeFromCart(item._id)}
                  className="!text-slate-300 hover:!text-red-500"
                />
                <InputNumber
                  min={1}
                  max={item.stock || 99}
                  value={item.qty}
                  onChange={(v) => v && updateQty(item._id, v)}
                  size="small"
                  className="w-16"
                />
                <span className="text-xs text-slate-400 font-medium">
                  = {formatPrice(item.price * item.qty)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
            <h2 className="text-base font-bold text-slate-800 mb-4">Tóm tắt đơn hàng</h2>

            <div className="space-y-2 mb-4">
              {items.map(item => (
                <div key={item._id} className="flex justify-between text-sm">
                  <span className="text-slate-500 truncate flex-1 pr-2">
                    {item.name}
                    <span className="text-slate-300 ml-1">×{item.qty}</span>
                  </span>
                  <span className="text-slate-700 font-medium whitespace-nowrap">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <Divider className="my-4" />

            <div className="flex justify-between items-center mb-1">
              <span className="text-slate-500 text-sm">Tạm tính</span>
              <span className="text-slate-700 font-medium">{formatPrice(totalPrice)}</span>
            </div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-500 text-sm">Phí vận chuyển</span>
              <span className="text-emerald-500 text-sm font-medium">Miễn phí</span>
            </div>

            <Divider className="my-4" />

            <div className="flex justify-between items-center mb-6">
              <span className="font-bold text-slate-800">Tổng cộng</span>
              <span className="text-xl font-extrabold text-slate-800">{formatPrice(totalPrice)}</span>
            </div>

            <Button
              icon={<CheckOutlined />}
              onClick={handleCheckout}
              type="primary"
              size="large"
              block
              className="!bg-slate-800 !border-slate-800 hover:!bg-slate-700 font-semibold !h-12"
            >
              Đặt hàng
            </Button>

            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate('/')}
              size="large"
              block
              className="mt-3 !border-slate-100 !text-slate-500 !bg-slate-50 hover:!bg-slate-100"
            >
              Tiếp tục mua sắm
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
