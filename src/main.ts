import { createService } from "@iag/service-core";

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

await service.start();
