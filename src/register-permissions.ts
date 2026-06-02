import { reportPermissions } from "./permissions.js";

interface RegisterOptions {
  authBaseUrl: string;
  tokenUrl: string;
  clientId: string;
  clientSecret: string;
  service: string;
  log: (msg: string, meta?: Record<string, unknown>) => void;
}

async function fetchServiceToken(
  tokenUrl: string,
  clientId: string,
  clientSecret: string,
): Promise<string> {
  const body = new URLSearchParams({
    grant_type: "client_credentials",
    client_id: clientId,
    client_secret: clientSecret,
    audience: "iag.authentication",
  });
  const res = await fetch(tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) {
    throw new Error(`token status ${res.status}: ${await res.text()}`);
  }
  const json = (await res.json()) as { access_token?: string };
  if (!json.access_token) {
    throw new Error("token response missing access_token");
  }
  return json.access_token;
}

export async function registerPermissionsLoop(opts: RegisterOptions): Promise<void> {
  const endpoint = `${opts.authBaseUrl.replace(/\/$/, "")}/v1/permissions/register`;
  let backoffMs = 1000;
  const maxBackoffMs = 5 * 60 * 1000;

  for (;;) {
    try {
      const token = await fetchServiceToken(
        opts.tokenUrl,
        opts.clientId,
        opts.clientSecret,
      );
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          service: opts.service,
          permissions: reportPermissions.map((p) => ({
            name: p.name,
            description: p.description,
          })),
        }),
      });
      if (!res.ok) {
        throw new Error(`register status ${res.status}: ${await res.text()}`);
      }
      opts.log("reports permissions registered with auth service", {
        count: reportPermissions.length,
      });
      return;
    } catch (err) {
      opts.log("reports permissions registration failed; retrying", {
        err: String(err),
        backoffMs,
      });
      await new Promise((r) => setTimeout(r, backoffMs));
      backoffMs = Math.min(backoffMs * 2, maxBackoffMs);
    }
  }
}
