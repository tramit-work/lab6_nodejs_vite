import { useEffect, useState, useCallback } from 'react';
import { Input, Select, Pagination, Empty, Spin, Alert } from 'antd';
import { SearchOutlined, AppstoreOutlined } from '@ant-design/icons';
import ProductCard from '../components/ProductCard';
import { productService } from '../services/productService';

const { Option } = Select;

const CATEGORIES = ['Tất cả', 'Điện thoại', 'Laptop', 'Máy tính bảng', 'Phụ kiện', 'Khác'];

export default function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 8;

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page, limit };
      if (search) params.search = search;
      if (category !== 'Tất cả') params.category = category;
      const res = await productService.getAll(params);
      setProducts(res.data || []);
      setTotal(res.total || 0);
    } catch (err) {
      setError('Không thể tải danh sách sản phẩm. Kiểm tra kết nối API.');
    } finally {
      setLoading(false);
    }
  }, [search, category, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
  };

  const handleCategory = (val) => {
    setCategory(val);
    setPage(1);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      {/* Page header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <AppstoreOutlined className="text-slate-400" />
          <span className="text-xs text-slate-400 uppercase tracking-widest font-medium">Cửa hàng</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Danh sách sản phẩm</h1>
        {!loading && total > 0 && (
          <p className="text-slate-400 mt-1 text-sm">{total} sản phẩm</p>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <Input
          placeholder="Tìm kiếm sản phẩm..."
          prefix={<SearchOutlined className="text-slate-400" />}
          allowClear
          onChange={(e) => handleSearch(e.target.value)}
          className="sm:max-w-xs"
          size="large"
        />
        <Select
          value={category}
          onChange={handleCategory}
          size="large"
          className="sm:w-48"
        >
          {CATEGORIES.map(c => (
            <Option key={c} value={c}>{c}</Option>
          ))}
        </Select>
      </div>

      {/* Error */}
      {error && (
        <Alert
          type="warning"
          message={error}
          description="Mở source backend và chạy lại để có thể tải danh sách sản phẩm."
          showIcon
          className="mb-6 rounded-xl"
        />
      )}

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-32">
          <Spin size="large" />
        </div>
      ) : products.length === 0 ? (
        <Empty
          description="Không tìm thấy sản phẩm nào"
          className="py-24"
        />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map(p => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>

          {total > limit && (
            <div className="flex justify-center mt-10">
              <Pagination
                current={page}
                total={total}
                pageSize={limit}
                onChange={setPage}
                showSizeChanger={false}
              />
            </div>
          )}
        </>
      )}
    </main>
  );
}
