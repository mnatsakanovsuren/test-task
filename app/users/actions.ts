"use server";

export async function logUserAction({
  userId,
}: {
  userId: string;
}): Promise<{ ok: boolean }> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  console.log("User action logged:", userId);
  return { ok: true };
}
