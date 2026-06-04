# iag-reports

Reporting and scheduled exports for the IAG platform.

| Field | Value |
|-------|-------|
| **Port** | `3003` |
| **Gateway prefix** | `/api/v1/reports` |
| **Status** | Scaffold |
| **Remote** | [iag-reports](https://github.com/AlexanderKiyingi/iag-reports) |

## Role

Central **report generation** service: register report definitions, run queries against authorized data sources, and deliver PDF/CSV via notifications or download URLs. Consumes platform JWT; registers `reports.*` permissions with authentication at boot.

## Quick start

```bash
cd shared/services/reports
pnpm install
cp config/.env.example .env
pnpm dev
curl http://localhost:3003/health
```

Registry: [`subrepos.json`](../../../subrepos.json)
