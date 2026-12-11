import http from 'node:http';

const PORT = process.env.PORT || 3000;
const server = http.createServer((req, res) => {});

server.listen(PORT, () => {
  alert('Servidor on');
  console.log(`Servidor rodando na porta ${PORT}`);
});
