import express from 'express';
import dotenv from 'dotenv';

dotenv.config({ path: './.env' });

const app = express();

const PORT: number = Number(process.env.PORT) || 4000;

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    message: 'Hello from Node.js + TypeScript!',
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
