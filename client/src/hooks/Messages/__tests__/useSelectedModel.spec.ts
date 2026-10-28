import { renderHook } from '@testing-library/react';
import { EModelEndpoint } from 'librechat-data-provider';
import { useGetAgentByIdQuery } from '~/data-provider';
import useSelectedModel from '../useSelectedModel';
import { useChatContext } from '~/Providers';

jest.mock('~/Providers', () => ({ useChatContext: jest.fn() }));
jest.mock('~/data-provider', () => ({ useGetAgentByIdQuery: jest.fn() }));

const mockUseChatContext = useChatContext as jest.Mock;
const mockUseGetAgentByIdQuery = useGetAgentByIdQuery as jest.Mock;

const agents = EModelEndpoint.agents;

describe('useSelectedModel', () => {
  it.each([
    {
      name: 'an ordinary chat',
      conversation: { endpoint: 'OpenRouter', model: 'chat-model' },
      agent: undefined,
      expected: 'chat-model',
    },
    {
      name: 'a saved Agent, ignoring a model left from an earlier endpoint',
      conversation: { endpoint: agents, agent_id: 'agent_saved', model: 'stale-model' },
      agent: { model: 'agent-model' },
      expected: 'agent-model',
    },
    {
      name: 'a saved Agent that has not loaded',
      conversation: { endpoint: agents, agent_id: 'agent_saved', model: 'stale-model' },
      agent: undefined,
      expected: undefined,
    },
    { name: 'no conversation', conversation: null, agent: undefined, expected: undefined },
  ])('returns $expected for $name', ({ conversation, agent, expected }) => {
    mockUseChatContext.mockReturnValue({ conversation });
    mockUseGetAgentByIdQuery.mockReturnValue({ data: agent });

    expect(renderHook(useSelectedModel).result.current).toBe(expected);
  });
});
