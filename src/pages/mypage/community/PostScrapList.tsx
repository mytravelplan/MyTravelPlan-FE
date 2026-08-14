import { Bookmark, Heart, MessageCircle } from "lucide-react";

const POSTS = [
  {
    id: "1",
    author: "라이언",
    title: "제주 3박 4일 코스 공유합니다",
    excerpt: "렌트카로 돌아다닌 제주 여행 코스를 정리해 봤어요.",
    likes: 48,
    comments: 12,
    date: "2025.06.07",
  },
  {
    id: "2",
    author: "어피치",
    title: "부산 맛집 투어 후기",
    excerpt: "해운대 근처에서 먹은 맛집들을 소개합니다.",
    likes: 32,
    comments: 8,
    date: "2025.05.19",
  },
];

export default function PostScrapList() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-center gap-2 text-sky-600">
          <Bookmark className="h-5 w-5" />
          <span className="text-sm font-medium">나의 커뮤니티</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">스크랩한 게시글</h1>
        <p className="text-sm text-slate-500">
          저장해 둔 커뮤니티 게시글을 모아볼 수 있습니다.
        </p>
      </header>

      <section className="space-y-4">
        {POSTS.map((post) => (
          <article
            key={post.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-slate-500">
                  {post.author} · {post.date}
                </p>
                <h2 className="mt-1 font-semibold text-slate-900">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
              </div>
              <Bookmark className="h-5 w-5 shrink-0 fill-sky-500 text-sky-500" />
            </div>
            <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Heart className="h-4 w-4" />
                {post.likes}
              </span>
              <span className="inline-flex items-center gap-1">
                <MessageCircle className="h-4 w-4" />
                {post.comments}
              </span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
