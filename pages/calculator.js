export async function getServerSideProps(context) {
  const { a, b, operation } = context.query;

  const numA = parseFloat(a);
  const numB = parseFloat(b);
  let result = null;
  let error = null;

  if (isNaN(numA) || isNaN(numB)) {
    error = 'Ungültige Eingabe: Bitte zwei Zahlen eingeben.';
  } else {
    switch (operation) {
      case 'add':
        result = numA + numB;
        break;
      case 'subtract':
        result = numA - numB;
        break;
      case 'multiply':
        result = numA * numB;
        break;
      case 'divide':
        if (numB === 0) {
          error = 'Division durch 0 ist nicht erlaubt.';
        } else {
          result = numA / numB;
        }
        break;
      default:
        error = 'Ungültige Operation.';
    }
  }

  return {
    props: {
      a: isNaN(numA) ? null : numA,
      b: isNaN(numB) ? null : numB,
      operation: operation || null,
      result,
      error,
    },
  };
}

export default function CalculatorPage({ a, b, operation, result, error }) {
  return (
    <div style={{ padding: '20px' }}>
      <h1>SSR-Taschenrechner</h1>
      {error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <div>
          <p>
            <strong>{a}</strong> {operation} <strong>{b}</strong> ={' '}
            <strong>{result}</strong>
          </p>
        </div>
      )}
    </div>
  );
}
