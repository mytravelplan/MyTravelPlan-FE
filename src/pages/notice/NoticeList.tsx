import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  Megaphone,
  PenLine,
  Search,
} from "lucide-react";
import { categoryApi } from "@/api/category/categoryApi";
import type { CategoryListDto } from "@/types/category";
import type { NoticeListDto } from "@/types/notice";
import axios from "axios";
import type { CategoryType } from "@/types/category";
import { noticeApi } from "@/api/notice/noticeApi";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

export default function NoticeList() {
  const [categories, setCategories] = useState<CategoryListDto[]>([]);
  const [noticeList, setNoticeList] = useState<NoticeListDto[]>([]);

  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [categoriesErrorMessage, setCategoriesErrorMessage] = useState<
    string | null
  >(null);
  const [isNoticeListLoading, setIsNoticeListLoading] = useState(true);
  const [noticeListErrorMessage, setNoticeListErrorMessage] = useState<
    string | null
  >(null);

  const [categoryId, setCategoryId] = useState<string>("");
  const [title, setTitle] = useState("");
  const [sortOption, setSortOption] = useState<
    "createdAt,desc" | "createdAt,asc"
  >("createdAt,desc");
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

  const formatDateTime = (date: string) => {
    return date ? new Date(date).toLocaleDateString() : "-";
  };

  const fetchNoticeList = async () => {
    setIsNoticeListLoading(true);
    try {
      const response = await noticeApi.getNoticeList({
        categoryId: categoryId,
        title: title,
        sortOption: sortOption,
        page: currentPage - 1,
        size: pageSize,
      });

      setNoticeList(response.content);
      setTotalCount(response.totalCount);
      setTotalPages(response.totalPages);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setNoticeListErrorMessage(
          error.response?.data?.message ?? "네트워크 오류가 발생했습니다.",
        );
      }
    } finally {
      setIsNoticeListLoading(false);
    }
  };

  const fetchCategories = async () => {
    setIsCategoriesLoading(true);
    try {
      const response = await categoryApi.getAllCategories({
        type: "NOTICE" as CategoryType,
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

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (currentPage !== 1) {
      setCurrentPage(1);
      return;
    }
    fetchNoticeList();
  }, [categoryId, title, sortOption]);

  useEffect(() => {
    fetchNoticeList();
  }, [currentPage]);

  return (
    <main className="min-h-[calc(100svh-12rem)] bg-[#eef1f6] px-4 py-8">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sky-600">
              <Megaphone className="h-5 w-5" />
              <span className="text-sm font-medium">고객 지원</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">공지사항</h1>
            <p className="text-sm text-slate-500">
              서비스 이용에 필요한 공지와 안내를 확인하세요.
            </p>
          </div>
          <Button className="h-11 shrink-0 gap-2 bg-sky-600 hover:bg-sky-700">
            <PenLine className="h-4 w-4" />
            공지 작성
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
                  aria-label="공지 카테고리"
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

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2 sm:col-span-2">
                <label
                  htmlFor="notice-title-search"
                  className="text-sm font-medium text-slate-700"
                >
                  제목 검색
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="notice-title-search"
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
                  htmlFor="notice-sort"
                  className="text-sm font-medium text-slate-700"
                >
                  정렬
                </label>
                <select
                  id="notice-sort"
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

          {noticeListErrorMessage ? (
            <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
              <p className="text-sm font-medium text-red-600">
                {noticeListErrorMessage}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => fetchNoticeList()}
              >
                다시 시도
              </Button>
            </div>
          ) : isNoticeListLoading ? (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-20">
              <Loader2 className="h-8 w-8 animate-spin text-sky-600" />
              <p className="text-sm text-slate-500">
                공지 목록을 불러오는 중...
              </p>
            </div>
          ) : noticeList.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-20 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                <Megaphone className="h-7 w-7 text-slate-400" />
              </div>
              <div className="space-y-1">
                <p className="font-medium text-slate-700">
                  등록된 공지가 없습니다
                </p>
                <p className="text-sm text-slate-500">
                  새로운 공지가 등록되면 이곳에 표시됩니다.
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
                    <th className="w-28 px-6 py-3 font-medium">작성일</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {noticeList.map((notice, index) => {
                    const rowNumber =
                      totalCount - (currentPage - 1) * pageSize - index;

                    return (
                      <tr
                        key={notice.id}
                        className="transition hover:bg-slate-50/80"
                      >
                        <td className="px-6 py-4 text-slate-400">
                          {rowNumber}
                        </td>
                        <td className="px-4 py-4">
                          <span className="inline-flex rounded-full bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700">
                            {notice.category.name}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <Link
                            to={`/notices/${notice.id}`}
                            className="group inline-flex max-w-md items-center gap-1.5 font-medium text-slate-900 hover:text-sky-600"
                          >
                            <span className="truncate group-hover:underline">
                              {notice.title}
                            </span>
                          </Link>
                        </td>
                        <td className="px-4 py-4 text-slate-600">
                          {notice.author.nickname}
                        </td>
                        <td className="px-6 py-4 text-slate-500">
                          {formatDateTime(notice.createdAt)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {totalPages > 0 &&
            !isNoticeListLoading &&
            !noticeListErrorMessage && (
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
