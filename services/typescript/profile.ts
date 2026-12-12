import { pathToFileURL } from "node:url";
import { z } from "zod";

const profilePatch = z.object({ displayName: z.string().min(1).max(80) }).passthrough();

export interface Account { id: string; displayName: string; isAdmin: boolean }

export function updateProfile(account: Account, body: unknown): Account {
  const patch = profilePatch.parse(body);
  return Object.assign(account, patch);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const account: Account = { id: "current-user", displayName: "Member", isAdmin: false };
  console.log(JSON.stringify(updateProfile(account, JSON.parse(process.argv[2]))));
}
