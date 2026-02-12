const server = require('./server');
const router = require('./router');
const handlers = require('./handlers');

const handle = {
  '/': handlers.inicio,
  '/saludo': handlers.saludo,
  '/productos': handlers.productos,
  '/producto': handlers.producto,
  '/clientes': handlers.listarClientes,
  '/cliente': handlers.clientePorId,
  '/contacto': handlers.contacto
};

server.iniciar(router.route, handle);