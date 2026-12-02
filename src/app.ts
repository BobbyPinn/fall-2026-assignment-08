import express, { Request } from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

// Reads `a` and `b` from the query string and converts them to numbers.
// Returns null if either one is missing, empty, or not a valid finite number.
function parseOperands(req: Request): { a: number; b: number } | null {
  const { a, b } = req.query;

  // Missing params are undefined; repeated params (?a=1&a=2) are arrays.
  if (typeof a !== 'string' || typeof b !== 'string') return null;

  // Number('') is 0, so reject empty / whitespace-only values explicitly.
  if (a.trim() === '' || b.trim() === '') return null;

  const numA = Number(a);
  const numB = Number(b);

  // Rejects NaN (e.g. "foo") and Infinity.
  if (!Number.isFinite(numA) || !Number.isFinite(numB)) return null;

  return { a: numA, b: numB };
}

app.get('/api/v1/add', function (req, res) {
  const operands = parseOperands(req);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.json({ result: operands.a + operands.b });
});

app.get('/api/v1/subtract', function (req, res) {
  const operands = parseOperands(req);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.json({ result: operands.a - operands.b });
});

app.get('/api/v1/multiply', function (req, res) {
  const operands = parseOperands(req);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.json({ result: operands.a * operands.b });
});

app.get('/api/v1/divide', function (req, res) {
  const operands = parseOperands(req);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  if (operands.b === 0) {
    res.status(400).json({ error: 'Division by zero' });
    return;
  }
  res.json({ result: operands.a / operands.b });
});
