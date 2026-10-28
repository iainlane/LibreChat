import { isAgentsEndpoint } from 'librechat-data-provider';
import { useGetAgentByIdQuery } from '~/data-provider';
import { useChatContext } from '~/Providers';

/** The model that will answer the next message, or undefined until a saved Agent has loaded. */
export default function useSelectedModel(): string | undefined {
  const { conversation } = useChatContext();
  const isAgent = isAgentsEndpoint(conversation?.endpoint);
  const { data: agent } = useGetAgentByIdQuery(isAgent ? conversation?.agent_id : undefined);

  return (isAgent ? agent?.model : conversation?.model) ?? undefined;
}
