import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Home() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [operation, setOperation] = useState('add');
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push(`/calculator?a=${a}&b=${b}&operation=${operation}`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Taschenrechner</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Zahl A"
          value={a}
          onChange={(e) => setA(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Zahl B"
          value={b}
          onChange={(e) => setB(e.target.value)}
          required
          style={{ marginLeft: '10px' }}
        />
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
          style={{ marginLeft: '10px' }}
        >
          <option value="add">Addieren</option>
          <option value="subtract">Subtrahieren</option>
          <option value="multiply">Multiplizieren</option>
          <option value="divide">Dividieren</option>
        </select>
        <button type="submit" style={{ marginLeft: '10px' }}>
          Berechnen
        </button>
      </form>
    </div>
  );
}
