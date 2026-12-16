import { z } from "zod";
import { CURRENT_SCHEMA_VERSION } from "./schema";
import type { WaymarkBackup } from "./backup";

const SharePayloadSchema = z.object({
  v: z.number().int().min(1),
  c: z.record(z.string(), z.string()), // completed sectionId -> date
  a: z.array(z.string()).optional(), // assumedKnown
});

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(b64url: string): string {
  const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4 === 0 ? "" : "=".repeat(4 - (b64.length % 4));
  const binary = atob(b64 + pad);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

/**
 * Encodes compact progress into a URL fragment string (`import=...`) so data
 * never leaves the browser or reaches any server.
 */
export function encodeShareFragment(
  completed: Record<string, string>,
  assumedKnown: string[] = []
): string {
  const payload = {
    v: CURRENT_SCHEMA_VERSION,
    c: completed,
    ...(assumedKnown.length > 0 ? { a: assumedKnown } : {}),
  };
  return `#import=${toBase64Url(JSON.stringify(payload))}`;
}

export function decodeShareFragment(
  hash: string
): { valid: true; backup: WaymarkBackup } | { valid: false; message: string } {
  const clean = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!clean.startsWith("import=")) {
    return {
      valid: false,
      message: "This link is incomplete. Ask for a new one.",
    };
  }
  const encoded = clean.slice("import=".length).trim();
  if (!encoded) {
    return {
      valid: false,
      message: "This link is incomplete. Ask for a new one.",
    };
  }

  try {
    const json = JSON.parse(fromBase64Url(encoded));
    if (typeof json?.v === "number" && json.v > CURRENT_SCHEMA_VERSION) {
      return {
        valid: false,
        message:
          "This backup was made with a newer version of Waymark. Reload the page to update, then try again.",
      };
    }
    const parsed = SharePayloadSchema.parse(json);
    const now = new Date().toISOString();
    return {
      valid: true,
      backup: {
        app: "waymark",
        schemaVersion: CURRENT_SCHEMA_VERSION,
        exportedAt: now,
        progress: {
          schemaVersion: CURRENT_SCHEMA_VERSION,
          completed: parsed.c,
          assumedKnown: parsed.a ?? [],
        },
        plans: {
          schemaVersion: CURRENT_SCHEMA_VERSION,
          plans: [],
        },
      },
    };
  } catch {
    return {
      valid: false,
      message: "This link is incomplete. Ask for a new one.",
    };
  }
}
