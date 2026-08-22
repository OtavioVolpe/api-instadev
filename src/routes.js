const {Router} = require('express');

const routes = new Router();

routes.get('/health', (req, res) => {
    return res.send({message: 'server is on in port 3000 OK'});
});

module.exports = routes;