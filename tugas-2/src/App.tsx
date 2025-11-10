import React, { useState } from 'react';
import BasicUseEffectExample from './BasicUseEffectExample';
import TimerWithCleanup from './TimerWithCleanup';
import DataFetchingExample from './DataFetchingExample';
import LocalStorageExample from './LocalStorageExample';

type ExampleType = 'basic' | 'timer' | 'fetch' | 'storage';

const App: React.FC = () => {
  const [currentExample, setCurrentExample] = useState<ExampleType>('basic');

  const renderExample = () => {
    switch (currentExample) {
      case 'basic':
        return <BasicUseEffectExample />;
      case 'timer':
        return <TimerWithCleanup />;
      case 'fetch':
        return <DataFetchingExample />;
      case 'storage':
        return <LocalStorageExample />;
      default:
        return <BasicUseEffectExample />;
    }
  };

  return (
    <div>
      <nav style={{
        padding: '15px',
        backgroundColor: '#f8f9fa',
        borderBottom: '1px solid #dee2e6',
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap'
      }}>
        <button
          onClick={() => setCurrentExample('basic')}
          style={{
            padding: '10px 15px',
            backgroundColor: currentExample === 'basic' ? '#007bff' : '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Basic useEffect
        </button>
        <button
          onClick={() => setCurrentExample('timer')}
          style={{
            padding: '10px 15px',
            backgroundColor: currentExample === 'timer' ? '#007bff' : '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Timer with Cleanup
        </button>
        <button
          onClick={() => setCurrentExample('fetch')}
          style={{
            padding: '10px 15px',
            backgroundColor: currentExample === 'fetch' ? '#007bff' : '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Data Fetching
        </button>
        <button
          onClick={() => setCurrentExample('storage')}
          style={{
            padding: '10px 15px',
            backgroundColor: currentExample === 'storage' ? '#007bff' : '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          LocalStorage Hook
        </button>
      </nav>

      <main>
        {renderExample()}
      </main>
    </div>
  );
};

export default App;