import { instanceSettingsApi } from "@/api/instanceSettings";
import { LIVE_EVENT_FREE_STALE_TIME_MS } from "@/lib/live-reconcile";
import { queryKeys } from "@/lib/queryKeys";

export const EXPERIMENTAL_SETTINGS_STALE_TIME_MS = LIVE_EVENT_FREE_STALE_TIME_MS;

export const experimentalSettingsQueryOptions = {
  queryKey: queryKeys.instance.experimentalSettings,
  queryFn: () => instanceSettingsApi.getExperimental(),
  staleTime: EXPERIMENTAL_SETTINGS_STALE_TIME_MS,
  refetchOnWindowFocus: false,
} as const;
