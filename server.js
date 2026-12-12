import http from 'node:http';
import routes from './app/routes/routes.js';

const PORT = process.env.PORT ?? 3000;
const server = http.createServer((req, res) => {
  routes(req, res);
});

server.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
