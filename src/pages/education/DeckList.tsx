import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Loader2,
  PenLine,
} from "lucide-react";
import axios from "axios";
import { deckApi } from "@/api/deck/deckApi";
import type { DeckListDto } from "@/types/deck";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function DeckList() {
  const [deckList, setDeckList] = useState<DeckListDto[]>([]);
  const [isDeckListLoading, setIsDeckListLoading] = useState(true);
  const [deckListErrorMessage, setDeckListErrorMessage] = useState<
    string | null
  >(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const pageSize = 10;

  const pageNumbers = useMemo(() => {
    const windowsSize = 5;

    const start = Math.max(
      1,
      Math.min(
        currentPage - Math.floor(windowsSize / 2),
        totalPages - windowsSize + 1,
      ),
    );

    const end = Math.min(totalPages, start + windowsSize - 1);

    return Array.from({ length: end - start + 1 }, (_, index) => start + index);
  }, [currentPage, totalPages]);

  const handlePageChange = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const fetchDeckList = async () => {
    setIsDeckListLoading(true);
    try {
      const response = await deckApi.getDeckList({
        page: currentPage - 1,
        size: pageSize,
      });

      setDeckList(response.content);
      setTotalCount(response.totalCount);
      setTotalPages(response.totalPages);
      setDeckListErrorMessage(null);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setDeckListErrorMessage(
          error.response?.data?.message ?? "네트워크 오류가 발생했습니다.",
        );
      }
    } finally {
      setIsDeckListLoading(false);
    }
  };

  useEffect(() => {
    fetchDeckList();
  }, [currentPage]);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sky-600">
            <Layers className="h-5 w-5" />
            <span className="text-sm font-medium">학습</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">덱 목록</h2>
          <p className="text-sm text-slate-500">
            학습용 덱을 만들고 카드로 내용을 정리해 보세요.
          </p>
        </div>
        <Button className="h-11 shrink-0 gap-2 bg-sky-600 hover:bg-sky-700">
          <PenLine className="h-4 w-4" />
          덱 만들기
        </Button>
      </header>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <p className="text-sm text-slate-500">
            총{" "}
            <span className="font-semibold text-slate-900">{totalCount}</span>건
          </p>
        </div>

        {deckListErrorMessage ? (
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
            <p className="text-sm font-medium text-red-600">
              {deckListErrorMessage}
            </p>
            <Button variant="outline" size="sm" onClick={() => fetchDeckList()}>
              다시 시도
            </Button>
          </div>
        ) : isDeckListLoading ? (
          <div className="flex flex-col items-center justify-center gap-3 px-6 py-20">
            <Loader2 className="h-8 w-8 animate-spin text-sky-600" />
            <p className="text-sm text-slate-500">덱 목록을 불러오는 중...</p>
          </div>
        ) : deckList.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 px-6 py-20 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
              <Layers className="h-7 w-7 text-slate-400" />
            </div>
            <div className="space-y-1">
              <p className="font-medium text-slate-700">등록된 덱이 없습니다</p>
              <p className="text-sm text-slate-500">
                새 덱을 만들어 학습을 시작해 보세요.
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-slate-500">
                  <th className="w-16 px-6 py-3 font-medium">번호</th>
                  <th className="px-4 py-3 font-medium">덱 이름</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {deckList.map((deck, index) => {
                  const rowNumber =
                    totalCount - (currentPage - 1) * pageSize - index;

                  return (
                    <tr
                      key={deck.id}
                      className="transition hover:bg-slate-50/80"
                    >
                      <td className="px-6 py-4 text-slate-400">{rowNumber}</td>
                      <td className="px-4 py-4">
                        <Link
                          to={`/education/decks/${deck.id}`}
                          className="group inline-flex max-w-md items-center gap-1.5 font-medium text-slate-900 hover:text-sky-600"
                        >
                          <span className="truncate group-hover:underline">
                            {deck.name}
                          </span>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 0 && !isDeckListLoading && !deckListErrorMessage && (
          <nav
            className="flex items-center justify-center gap-1 border-t border-slate-100 px-4 py-4"
            aria-label="페이지 네비게이션"
          >
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="이전 페이지"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {pageNumbers.map((page) => (
              <Button
                key={page}
                variant={page === currentPage ? "default" : "outline"}
                size="sm"
                onClick={() => handlePageChange(page)}
                className={cn(
                  "min-w-9",
                  page === currentPage && "bg-sky-600 hover:bg-sky-700",
                )}
                aria-current={page === currentPage ? "page" : undefined}
              >
                {page}
              </Button>
            ))}

            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="다음 페이지"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </nav>
        )}
      </section>
    </div>
  );
}
