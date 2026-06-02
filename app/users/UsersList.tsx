import { User } from "@/lib/mock-users";

type Props = {
  users: User[];
};

export default function UsersList({ users }: Props) {
  if (users.length === 0) {
    return (
      <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
        <div className="px-4 py-8 text-center text-gray-400 text-sm">
          No users found
        </div>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-200 border border-gray-200 rounded-lg overflow-hidden bg-white">
      {users.map((user) => (
        <div key={user.id} className="flex items-center justify-between px-4 py-3">
          <div>
            <div className="font-medium text-sm">
              {user.firstName} {user.lastName}
            </div>
            <div className="text-xs text-gray-500">{user.email}</div>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                user.role === "admin"
                  ? "bg-red-100 text-red-700"
                  : user.role === "manager"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-gray-100 text-gray-600"
              }`}
            >
              {user.role}
            </span>
            <div className="text-xs text-gray-400">
              {new Date(user.lastLogin).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
