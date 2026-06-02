/** iag-reports permission catalogue posted to iag-authentication at startup. */
export const reportPermissions = [
  {
    name: "reports.view_report",
    description: "View report catalog and run read-only report queries",
  },
  {
    name: "reports.export_report",
    description: "Export report results (future phase)",
  },
] as const;
