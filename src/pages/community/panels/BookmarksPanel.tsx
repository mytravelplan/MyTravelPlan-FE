const MOCK_POST_IMAGE =
  "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&h=800&fit=crop&q=80";

const BookmarksPanel = () => (
  <div className="flex h-full flex-col overflow-hidden p-6">
    <h2 className="text-xl font-bold text-slate-900">저장</h2>
    <p className="mt-6 text-center text-sm text-slate-400">
      저장한 게시물이 여기에 표시됩니다.
    </p>
    <div className="mt-6 grid grid-cols-3 gap-1">
      {[MOCK_POST_IMAGE, MOCK_POST_IMAGE].map((src, i) => (
        <img
          key={i}
          src={src}
          alt=""
          className="aspect-square rounded-sm object-cover"
        />
      ))}
    </div>
  </div>
);

export default BookmarksPanel;
