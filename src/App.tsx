import React from 'react';

import { BottomTabs } from '@/ui/components/BottomTabs';
import { NarrativePanel } from '@/ui/components/NarrativePanel';
import { TopStatusBar } from '@/ui/components/TopStatusBar';

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <TopStatusBar />
      <NarrativePanel />
      <BottomTabs />
    </div>
  );
}

export default App;
