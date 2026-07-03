import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import viVN from 'antd/locale/vi_VN';
import { CartProvider } from './context/CartContext';
import AppHeader from './components/AppHeader';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import NotFound from './pages/NotFoundPage';

const antdTheme = {
  token: {
    colorPrimary: '#1e293b',
    borderRadius: 10,
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  },
};

export default function App() {
  return (
    <ConfigProvider theme={antdTheme} locale={viVN}>
      <CartProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-slate-50">
            <AppHeader />
            <Routes>
              <Route path="/" element={<ProductListPage />} />
              <Route path="/products/:id" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </BrowserRouter>
      </CartProvider>
    </ConfigProvider>
  );
}
