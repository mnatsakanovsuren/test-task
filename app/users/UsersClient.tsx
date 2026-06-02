import { Suspense } from "react";
import { User } from "@/lib/mock-users";
import Pagination from "./Pagination";
import UsersFilters from "./UsersFilters";
import UsersList from "./UsersList";

type Props = {
  initialSearch: string;
  initialRole: string;
  users: User[];
  total: number;
  page: number;
  totalPages: number;
};

export default function UsersClient({
  initialSearch,
  initialRole,
  users,
  total,
  page,
  totalPages,
}: Props) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">Users</h1>

      <Suspense fallback={<div className="flex gap-3 mb-6 h-10" />}>
        <UsersFilters initialSearch={initialSearch} initialRole={initialRole} />
      </Suspense>

      <div className="text-sm text-gray-500 mb-4">
        Showing {users.length} of {total} users (page {page} of {totalPages})
      </div>

      <UsersList users={users} />

      <Suspense fallback={<div className="mt-6 h-9" />}>
        <Pagination page={page} totalPages={totalPages} />
      </Suspense>
    </div>
  );
}
