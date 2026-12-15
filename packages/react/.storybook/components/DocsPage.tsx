import { ReactNode } from 'react';

import { Controls, Description, Primary, Stories, Subtitle, Title, useOf } from '@storybook/addon-docs/blocks';

import { DocsTabs } from './DocsTabs';

import { MDXBadges } from 'storybook-addon-tag-badges/manager-helpers';

interface DocsPageProps {
  children?: ReactNode;
}

export const DocsPage = ({ children }: DocsPageProps) => {
  const resolved = useOf('meta', ['meta']);
  const references =
    resolved.type === 'meta' ? (resolved.preparedMeta.parameters?.references as string[] | undefined) : undefined;

  return (
    <>
      <div className="sb-docs-page__title sb-unstyled">
        <Title />
        <MDXBadges />
      </div>
      <Subtitle />
      <DocsTabs key={references?.join('|')} references={references}>
        <Description />
        <Primary />
        <Controls />
        <Stories includePrimary={false} />
        {children}
      </DocsTabs>
    </>
  );
};
