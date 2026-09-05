const {Router} = require('express');
const UserController = require('./apps/controllers/UserController');
const routes = new Router();

routes.post('/user', UserController.create);

routes.get('/health', (req, res) => {
    return res.send({message: 'server is on in port 3000 OK'});
});

module.exports = routes;