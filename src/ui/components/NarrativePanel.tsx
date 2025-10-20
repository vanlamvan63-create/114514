import React from 'react';

export function NarrativePanel() {
  return (
    <main className="container-mobile flex-1 px-3 py-3">
      <div className="panel h-full min-h-[320px] px-4 py-4">
        <p className="mb-3 text-sm text-muted-foreground">Narrative</p>
        <div className="space-y-3 overflow-y-auto pr-1">
          <p>
            A cool breeze sweeps across the bamboo grove. In the distance, a bell tolls from a
            mountain temple.
          </p>
          <p>
            You are an unknown disciple, armed with little more than determination. Your journey in
            the Jianghu begins here.
          </p>
          <p className="text-muted-foreground">Tap on tabs below to explore (placeholders).</p>
        </div>
      </div>
    </main>
  );
}
