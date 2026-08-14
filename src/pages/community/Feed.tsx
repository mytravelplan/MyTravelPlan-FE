import { useState, type ComponentType } from "react";
import {
  Bookmark,
  ChevronRight,
  Heart,
  Link2,
  MessageCircle,
  MoreHorizontal,
} from "lucide-react";

const MOCK_POST = {
  username: "choonsik",
  timeAgo: "17시간",
  hashtags: ["#art", "#Vivian Maier"],
  caption:
    "거리에서 우연히 포착한 순간들, 그리고 거울 속 자신을 향한 시선. 비비안 마이어(Vivian Maier)는 평생 수천 장의 사진을 남겼지만, 그녀의 이름은 세상에 알려지지 않은 채 조용히 사라졌습니다.",
  image:
    "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&h=800&fit=crop&q=80",
  likes: 8,
  comments: [
    {
      id: "c1",
      username: "travel_lover",
      text: "사진 분위기가 정말 좋네요. 어디서 찍으신 건가요?",
      timeAgo: "3시간",
    },
  ],
};

const Feed = () => {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(true);
  const [showComments, setShowComments] = useState(false);
  const [commentInput, setCommentInput] = useState("");

  return (
    <article className="w-full max-w-[560px] rounded-xl bg-white shadow-sm">
      <div className="relative aspect-square overflow-hidden rounded-t-xl bg-slate-900">
        <img
          src={MOCK_POST.image}
          alt="게시물"
          className="h-full w-full object-cover grayscale"
        />
        <button
          type="button"
          aria-label="다음 이미지"
          className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
        </div>
      </div>

      <div className="px-5 pb-4 pt-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-[cursive] text-2xl font-bold text-slate-900">
              {MOCK_POST.username}
            </p>
            <p className="mt-0.5 text-xs text-slate-400">{MOCK_POST.timeAgo}</p>
          </div>
          <button type="button" aria-label="더보기" className="text-slate-500">
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          {MOCK_POST.hashtags.map((tag) => (
            <span key={tag} className="mr-1.5 text-sky-600">
              {tag}
            </span>
          ))}
          {MOCK_POST.caption}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-100 text-[10px]">
              👤
            </span>
            좋아요 {MOCK_POST.likes + (liked ? 1 : 0)}개
          </span>
          <button
            type="button"
            onClick={() => setShowComments((v) => !v)}
            className="hover:text-slate-700"
          >
            댓글 {MOCK_POST.comments.length}개
          </button>
        </div>

        {showComments && (
          <section className="mt-4 space-y-3 border-t border-slate-100 pt-4">
            {MOCK_POST.comments.map((c) => (
              <div key={c.id} className="flex gap-2 text-sm">
                <span className="h-7 w-7 shrink-0 rounded-full bg-slate-200" />
                <div>
                  <span className="font-semibold text-slate-900">{c.username}</span>{" "}
                  <span className="text-slate-700">{c.text}</span>
                  <p className="mt-0.5 text-xs text-slate-400">{c.timeAgo}</p>
                </div>
              </div>
            ))}
            <div className="flex gap-2 border-t border-slate-100 pt-3">
              <input
                type="text"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="댓글 달기..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                disabled={!commentInput.trim()}
                className="text-sm font-semibold text-sky-600 disabled:opacity-40"
              >
                게시
              </button>
            </div>
          </section>
        )}

        <div className="mt-4 grid grid-cols-4 gap-1 border-t border-slate-100 pt-3">
          <ActionBtn
            icon={Heart}
            label="좋아요"
            active={liked}
            activeClass="text-rose-500"
            onClick={() => setLiked((v) => !v)}
          />
          <ActionBtn
            icon={MessageCircle}
            label="댓글"
            active={showComments}
            activeClass="text-violet-600"
            onClick={() => setShowComments((v) => !v)}
          />
          <ActionBtn icon={Link2} label="공유" />
          <ActionBtn
            icon={Bookmark}
            label="북마크"
            active={bookmarked}
            activeClass="text-violet-600"
            filled
            onClick={() => setBookmarked((v) => !v)}
          />
        </div>
      </div>
    </article>
  );
};

type ActionBtnProps = {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  active?: boolean;
  activeClass?: string;
  filled?: boolean;
  onClick?: () => void;
};

const ActionBtn = ({
  icon: Icon,
  label,
  active,
  activeClass = "text-violet-600",
  filled,
  onClick,
}: ActionBtnProps) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex flex-col items-center gap-1 py-2 text-xs transition ${
      active ? activeClass : "text-slate-600 hover:text-slate-900"
    }`}
  >
    <Icon
      className={`h-5 w-5 ${filled && active ? "fill-current" : ""}`}
      strokeWidth={1.75}
    />
    {label}
  </button>
);

export default Feed;
