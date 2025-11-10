import React, { useEffect, useState } from 'react';

const BasicUseEffectExample: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  const [name, setName] = useState<string>('');

  // useEffect tanpa dependencies (berjalan setiap render)
  useEffect(() => {
    console.log('Component rendered - Basic Effect');
  });

  // useEffect dengan empty dependencies (berjalan sekali saat mount)
  useEffect(() => {
    console.log('Component mounted - Run once');
  }, []);

  // useEffect dengan dependencies (berjalan ketika count berubah)
  useEffect(() => {
    console.log(`Count changed to: ${count}`);
    document.title = `Count: ${count}`;
  }, [count]);

  // useEffect dengan dependencies (berjalan ketika name berubah)
  useEffect(() => {
    if (name) {
      console.log(`Name changed to: ${name}`);
    }
  }, [name]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Basic useEffect Example</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <h2>Counter: {count}</h2>
        <button 
          onClick={() => setCount(count + 1)}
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
          onClick={() => setCount(count - 1)}
          style={{ 
            padding: '10px 20px', 
            margin: '5px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Decrement
        </button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h2>Name Input</h2>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          style={{
            padding: '10px',
            border: '1px solid #ccc',
            borderRadius: '5px',
            width: '200px'
          }}
        />
        {name && <p style={{ marginTop: '10px' }}>Hello, {name}!</p>}
      </div>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
        <p><strong>Check console to see useEffect logs</strong></p>
        <p>• Basic effect runs on every render</p>
        <p>• Mount effect runs only once</p>
        <p>• Count effect runs when count changes</p>
        <p>• Name effect runs when name changes</p>
      </div>
    </div>
  );
};

export default BasicUseEffectExample;