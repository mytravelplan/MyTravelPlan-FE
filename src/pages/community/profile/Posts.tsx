const Posts = () => (
  <div className="grid grid-cols-3 gap-1">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="aspect-square rounded-sm bg-slate-200" />
    ))}
  </div>
);

export default Posts;
