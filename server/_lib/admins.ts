/**
 * Who may open the admin desks.
 *
 * An admin is a signed-in account, not a shared password. The browser sends
 * the account's Supabase access token, the server asks Supabase whose it is,
 * and the address is then looked up:
 *
 * - ADMIN_EMAILS lists the owners, comma separated. An owner is always an
 *   admin and is the only one who can add or remove other admins.
 * - The admins table holds everyone an owner has added.
 */

import { isBackendConfigured, supabase } from './backend.ts';

export interface Admin {
  email: string;
  owner: boolean;
}

export interface AdminEntry {
  email: string;
  added_by: string | null;
  created_at: string;
}

/** A plain email address, trimmed and in lower case, or null. */
export function cleanEmail(value: unknown): string | null {
  const email = String(value ?? '').trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254 ? email : null;
}

/** The owner addresses from ADMIN_EMAILS. */
export function ownerEmails(): string[] {
  return String(process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map(cleanEmail)
    .filter((email): email is string => email !== null);
}

/** The address of the account whose access token the request carries. */
async function signedInEmail(request: Request): Promise<string | null> {
  const header = request.headers.get('authorization') ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token) return null;
  const response = await supabase('/auth/v1/user', {
    headers: { authorization: `Bearer ${token}` },
  });
  if (!response.ok) return null;
  const user = (await response.json()) as { email?: string };
  return cleanEmail(user.email);
}

/** The admins added by an owner, oldest first. */
export async function listAdmins(): Promise<AdminEntry[]> {
  const response = await supabase('/rest/v1/admins?select=email,added_by,created_at&order=created_at.asc');
  if (!response.ok) return [];
  return (await response.json()) as AdminEntry[];
}

async function isListed(email: string): Promise<boolean> {
  const response = await supabase(`/rest/v1/admins?select=email&email=eq.${encodeURIComponent(email)}`);
  if (!response.ok) return false;
  return ((await response.json()) as unknown[]).length > 0;
}

/** The admin making the request, or null when it is not one. */
export async function adminFromRequest(request: Request): Promise<Admin | null> {
  if (!isBackendConfigured()) return null;
  const email = await signedInEmail(request);
  if (!email) return null;
  if (ownerEmails().includes(email)) return { email, owner: true };
  return (await isListed(email)) ? { email, owner: false } : null;
}

export async function addAdmin(email: string, addedBy: string): Promise<boolean> {
  const response = await supabase('/rest/v1/admins', {
    method: 'POST',
    headers: { prefer: 'resolution=ignore-duplicates,return=minimal' },
    body: JSON.stringify({ email, added_by: addedBy }),
  });
  return response.ok;
}

export async function removeAdmin(email: string): Promise<boolean> {
  const response = await supabase(`/rest/v1/admins?email=eq.${encodeURIComponent(email)}`, {
    method: 'DELETE',
  });
  return response.ok;
}
