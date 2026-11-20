// Auto-generated configuration for VFS Portugal Guinea AutoBot

export const config = {
  botName: "VFS Portugal Guinea",
  country: "Guinea",
  provider: "VFS Global",
  destination: "Portugal",
  loginUrl: "https://visa.vfsglobal.com/gnb/en/prt/login",
  centers: [
  "Bissau"
],
  visaCategories: [
  "Schengen",
  "Temporary Stay",
  "Residence"
],
  defaultPolling: {
    minIntervalSeconds: 30,
    maxIntervalSeconds: 60,
  },
  alerts: {
    telegram: {
      supportUser: "iqrouter",
    },
    whatsapp: {
      supportNumber: "+201200655872",
    },
  },
} as const;

export type RouteConfig = typeof config;
