import React from 'react';

export function TopStatusBar() {
  return (
    <header className="container-mobile mt-2 px-3">
      <div className="panel flex items-center justify-between px-3 py-2 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-primary font-semibold">Lv 1</span>
          <span className="text-muted-foreground">•</span>
          <span>Health 100/100</span>
          <span className="text-muted-foreground">•</span>
          <span>Qi 50/50</span>
        </div>
        <div className="text-right">
          <span>Silver 0</span>
        </div>
      </div>
    </header>
  );
}
