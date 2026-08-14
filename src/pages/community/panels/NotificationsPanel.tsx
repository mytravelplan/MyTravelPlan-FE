import { Trash2 } from "lucide-react";

const MOCK_POST_IMAGE =
  "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&h=800&fit=crop&q=80";

const NOTIFICATIONS = [
  {
    id: "1",
    username: "travel_snap",
    message: "회원님의 게시물을 좋아합니다.",
    timeAgo: "1분",
    thumb: MOCK_POST_IMAGE,
  },
  {
    id: "2",
    username: "photo_diary",
    message: "회원님의 게시물에 댓글을 남겼습니다: 정말 멋져요!",
    timeAgo: "13시간",
    thumb: MOCK_POST_IMAGE,
  },
  {
    id: "3",
    username: "art_lover",
    message: "회원님을 팔로우하기 시작했습니다.",
    timeAgo: "1일",
  },
];

const NotificationsPanel = () => (
  <div className="flex h-full flex-col overflow-hidden p-6">
    <h2 className="text-xl font-bold text-slate-900">알림</h2>
    <ul className="mt-4 flex-1 space-y-1 overflow-y-auto">
      {NOTIFICATIONS.map((n) => (
        <li
          key={n.id}
          className="flex items-start gap-3 rounded-lg px-1 py-3 hover:bg-slate-50"
        >
          <span className="mt-0.5 h-11 w-11 shrink-0 rounded-full bg-gradient-to-br from-violet-200 to-sky-200" />
          <div className="min-w-0 flex-1">
            <p className="text-sm leading-snug text-slate-800">
              <span className="font-semibold">{n.username}</span> {n.message}
            </p>
            <p className="mt-1 text-xs text-slate-400">{n.timeAgo}</p>
          </div>
          {n.thumb && (
            <img
              src={n.thumb}
              alt=""
              className="h-11 w-11 shrink-0 rounded object-cover"
            />
          )}
          <button
            type="button"
            aria-label="알림 삭제"
            className="shrink-0 text-slate-400 hover:text-slate-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </li>
      ))}
    </ul>
  </div>
);

export default NotificationsPanel;
