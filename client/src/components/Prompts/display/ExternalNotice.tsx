import { Alert } from '@librechat/client';
import type { TPromptGroup } from 'librechat-data-provider';
import { useLocalize } from '~/hooks';

/** Tells a reader where to edit a prompt whose content LibreChat does not own. */
export default function ExternalNotice({ group }: { group: TPromptGroup }) {
  const localize = useLocalize();
  return (
    <Alert variant="warning">
      <p role="note" className="text-sm">
        {group.source === 'config'
          ? localize('com_ui_prompt_config_read_only')
          : localize('com_ui_prompt_langfuse_read_only', { 0: group.sourcePromptName ?? '' })}
      </p>
    </Alert>
  );
}
