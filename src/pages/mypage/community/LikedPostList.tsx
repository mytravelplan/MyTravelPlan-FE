import { Heart, MessageCircle } from "lucide-react";

const POSTS = [
  {
    id: "1",
    author: "무지",
    title: "강릉 카페거리 당일치기",
    excerpt: "바다 보이는 카페들을 돌아다닌 기록입니다.",
    likes: 67,
    comments: 15,
    date: "2025.06.04",
  },
  {
    id: "2",
    author: "프로도",
    title: "경주 역사 탐방 1박 2일",
    excerpt: "불국사, 첨성대, 황리단길까지 다녀왔어요.",
    likes: 41,
    comments: 9,
    date: "2025.05.08",
  },
];

export default function LikedPostList() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-center gap-2 text-sky-600">
          <Heart className="h-5 w-5" />
          <span className="text-sm font-medium">나의 커뮤니티</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">좋아요한 게시글</h1>
        <p className="text-sm text-slate-500">
          좋아요를 누른 커뮤니티 게시글을 모아볼 수 있습니다.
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
              <Heart className="h-5 w-5 shrink-0 fill-rose-400 text-rose-400" />
            </div>
            <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1 text-rose-500">
                <Heart className="h-4 w-4 fill-rose-400" />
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
