export function isSafeFileName(name: string): boolean {
  return name.length > 0 && name !== "." && name !== ".." &&
    !/[<>:"/\\|?*]/.test(name) && !Array.from(name).some(char => char.charCodeAt(0) < 32) &&
    !/[. ]$/.test(name) &&
    !/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(name);
}

export function isSha256(value: unknown): value is string {
  return typeof value === "string" && /^[a-f0-9]{64}$/i.test(value);
}

export async function secureFetch(url: string, init: RequestInit = {}): Promise<Response> {
  const parsed = new URL(url);
  if (parsed.protocol !== "https:" || parsed.username || parsed.password) {
    throw new Error("Une URL HTTPS authentifiée est requise");
  }
  return fetch(parsed.toString(), { ...init, redirect: "error" });
}

export interface ResourceEntry {
  name: string;
  hash: string;
  size: number;
}

export async function fetchResourceIndex(baseUrl: string): Promise<ResourceEntry[]> {
  const base = new URL(baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`);
  const response = await secureFetch(new URL("index.json", base).toString(), {
    signal: AbortSignal.timeout(30000)
  });
  if (!response.ok) throw new Error(`Index des ressources indisponible (HTTP ${response.status})`);
  const value: unknown = await response.json();
  if (!Array.isArray(value)) throw new Error("Index des ressources invalide");
  const names = new Set<string>();
  return value.map((entry: unknown) => {
    if (!entry || typeof entry !== "object" || !("name" in entry) || !("hash" in entry) || !("size" in entry) ||
        typeof entry.name !== "string" || !entry.name.split("/").every(isSafeFileName) ||
        !/\.(dll|ts3_plugin)$/i.test(entry.name) || !isSha256(entry.hash) ||
        typeof entry.size !== "number" || !Number.isSafeInteger(entry.size) || entry.size < 0) {
      throw new Error("Entrée invalide dans l'index des ressources");
    }
    const fileName = entry.name.split("/").pop()!.toLowerCase();
    if (names.has(fileName)) throw new Error("Noms de ressources en conflit");
    names.add(fileName);
    return { name: entry.name, hash: entry.hash, size: entry.size };
  });
}

export function resourceUrl(baseUrl: string, name: string): string {
  const base = new URL(baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`);
  if (!name.split("/").every(isSafeFileName)) throw new Error("Chemin de ressource invalide");
  return new URL(name.split("/").map(encodeURIComponent).join("/"), base).toString();
}
