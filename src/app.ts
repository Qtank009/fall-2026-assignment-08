import express, { Request } from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

// Returns [a, b] as numbers, or null if either is missing, empty, or not a finite number
function parseOperands(query: Request['query']): [number, number] | null {
  const { a, b } = query;

  if (typeof a !== 'string' || typeof b !== 'string') return null;
  if (a.trim() === '' || b.trim() === '') return null;

  const x = Number(a);
  const y = Number(b);

  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;

  return [x, y];
}

app.get('/api/v1/add', function (req, res) {
  const operands = parseOperands(req.query);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  const [a, b] = operands;
  res.status(200).json({ result: a + b });
});

app.get('/api/v1/subtract', function (req, res) {
  const operands = parseOperands(req.query);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  const [a, b] = operands;
  res.status(200).json({ result: a - b });
});

app.get('/api/v1/multiply', function (req, res) {
  const operands = parseOperands(req.query);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  const [a, b] = operands;
  res.status(200).json({ result: a * b });
});

app.get('/api/v1/divide', function (req, res) {
  const operands = parseOperands(req.query);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  const [a, b] = operands;
  if (b === 0) {
    res.status(400).json({ error: 'Division by zero' });
    return;
  }
  res.status(200).json({ result: a / b });
});