import { useQuery } from "@tanstack/react-query";
import { experimentalSettingsQueryOptions } from "@/lib/experimental-settings-query";

/** Default-off setup gate for Microsoft Foundry / Azure Foundry UI surfaces. */
export function useAzureFoundryEnabled() {
  const query = useQuery(experimentalSettingsQueryOptions);
  return {
    enabled: query.data?.enableAzureFoundry === true,
    loaded: query.isFetched,
  };
}
