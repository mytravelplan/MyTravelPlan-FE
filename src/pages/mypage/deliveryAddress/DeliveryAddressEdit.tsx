import { Link, useParams } from "react-router";
import { ArrowLeft, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

const inputClassName =
  "h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100";

export default function DeliveryAddressEdit() {
  const { deliveryAddressId } = useParams<{ deliveryAddressId: string }>();

  return (
    <div className="space-y-6">
      <header className="space-y-4">
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="gap-1.5 text-slate-600 hover:text-sky-600"
        >
          <Link to="/my-page/delivery-address">
            <ArrowLeft className="h-4 w-4" />
            목록으로
          </Link>
        </Button>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sky-600">
            <Truck className="h-5 w-5" />
            <span className="text-sm font-medium">배송</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">배송지 수정</h1>
          <p className="text-sm text-slate-500">
            배송지 정보를 수정할 수 있습니다.
          </p>
        </div>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <form className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="label" className="text-sm font-medium text-slate-700">
                배송지명
              </label>
              <input
                id="label"
                type="text"
                defaultValue="집"
                className={inputClassName}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-slate-700">
                받는 분
              </label>
              <input
                id="name"
                type="text"
                defaultValue="춘식이"
                className={inputClassName}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label htmlFor="phone" className="text-sm font-medium text-slate-700">
                휴대폰 번호
              </label>
              <input
                id="phone"
                type="tel"
                defaultValue="010-1234-5678"
                className={inputClassName}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label
                htmlFor="address"
                className="text-sm font-medium text-slate-700"
              >
                주소
              </label>
              <div className="flex gap-2">
                <input
                  id="address"
                  type="text"
                  defaultValue="서울특별시 강남구 테헤란로 123"
                  className={inputClassName}
                  readOnly
                />
                <Button type="button" variant="outline" className="shrink-0">
                  주소 검색
                </Button>
              </div>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label
                htmlFor="detail"
                className="text-sm font-medium text-slate-700"
              >
                상세 주소
              </label>
              <input
                id="detail"
                type="text"
                defaultValue="101동 1001호"
                className={inputClassName}
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
            />
            기본 배송지로 설정
          </label>

          <input type="hidden" value={deliveryAddressId} />

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-6">
            <Button variant="outline" type="button" asChild>
              <Link to="/my-page/delivery-address">취소</Link>
            </Button>
            <Button type="button" className="bg-sky-600 hover:bg-sky-700">
              저장하기
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
