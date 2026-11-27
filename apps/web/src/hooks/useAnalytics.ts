import { useCallback } from "react";

type EventProperties = Record<string, string | number | boolean | null>;

export const AnalyticsEvents = {
  PROJECT_CREATED: "project_created",
  PROJECT_OPENED: "project_opened",
  PROJECT_EXPORTED: "project_exported",
  TEMPLATE_USED: "template_used",
} as const;

export function useAnalytics() {
  const track = useCallback((_event: string, _properties?: EventProperties) => {}, []);
  const identify = useCallback((_userId: string, _properties?: EventProperties) => {}, []);

  return { track, identify, isEnabled: false };
}
