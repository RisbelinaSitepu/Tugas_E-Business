import { useEffect, useState } from 'react';

// Custom Hook
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [key, value]);

  return [value, setValue] as const;
}

// Main Component menggunakan Custom Hook
const LocalStorageExample: React.FC = () => {
  const [name, setName] = useLocalStorage<string>('userName', '');
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');
  const [counter, setCounter] = useLocalStorage<number>('counter', 0);

  const containerStyle: React.CSSProperties = {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: theme === 'dark' ? '#333' : '#fff',
    color: theme === 'dark' ? '#fff' : '#333',
    minHeight: '100vh',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={containerStyle}>
      <h1>LocalStorage with Custom Hook</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <h2>User Preferences</h2>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Your Name:
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            style={{
              padding: '8px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              width: '200px',
              backgroundColor: theme === 'dark' ? '#555' : '#fff',
              color: theme === 'dark' ? '#fff' : '#333'
            }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Theme:
          </label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as 'light' | 'dark')}
            style={{
              padding: '8px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              backgroundColor: theme === 'dark' ? '#555' : '#fff',
              color: theme === 'dark' ? '#fff' : '#333'
            }}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h2>Counter: {counter}</h2>
        <button 
          onClick={() => setCounter(counter + 1)}
          style={{ 
            padding: '10px 20px', 
            margin: '5px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Increment
        </button>
        <button 
          onClick={() => setCounter(0)}
          style={{ 
            padding: '10px 20px', 
            margin: '5px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Reset
        </button>
      </div>

      <div style={{ 
        marginTop: '30px', 
        padding: '15px', 
        backgroundColor: theme === 'dark' ? '#444' : '#f8f9fa', 
        borderRadius: '5px',
        color: theme === 'dark' ? '#fff' : '#333'
      }}>
        <h3>How it works:</h3>
        <ul>
          <li>Custom hook useLocalStorage manages state and localStorage synchronization</li>
          <li>useEffect automatically saves to localStorage when value changes</li>
          <li>Data persists even after page refresh</li>
          <li>Try refreshing the page to see persistence</li>
        </ul>
      </div>
    </div>
  );
};

export default LocalStorageExample;