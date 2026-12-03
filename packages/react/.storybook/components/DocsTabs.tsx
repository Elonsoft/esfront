/// <reference types="vite/client" />
/* eslint-disable react-hooks/static-components -- API MDX modules are stable lazy components selected by reference. */
import { Children, ComponentType, lazy, ReactNode, Suspense, useId, useState } from 'react';

import './DocsTabs.scss';

type ApiModule = {
  default: ComponentType;
};

const apiModules = import.meta.glob(['../../src/components/**/*.api.mdx', '../../src/hooks/**/*.api.mdx']) as Record<
  string,
  () => Promise<ApiModule>
>;

const apiComponents = new Map(
  Object.entries(apiModules).map(([path, load]) => {
    const reference = path.slice(path.lastIndexOf('/') + 1).replace(/\.api\.mdx$/, '');

    return [reference, lazy(load)] as const;
  })
);

const emptyReferences: string[] = [];

interface ApiPanelProps {
  labelledBy?: string;
  onSelectReference: (reference: string) => void;
  panelId: string;
  references: string[];
  selectedReference?: string;
}

const ApiPanel = ({ labelledBy, onSelectReference, panelId, references, selectedReference }: ApiPanelProps) => {
  const Component = selectedReference ? apiComponents.get(selectedReference) : undefined;

  return (
    <div aria-labelledby={labelledBy} id={panelId} role={labelledBy ? 'tabpanel' : undefined}>
      {references.length > 1 && (
        <div aria-label="API sections" className="sb-docs-tabs__references" role="group">
          {references.map((reference) => (
            <button
              key={reference}
              aria-pressed={reference === selectedReference}
              className="sb-docs-tabs__reference"
              type="button"
              onClick={() => onSelectReference(reference)}
            >
              {reference}
            </button>
          ))}
        </div>
      )}
      <Suspense fallback={<p className="sb-docs-tabs__loading">Loading API…</p>}>
        {Component ? <Component /> : null}
      </Suspense>
    </div>
  );
};

interface DocsTabsProps {
  children?: ReactNode;
  references?: string[];
}

export const DocsTabs = ({ children, references = emptyReferences }: DocsTabsProps) => {
  const apiReferences = references.filter((reference) => apiComponents.has(reference));
  const firstReference = apiReferences[0];
  const hasDocs = Children.count(children) > 0;
  const hasApi = apiReferences.length > 0;
  const [tab, setTab] = useState<'docs' | 'api'>('docs');
  const [reference, setReference] = useState<string | undefined>(firstReference);
  const id = useId();
  const activeReference = reference && apiReferences.includes(reference) ? reference : firstReference;

  if (!hasDocs && !hasApi) {
    return null;
  }

  if (!hasApi) {
    return <>{children}</>;
  }

  if (!hasDocs) {
    return (
      <ApiPanel
        panelId={`${id}-api`}
        references={apiReferences}
        selectedReference={activeReference}
        onSelectReference={setReference}
      />
    );
  }

  return (
    <div className="sb-docs-tabs">
      <div aria-label="Documentation sections" className="sb-docs-tabs__list" role="tablist">
        <button
          aria-controls={`${id}-docs`}
          aria-selected={tab === 'docs'}
          className="sb-docs-tabs__tab"
          id={`${id}-docs-tab`}
          role="tab"
          type="button"
          onClick={() => setTab('docs')}
        >
          DOCS
        </button>
        <button
          aria-controls={`${id}-api`}
          aria-selected={tab === 'api'}
          className="sb-docs-tabs__tab"
          id={`${id}-api-tab`}
          role="tab"
          type="button"
          onClick={() => setTab('api')}
        >
          API
        </button>
      </div>
      {tab === 'docs' ? (
        <div aria-labelledby={`${id}-docs-tab`} id={`${id}-docs`} role="tabpanel">
          {children}
        </div>
      ) : (
        <ApiPanel
          labelledBy={`${id}-api-tab`}
          panelId={`${id}-api`}
          references={apiReferences}
          selectedReference={activeReference}
          onSelectReference={setReference}
        />
      )}
    </div>
  );
};
