import UsersClient from "./UsersClient";
import { fetchUsers } from "@/lib/mock-users";

type SearchParams = Promise<{ search?: string; role?: string; page?: string }>;

export default async function UsersPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { search = "", role = "all", page = "1" } = await searchParams;
  const initialPage = Math.max(1, parseInt(page, 10) || 1);

  const { data: users, total, page: currentPage, totalPages } = await fetchUsers({
    page: initialPage,
    search,
    role,
  });

  return (
    <UsersClient
      initialSearch={search}
      initialRole={role}
      users={users}
      total={total}
      page={currentPage}
      totalPages={totalPages}
    />
  );
}
