import personsControllers from '../controllers/personsControllers.js';

function personsRoutes(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'GET' && req.url === '/persons') {
    personsControllers.list(req, res);
  }

  if (req.method === 'POST' && req.url === '/persons') {
    personsControllers.create(req, res);
  }

  const pathname = url.pathname;
  const getId = pathname.split('/');
  const id = Number(getId[2]);

  if (req.method === 'GET' && req.url === `/persons/${id}`) {
    personsControllers.getByid(req, res, id);
  }

  if (req.method === 'DELETE' && req.url === `/persons/${id}`) {
    console.log('CHEGOU NA ROTA');
    personsControllers.remove(req, res, id);
  }
}

export default personsRoutes;
