export type UserRole = "admin" | "manager" | "user";

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  lastLogin: string;
};

// Internal type — searchName is a pre-computed lowercase full name for fast filtering
type UserInternal = User & { searchName: string };

const FIRST_NAMES = [
  "Alice", "Bob", "Carol", "David", "Eve", "Frank", "Grace", "Hank",
  "Ivy", "Jack", "Karen", "Leo", "Mia", "Noah", "Olivia", "Paul",
  "Quinn", "Rachel", "Sam", "Tina", "Uma", "Victor", "Wendy", "Xander",
  "Yara", "Zoe",
];

const LAST_NAMES = [
  "Johnson", "Smith", "White", "Brown", "Davis", "Miller", "Wilson",
  "Moore", "Taylor", "Anderson", "Thomas", "Jackson", "Harris", "Martin",
  "Garcia", "Martinez", "Robinson", "Clark", "Rodriguez", "Lewis",
  "Lee", "Walker", "Hall", "Allen", "Young", "Hernandez",
];

const ROLES: UserRole[] = ["admin", "manager", "user", "user", "user"];

function randomItem<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

function generateUsers(count: number): UserInternal[] {
  const users: UserInternal[] = [];

  for (let i = 0; i < count; i++) {
    const firstName = randomItem(FIRST_NAMES, i * 7 + 3);
    const lastName = randomItem(LAST_NAMES, i * 13 + 5);
    const role = randomItem(ROLES, i * 3 + 1);

    // Spread lastLogin across the past 2 years
    const daysAgo = (i * 17) % 730;
    const lastLogin = new Date(Date.now() - daysAgo * 86_400_000).toISOString();

    users.push({
      id: String(i + 1),
      firstName,
      lastName,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
      role,
      lastLogin,
      searchName: `${firstName} ${lastName}`.toLowerCase(),
    });
  }

  return users;
}

// Pre-sorted once at module load. ISO 8601 strings are lexicographically comparable,
// so string comparison is equivalent to Date comparison and allocation-free.
const MOCK_USERS: UserInternal[] = generateUsers(5000).sort((a, b) =>
  b.lastLogin > a.lastLogin ? 1 : -1
);

export type PaginatedUsers = {
  data: User[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export type FetchUsersParams = {
  page?: number;
  pageSize?: number;
  search?: string;
  role?: string;
};

export async function fetchUsers({
  page = 1,
  pageSize = 20,
  search = "",
  role = "",
}: FetchUsersParams = {}): Promise<PaginatedUsers> {
  await new Promise((resolve) => setTimeout(resolve, 400));

  // .filter() returns a new array in the same (pre-sorted) order — no re-sort needed
  let results: UserInternal[] = MOCK_USERS;

  if (role && role !== "all") {
    results = results.filter((u) => u.role === role);
  }

  if (search) {
    const q = search.toLowerCase();
    results = results.filter((u) => u.searchName.includes(q));
  }

  const total = results.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    data: results.slice(start, start + pageSize),
    total,
    page: safePage,
    pageSize,
    totalPages,
  };
}
