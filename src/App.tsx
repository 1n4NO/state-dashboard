import React, { useState } from 'react';
import { Breadcrumbs } from './components/Breadcrumbs';
import { Map } from './components/Map';
import { RegionDataPanel } from './components/RegionDataPanel';

const App: React.FC = () => {
  const [level, setLevel] = useState<'india' | 'assembly' | 'polling'>('india');

  const breadcrumbs = [
    { label: 'India', onClick: () => setLevel('india') },
    ...(level !== 'india' ? [{ label: 'Assembly', onClick: () => setLevel('assembly') }] : []),
    ...(level === 'polling' ? [{ label: 'Polling Station', onClick: () => setLevel('polling') }] : []),
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-sm p-4">
        <h1 className="text-2xl font-bold">State Analysis Dashboard</h1>
      </header>
      <main className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <Breadcrumbs items={breadcrumbs} />
          <Map />
        </div>
        <aside>
          <RegionDataPanel />
        </aside>
      </main>
    </div>
  );
};

export default App;
