import React from 'react';

import { TabKey, useUIStore } from '@/game/state/uiStore';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'story', label: 'Story' },
  { key: 'skills', label: 'Skills' },
  { key: 'inventory', label: 'Inventory' },
  { key: 'map', label: 'Map' },
  { key: 'menu', label: 'Menu' },
];

export function BottomTabs() {
  const selected = useUIStore((s) => s.selectedTab);
  const setSelected = useUIStore((s) => s.setSelectedTab);

  return (
    <nav className="container-mobile pb-[env(safe-area-inset-bottom)] px-3">
      <div className="panel flex items-stretch justify-between px-1 py-1 text-sm">
        {TABS.map((t) => {
          const active = selected === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setSelected(t.key)}
              className={
                'flex flex-1 items-center justify-center rounded-md px-2 py-2 transition-colors ' +
                (active ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-muted/30')
              }
              aria-pressed={active}
            >
              {t.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
