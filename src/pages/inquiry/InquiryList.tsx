import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  Lock,
  MessageSquare,
  PenLine,
  Search,
} from "lucide-react";
import { categoryApi } from "@/api/category/categoryApi";
import type { CategoryListDto } from "@/types/category";
import type { InquiryListDto } from "@/types/inquiry";
import axios from "axios";
import type { CategoryType } from "@/types/category";
import { inquiryApi } from "@/api/inquiry/inquiryApi";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

export default function InquiryList() {
  const [categories, setCategories] = useState<CategoryListDto[]>([]);
  const [inquiryList, setInquiryList] = useState<InquiryListDto[]>([]);

  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [categoriesErrorMessage, setCategoriesErrorMessage] = useState<
    string | null
  >(null);
  const [isInquiryListLoading, setIsInquiryListLoading] = useState(true);
  const [inquiryListErrorMessage, setInquiryListErrorMessage] = useState<
    string | null
  >(null);

  // 선택한 카테고리 ID
  const [categoryId, setCategoryId] = useState<string>("");

  // 제목
  const [title, setTitle] = useState("");

  // 내가 작성한 문의만 보기 여부
  const [mineOnly, setMineOnly] = useState(false);

  // 정렬 옵션
  const [sortOption, setSortOption] = useState<
    "createdAt,desc" | "createdAt,asc"
  >("createdAt,desc");

  // 비공개
  const [isPrivate, setIsPrivate] = useState(false);

  // 현재 페이지
  const [currentPage, setCurrentPage] = useState(1);

  // 총 문의 수
  const [totalCount, setTotalCount] = useState(0);

  // 총 페이지 수
  const [totalPages, setTotalPages] = useState(0);

  // 페이지 크기
  const pageSize = 10;

  // 페이지 번호 버튼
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

  // 페이지 이동
  const handlePageChange = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  // 날짜 포맷팅
  const formatDateTime = (date: string) => {
    return date ? new Date(date).toLocaleDateString() : "-";
  };

  // 문의 목록 조회
  const fetchInquiryList = async () => {
    setIsInquiryListLoading(true);
    try {
      const response = await inquiryApi.getInquiryList({
        categoryId: categoryId,
        title: title,
        isPrivate: isPrivate,
        sortOption: sortOption,
        mineOnly: mineOnly,
        page: currentPage - 1,
        size: pageSize,
      });

      setInquiryList(response.content);
      setTotalCount(response.totalCount);
      setTotalPages(response.totalPages);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setInquiryListErrorMessage(
          error.response?.data?.message ?? "네트워크 오류가 발생했습니다.",
        );
      }
    } finally {
      setIsInquiryListLoading(false);
    }
  };
  // 카테고리 목록 모두 조회
  const fetchCategories = async () => {
    setIsCategoriesLoading(true);
    try {
      const response = await categoryApi.getAllCategories({
        type: "INQUIRY" as CategoryType,
      });
      setCategories(response);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setCategoriesErrorMessage(
          error.response?.data?.message ?? "네트워크 오류가 발생했습니다.",
        );
      }
    } finally {
      setIsCategoriesLoading(false);
    }
  };

  // 카테고리 목록 조회
  useEffect(() => {
    fetchCategories();
  }, []);

  // 조건 변경 시 문의 목록 조회
  useEffect(() => {
    if (currentPage !== 1) {
      setCurrentPage(1);
      return;
    }
    fetchInquiryList();
  }, [categoryId, title, isPrivate, sortOption, mineOnly]);

  // 페이지 변경 시 문의 목록 조회
  useEffect(() => {
    fetchInquiryList();
  }, [currentPage]);

  return (
    <main className="min-h-[calc(100svh-12rem)] bg-[#eef1f6] px-4 py-8">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sky-600">
              <MessageSquare className="h-5 w-5" />
              <span className="text-sm font-medium">고객 지원</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">문의하기</h1>
            <p className="text-sm text-slate-500">
              궁금한 점이 있으시면 문의를 남겨 주세요. 빠르게 답변드리겠습니다.
            </p>
          </div>
          <Button className="h-11 shrink-0 gap-2 bg-sky-600 hover:bg-sky-700">
            <PenLine className="h-4 w-4" />
            문의 작성
          </Button>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-700">카테고리</p>
              {isCategoriesLoading ? (
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  카테고리를 불러오는 중...
                </div>
              ) : categoriesErrorMessage ? (
                <p className="text-sm text-red-600">{categoriesErrorMessage}</p>
              ) : (
                <nav
                  className="space-y-0.5 rounded-xl border border-slate-100 bg-slate-50/50 p-2"
                  aria-label="문의 카테고리"
                >
                  <button
                    type="button"
                    onClick={() => setCategoryId("")}
                    className={cn(
                      "flex w-full items-center rounded-lg px-3 py-2 text-left text-sm font-medium transition",
                      categoryId === ""
                        ? "bg-sky-50 text-sky-700"
                        : "text-slate-700 hover:bg-slate-50",
                    )}
                  >
                    전체
                  </button>

                  {categories.map((parent) => {
                    const isParentActive = categoryId === parent.id;
                    const isGroupActive =
                      isParentActive ||
                      parent.children.some((child) => child.id === categoryId);

                    if (parent.children.length === 0) {
                      return (
                        <button
                          key={parent.id}
                          type="button"
                          onClick={() => setCategoryId(parent.id)}
                          className={cn(
                            "flex w-full items-center rounded-lg px-3 py-2 text-left text-sm font-medium transition",
                            isParentActive
                              ? "bg-sky-50 text-sky-700"
                              : "text-slate-700 hover:bg-slate-50",
                          )}
                        >
                          {parent.name}
                        </button>
                      );
                    }

                    return (
                      <Collapsible
                        key={parent.id}
                        defaultOpen={isGroupActive}
                        className="group/collapsible"
                      >
                        <div
                          className={cn(
                            "flex items-center rounded-lg transition",
                            isGroupActive && "bg-sky-50/60",
                          )}
                        >
                          <button
                            type="button"
                            onClick={() => setCategoryId(parent.id)}
                            className={cn(
                              "min-w-0 flex-1 truncate px-3 py-2 text-left text-sm font-medium transition",
                              isParentActive
                                ? "text-sky-700"
                                : "text-slate-700 hover:text-sky-600",
                            )}
                          >
                            {parent.name}
                          </button>
                          <CollapsibleTrigger className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-600">
                            <ChevronRight className="h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                          </CollapsibleTrigger>
                        </div>
                        <CollapsibleContent>
                          <div className="ml-3 space-y-0.5 border-l border-slate-200 py-1 pl-2">
                            {parent.children.map((child) => (
                              <button
                                key={child.id}
                                type="button"
                                onClick={() => setCategoryId(child.id)}
                                className={cn(
                                  "flex w-full items-center rounded-lg px-3 py-1.5 text-left text-sm transition",
                                  categoryId === child.id
                                    ? "bg-sky-50 font-medium text-sky-700"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                                )}
                              >
                                {child.name}
                              </button>
                            ))}
                          </div>
                        </CollapsibleContent>
                      </Collapsible>
                    );
                  })}
                </nav>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2 sm:col-span-2">
                <label
                  htmlFor="inquiry-title-search"
                  className="text-sm font-medium text-slate-700"
                >
                  제목 검색
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="inquiry-title-search"
                    type="search"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="제목을 입력하세요"
                    className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="inquiry-sort"
                  className="text-sm font-medium text-slate-700"
                >
                  정렬
                </label>
                <select
                  id="inquiry-sort"
                  value={sortOption}
                  onChange={(e) =>
                    setSortOption(
                      e.target.value as "createdAt,desc" | "createdAt,asc",
                    )
                  }
                  className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="createdAt,desc">최신 작성순</option>
                  <option value="createdAt,asc">오래된 작성순</option>
                </select>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-700">필터</p>
                <div className="flex h-11 items-center gap-4 rounded-lg border border-slate-200 bg-slate-50 px-4">
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={mineOnly}
                      onChange={(e) => setMineOnly(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                    />
                    내 문의만
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={isPrivate}
                      onChange={(e) => setIsPrivate(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                    />
                    비공개만
                  </label>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
            <p className="text-sm text-slate-500">
              총{" "}
              <span className="font-semibold text-slate-900">{totalCount}</span>
              건
            </p>
          </div>

          {inquiryListErrorMessage ? (
            <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
              <p className="text-sm font-medium text-red-600">
                {inquiryListErrorMessage}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => fetchInquiryList()}
              >
                다시 시도
              </Button>
            </div>
          ) : isInquiryListLoading ? (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-20">
              <Loader2 className="h-8 w-8 animate-spin text-sky-600" />
              <p className="text-sm text-slate-500">
                문의 목록을 불러오는 중...
              </p>
            </div>
          ) : inquiryList.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-20 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                <MessageSquare className="h-7 w-7 text-slate-400" />
              </div>
              <div className="space-y-1">
                <p className="font-medium text-slate-700">
                  등록된 문의가 없습니다
                </p>
                <p className="text-sm text-slate-500">
                  새 문의를 작성해 보세요.
                </p>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/80 text-slate-500">
                    <th className="w-16 px-6 py-3 font-medium">번호</th>
                    <th className="w-28 px-4 py-3 font-medium">카테고리</th>
                    <th className="px-4 py-3 font-medium">제목</th>
                    <th className="w-28 px-4 py-3 font-medium">작성자</th>
                    <th className="w-24 px-4 py-3 text-center font-medium">
                      상태
                    </th>
                    <th className="w-28 px-6 py-3 font-medium">작성일</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {inquiryList.map((inquiry, index) => {
                    const rowNumber =
                      totalCount - (currentPage - 1) * pageSize - index;

                    return (
                      <tr
                        key={inquiry.id}
                        className="transition hover:bg-slate-50/80"
                      >
                        <td className="px-6 py-4 text-slate-400">
                          {rowNumber}
                        </td>
                        <td className="px-4 py-4">
                          <span className="inline-flex rounded-full bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700">
                            {inquiry.category.name}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <Link
                            to={`/inquiries/${inquiry.id}`}
                            className="group inline-flex max-w-md items-center gap-1.5 font-medium text-slate-900 hover:text-sky-600"
                          >
                            {inquiry.secret && (
                              <Lock
                                className="h-3.5 w-3.5 shrink-0 text-slate-400"
                                aria-label="비공개"
                              />
                            )}
                            <span className="truncate group-hover:underline">
                              {inquiry.title}
                            </span>
                          </Link>
                        </td>
                        <td className="px-4 py-4 text-slate-600">
                          {inquiry.author.name}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex justify-center">
                            {inquiry.answered ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                답변완료
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                                <Clock className="h-3.5 w-3.5" />
                                대기중
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-500">
                          {formatDateTime(inquiry.createdAt)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {totalPages > 0 &&
            !isInquiryListLoading &&
            !inquiryListErrorMessage && (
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
    </main>
  );
}
