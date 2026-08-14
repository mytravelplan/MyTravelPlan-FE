type UserItem = {
  id: string;
  name: string;
  username: string;
  following: boolean;
};

const UserList = ({ users }: { users: UserItem[] }) => (
  <ul className="divide-y divide-slate-100">
    {users.map((user) => (
      <li key={user.id} className="flex items-center gap-3 py-3">
        <span className="h-12 w-12 shrink-0 rounded-full bg-gradient-to-br from-slate-200 to-slate-300" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-900">{user.name}</p>
          <p className="truncate text-xs text-slate-500">@{user.username}</p>
        </div>
        <button
          type="button"
          className={`shrink-0 rounded-lg px-4 py-1.5 text-xs font-semibold ${
            user.following
              ? "bg-emerald-500 text-white"
              : "bg-sky-500 text-white hover:bg-sky-600"
          }`}
        >
          {user.following ? "팔로잉" : "팔로우"}
        </button>
      </li>
    ))}
  </ul>
);

export default UserList;
