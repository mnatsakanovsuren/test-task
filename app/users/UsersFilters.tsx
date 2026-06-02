"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type Props = {
  initialSearch: string;
  initialRole: string;
};

export default function UsersFilters({ initialSearch, initialRole }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(initialSearch);
  const [role, setRole] = useState(initialRole);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Ref keeps the latest role value accessible inside the debounced callback
  // without staling — state alone would capture the value from the render
  // in which the timeout was created, not the render in which it fires.
  const roleRef = useRef(initialRole);

  const updateUrl = useCallback(
    (nextSearch: string, nextRole: string) => {
      const params = new URLSearchParams(searchParams.toString());

      if (nextSearch) params.set("search", nextSearch);
      else params.delete("search");

      if (nextRole && nextRole !== "all") params.set("role", nextRole);
      else params.delete("role");

      params.delete("page");

      router.replace(`/users?${params.toString()}`);
    },
    [router, searchParams]
  );

  const onSearchChange = (value: string) => {
    setSearch(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => updateUrl(value, roleRef.current), 300);
  };

  const onRoleChange = (value: string) => {
    roleRef.current = value;
    setRole(value);
    // Clear any in-flight search debounce so it doesn't overwrite the new role
    if (debounceRef.current) clearTimeout(debounceRef.current);
    updateUrl(search, value);
  };

  return (
    <div className="flex gap-3 mb-6">
      <input
        value={search}
        placeholder="Search by name..."
        onChange={(e) => onSearchChange(e.target.value)}
        className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        value={role}
        onChange={(e) => onRoleChange(e.target.value)}
        className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">All roles</option>
        <option value="admin">Admin</option>
        <option value="manager">Manager</option>
        <option value="user">User</option>
      </select>
    </div>
  );
}
