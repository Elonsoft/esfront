// @vitest-environment node

import { renderToString } from 'react-dom/server';

import { describe, it } from 'vitest';

import { AutocompleteMenu } from './AutocompleteMenu';

describe('AutocompleteMenu', () => {
  it('renders on the server without a document', () => {
    renderToString(
      <AutocompleteMenu<string>
        anchorEl={null}
        getOptionLabel={(option) => option}
        getOptionValue={(option) => option}
        multiple={false}
        open={false}
        options={['a']}
        value="a"
      />
    );
  });
});
