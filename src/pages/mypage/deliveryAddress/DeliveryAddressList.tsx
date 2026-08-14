import { Link } from "react-router";
import { MapPin, Plus, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

const ADDRESSES = [
  {
    id: "1",
    label: "집",
    name: "춘식이",
    phone: "010-1234-5678",
    address: "서울특별시 강남구 테헤란로 123, 101동 1001호",
    isDefault: true,
  },
  {
    id: "2",
    label: "회사",
    name: "춘식이",
    phone: "010-1234-5678",
    address: "서울특별시 종로구 세종대로 209, 15층",
    isDefault: false,
  },
];

export default function DeliveryAddressList() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sky-600">
            <Truck className="h-5 w-5" />
            <span className="text-sm font-medium">배송</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">배송지 관리</h1>
          <p className="text-sm text-slate-500">
            자주 사용하는 배송지를 등록하고 관리할 수 있습니다.
          </p>
        </div>
        <Button
          asChild
          className="h-11 shrink-0 gap-2 bg-sky-600 hover:bg-sky-700"
        >
          <Link to="/my-page/delivery-address/new">
            <Plus className="h-4 w-4" />
            배송지 추가
          </Link>
        </Button>
      </header>

      <section className="space-y-4">
        {ADDRESSES.map((addr) => (
          <article
            key={addr.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50">
                  <MapPin className="h-5 w-5 text-sky-600" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-900">
                      {addr.label}
                    </span>
                    {addr.isDefault && (
                      <span className="inline-flex rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-700">
                        기본 배송지
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-slate-700">
                    {addr.name} · {addr.phone}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">{addr.address}</p>
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
              {!addr.isDefault && (
                <Button variant="outline" size="sm">
                  기본 배송지로 설정
                </Button>
              )}
              <Button variant="outline" size="sm" asChild>
                <Link to={`/my-page/delivery-address/${addr.id}/edit`}>
                  수정
                </Link>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-red-600 hover:text-red-700"
              >
                삭제
              </Button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
