const http = require('http');
const url = require('url');

function iniciar(route, handle) {
    function onRequest(req, res) {
        const parsedUrl = url.parse(req.url, true);
        const pathname = parsedUrl.pathname;
        const query = parsedUrl.query;

        route(pathname, handle, res, query);
    }

  http.createServer(onRequest).listen(3000);
  console.log('Servidor activo en http://localhost:3000');
}

module.exports = { iniciar };
