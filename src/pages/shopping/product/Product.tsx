import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, Loader2, Package } from "lucide-react";
import axios from "axios";
import { productApi } from "@/api/product/productApi";
import type { ProductDto } from "@/types/product";
import { Button } from "@/components/ui/button";

const formatPrice = (price: number) => {
  return `${price.toLocaleString("ko-KR")}원`;
};

export default function Product() {
  const { productId } = useParams<{ productId: string }>();
  const [product, setProduct] = useState<ProductDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchProduct = async () => {
    if (!productId) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await productApi.getProduct(productId);
      setProduct(response);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(
          error.response?.data?.message ?? "네트워크 오류가 발생했습니다.",
        );
      } else {
        setErrorMessage("상품을 불러오지 못했습니다.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-20 shadow-sm">
        <Loader2 className="h-8 w-8 animate-spin text-sky-600" />
        <p className="text-sm text-slate-500">상품 정보를 불러오는 중...</p>
      </div>
    );
  }

  if (errorMessage || !product) {
    return (
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="gap-1.5 text-slate-600 hover:text-sky-600"
        >
          <Link to="/shopping">
            <ArrowLeft className="h-4 w-4" />
            목록으로
          </Link>
        </Button>
        <div className="flex flex-col items-center justify-center gap-2 py-12 text-center">
          <p className="text-sm font-medium text-red-600">
            {errorMessage ?? "상품을 찾을 수 없습니다."}
          </p>
          <Button variant="outline" size="sm" onClick={() => fetchProduct()}>
            다시 시도
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="space-y-4">
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="gap-1.5 text-slate-600 hover:text-sky-600"
        >
          <Link to="/shopping">
            <ArrowLeft className="h-4 w-4" />
            목록으로
          </Link>
        </Button>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sky-600">
            <Package className="h-5 w-5" />
            <span className="text-sm font-medium">쇼핑</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">{product.name}</h2>
        </div>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <dl className="space-y-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-sm text-slate-500">상품명</dt>
            <dd className="text-lg font-semibold text-slate-900">
              {product.name}
            </dd>
          </div>
          <div className="flex flex-col gap-1 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-sm text-slate-500">가격</dt>
            <dd className="text-xl font-bold text-sky-600">
              {formatPrice(product.price)}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
