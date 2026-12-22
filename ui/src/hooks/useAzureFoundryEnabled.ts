import { useQuery } from "@tanstack/react-query";
import { instanceSettingsApi } from "@/api/instanceSettings";
import { queryKeys } from "@/lib/queryKeys";

/** Default-off setup gate for Microsoft Foundry / Azure Foundry UI surfaces. */
export function useAzureFoundryEnabled() {
  const query = useQuery({
    queryKey: queryKeys.instance.experimentalSettings,
    queryFn: () => instanceSettingsApi.getExperimental(),
  });
  return {
    enabled: query.data?.enableAzureFoundry === true,
    loaded: query.isFetched,
  };
}
