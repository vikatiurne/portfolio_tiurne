export type ErpModuleId = "warehouse" | "procurement" | "finance" | "reports";

export type ErpArchitectureId = "columns" | "roles" | "drawer";

export const erpModules: {
  id: ErpModuleId;
  accent: "blue" | "violet" | "emerald" | "amber";
}[] = [
  { id: "warehouse", accent: "blue" },
  { id: "procurement", accent: "violet" },
  { id: "finance", accent: "emerald" },
  { id: "reports", accent: "amber" },
];

export const erpArchitecture: {
  id: ErpArchitectureId;
  value: string;
  accent: "blue" | "violet" | "emerald";
}[] = [
  { id: "columns", value: "7", accent: "blue" },
  { id: "roles", value: "4", accent: "violet" },
  { id: "drawer", value: "65%", accent: "emerald" },
];
