import persons from '../data/data.js';

class PersonsControllers {
  list(req, res) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(persons));
  }

  getByid(req, res) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    console.log('GET :: /persons/:id :: GETBYID');
  }

  create(req, res) {
    console.log('POST :: /persons :: CREATE');
  }

  update(req, res) {
    console.log('PUT :: /persons/:id :: UPDATE');
  }

  remove(req, res) {
    console.log('DELETE :: /persons :: REMOVE');
  }
}

export default new PersonsControllers();
