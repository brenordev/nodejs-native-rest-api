import persons from '../data/data.js';

class PersonsControllers {
  list(req, res) {
    try {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(persons));
    } catch (error) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'NOT_FOUND' }));
    }
  }

  getByid(req, res) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    console.log('GET :: /persons/:id :: GETBYID');
  }

  create(req, res) {
    console.log('POST :: /persons :: CREATE');
    const bodyParts = [];

    req.on('data', (buffer) => {
      bodyParts.push(buffer);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(bodyParts).toString();
        const body = JSON.parse(raw);
        persons.push(body);

        res.writeHead(201, 'Ok', { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(body));
      } catch (error) {
        res.writeHead(400, 'Error', { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'INVALID_JSON' }));
      }
    });
  }

  update(req, res) {
    console.log('PUT :: /persons/:id :: UPDATE');
  }

  remove(req, res) {
    console.log('DELETE :: /persons :: REMOVE');
  }
}

export default new PersonsControllers();
