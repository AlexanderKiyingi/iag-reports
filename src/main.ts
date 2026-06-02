import { createService } from "@iag/service-core";
import { registerPermissionsLoop } from "./register-permissions.js";

const jwtIssuer = (process.env.JWT_ISSUER ?? "http://localhost:3001").replace(/\/$/, "");
const authTokenUrl =
  process.env.AUTH_TOKEN_URL?.trim() || `${jwtIssuer}/oauth/token`;
const serviceClientId = process.env.SERVICE_CLIENT_ID?.trim() || "iag-reports";
const serviceClientSecret = process.env.SERVICE_CLIENT_SECRET?.trim() ?? "";

const service = await createService({
  serviceName: "reports",
  port: 3003,
  async registerRoutes(app) {
    app.get("/v1/reports", async () => ({
      items: [],
      _note: "Report catalog — backed by data lake queries in a later phase",
    }));
  },
});

if (serviceClientSecret) {
  void registerPermissionsLoop({
    authBaseUrl: jwtIssuer,
    tokenUrl: authTokenUrl,
    clientId: serviceClientId,
    clientSecret: serviceClientSecret,
    service: "reports",
    log: (msg, meta) => service.logger.info(meta ?? {}, msg),
  });
} else {
  service.logger.warn(
    "SERVICE_CLIENT_SECRET unset — skipping reports permissions registration",
  );
}

await service.start();
