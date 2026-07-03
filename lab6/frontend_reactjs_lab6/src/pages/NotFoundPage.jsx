import { ArrowLeft, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className=" bg-slate-50 flex justify-center px-6 py-5">
      <div className="max-w-xl text-center">
        <h1 className="text-8xl font-extrabold text-slate-900 tracking-tight">
          404
        </h1>

        <h2 className="mt-4 text-3xl font-bold text-slate-800">
          Không tìm thấy trang
        </h2>

        <p className="mt-4 text-slate-500 leading-relaxed">
          Trang chưa được xây dựng. Các bạn có thể tự xây thêm nếu có thời gian. Vui lòng quay lại trang trước hoặc trở về trang chủ.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-lg border cursor-pointer border-slate-300 px-5 py-3 font-medium text-slate-700 hover:bg-slate-100 transition"
          >
            <ArrowLeft size={18} />
            Quay lại
          </button>

          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 cursor-pointer rounded-lg bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-800 transition"
          >
            <Home size={18} />
            Trang chủ
          </button>
        </div>

      </div>
    </div>
  );
}