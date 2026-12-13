import personsControllers from '../controllers/personsControllers.js';

function personsRoutes(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (req.method === 'GET' && req.url === '/persons') {
    personsControllers.list(req, res);
  }

  if (req.method === 'POST' && req.url === '/persons') {
    personsControllers.create(req, res);
  }
}

export default personsRoutes;
