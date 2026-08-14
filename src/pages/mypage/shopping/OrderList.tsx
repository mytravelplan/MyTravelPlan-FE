import { Package } from "lucide-react";
import { Button } from "@/components/ui/button";

const ORDERS = [
  {
    id: "ORD-20250612-001",
    date: "2025.06.12",
    product: "제주 감귤 선물세트 5kg",
    amount: "39,900원",
    status: "배송중",
    statusColor: "bg-sky-50 text-sky-700",
  },
  {
    id: "ORD-20250601-014",
    date: "2025.06.01",
    product: "여행용 캐리어 24인치",
    amount: "128,000원",
    status: "배송완료",
    statusColor: "bg-emerald-50 text-emerald-700",
  },
  {
    id: "ORD-20250520-008",
    date: "2025.05.20",
    product: "방수 트레킹 백팩",
    amount: "89,500원",
    status: "주문취소",
    statusColor: "bg-slate-100 text-slate-600",
  },
];

export default function OrderList() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-center gap-2 text-sky-600">
          <Package className="h-5 w-5" />
          <span className="text-sm font-medium">나의 쇼핑</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">주문 내역</h1>
        <p className="text-sm text-slate-500">
          최근 주문한 상품의 배송 상태를 확인할 수 있습니다.
        </p>
      </header>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
          <p className="text-sm text-slate-500">
            총{" "}
            <span className="font-semibold text-slate-900">{ORDERS.length}</span>
            건
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {ORDERS.map((order) => (
            <article
              key={order.id}
              className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${order.statusColor}`}
                  >
                    {order.status}
                  </span>
                  <span className="text-xs text-slate-400">{order.date}</span>
                </div>
                <p className="font-medium text-slate-900">{order.product}</p>
                <p className="text-sm text-slate-500">
                  주문번호 {order.id} · {order.amount}
                </p>
              </div>
              <Button variant="outline" size="sm" className="shrink-0">
                상세보기
              </Button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
