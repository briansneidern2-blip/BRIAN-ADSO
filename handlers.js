function inicio(res) {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Servidor activo');
}

function saludo(res) {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hola ADSO 3146019');
}

const productos = [
  { id: 1, nombre: 'Mouse', precio: 30000 },
  { id: 2, nombre: 'Teclado', precio: 80000 },
  { id: 3, nombre: 'Monitor', precio: 700000 },
  { id: 4, nombre: 'CPU', precio: 1500000 },
  { id: 5, nombre: 'Laptop', precio: 2500000 },
  { id: 6, nombre: 'Impresora', precio: 500000 },
  { id: 7, nombre: 'Webcam', precio: 120000 },
  { id: 8, nombre: 'Microfono', precio: 150000 },
  { id: 9, nombre: 'Parlantes', precio: 200000 },
  { id: 10, nombre: 'Disco Duro', precio: 300000 },
  { id: 11, nombre: 'USB 32GB', precio: 40000 },
  { id: 12, nombre: 'Silla Gamer', precio: 900000 },
  { id: 13, nombre: 'Router', precio: 180000 },
  { id: 14, nombre: 'Tablet', precio: 1100000 },
  { id: 15, nombre: 'Celular', precio: 2000000 },
  { id: 16, nombre: 'Teclado Mecanico', precio: 250000 },
  { id: 17, nombre: 'Mouse Gamer', precio: 150000 },
  { id: 18, nombre: 'Camara', precio: 1300000 },
  { id: 19, nombre: 'Smartwatch', precio: 600000 },
  { id: 20, nombre: 'Proyector', precio: 1700000 },
  { id: 21, nombre: 'Audifonos', precio: 180000 },
  { id: 22, nombre: 'Memoria RAM', precio: 350000 },
  { id: 23, nombre: 'SSD', precio: 450000 },
  { id: 24, nombre: 'Tarjeta Grafica', precio: 2200000 },
  { id: 25, nombre: 'Power Bank', precio: 90000 }
];

const clientes = [
  { id: 1, nombre: 'Juan Perez', email: 'juan@gmail.com' },
  { id: 2, nombre: 'Maria Gomez', email: 'maria@gmail.com' },
  { id: 3, nombre: 'Carlos Ruiz', email: 'carlos@gmail.com' },
  { id: 4, nombre: 'Laura Torres', email: 'laura@gmail.com' },
  { id: 5, nombre: 'Andres Lopez', email: 'andres@gmail.com' },
  { id: 6, nombre: 'Sofia Ramirez', email: 'sofia@gmail.com' },
  { id: 7, nombre: 'Miguel Castro', email: 'miguel@gmail.com' },
  { id: 8, nombre: 'Camila Vargas', email: 'camila@gmail.com' },
  { id: 9, nombre: 'Daniel Rojas', email: 'daniel@gmail.com' },
  { id: 10, nombre: 'Valentina Diaz', email: 'valentina@gmail.com' },
  { id: 11, nombre: 'Sebastian Morales', email: 'sebastian@gmail.com' },
  { id: 12, nombre: 'Natalia Herrera', email: 'natalia@gmail.com' },
  { id: 13, nombre: 'David Ortiz', email: 'david@gmail.com' },
  { id: 14, nombre: 'Paula Jimenez', email: 'paula@gmail.com' },
  { id: 15, nombre: 'Jorge Medina', email: 'jorge@gmail.com' },
  { id: 16, nombre: 'Lucia Peña', email: 'lucia@gmail.com' },
  { id: 17, nombre: 'Mateo Silva', email: 'mateo@gmail.com' },
  { id: 18, nombre: 'Isabella Nuñez', email: 'isabella@gmail.com' },
  { id: 19, nombre: 'Samuel Leon', email: 'samuel@gmail.com' },
  { id: 20, nombre: 'Gabriela Cruz', email: 'gabriela@gmail.com' },
  { id: 21, nombre: 'Felipe Santos', email: 'felipe@gmail.com' },
  { id: 22, nombre: 'Juliana Pardo', email: 'juliana@gmail.com' },
  { id: 23, nombre: 'Tomas Vega', email: 'tomas@gmail.com' },
  { id: 24, nombre: 'Sara Molina', email: 'sara@gmail.com' },
  { id: 25, nombre: 'Kevin Rincon', email: 'kevin@gmail.com' }
];


const nav = `
  <nav style="margin-bottom: 20px;">
    <a href="/"><button>Inicio</button></a>
    <a href="/saludo"><button>Saludo</button></a>
    <a href="/productos"><button>Productos</button></a>
    <a href="/clientes"><button>Clientes</button></a>
    <a href="/contacto"><button>Contacto</button></a>
  </nav>
`;


function inicio(res) {
  const html = `
  <html>
  <head>
    <style>
      body { font-family: 'Segoe UI'; background: #1a1a2e; color: white; text-align: center; padding: 50px; }
      .container { background: #16213e; padding: 30px; border-radius: 15px; box-shadow: 0 0 20px rgba(0,0,0,0.5); }
      button { padding: 10px 20px; cursor: pointer; background: #e94560; border: none; color: white; border-radius: 5px; margin: 5px; }
      button:hover { background: #ff2e63; }
    </style>
  </head>
  <body>
    <div class="container">
      <h1>BIENVENIDO A NEW ERA B</h1>
      ${nav}
    </div>
  </body>
  </html>`;
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
}


function saludo(res) {
  const html = `
  <html>
  <head>
    <style>
      body { font-family: Arial; background: #edf5e1; color: #05386b; text-align: center; padding: 50px; }
      .card { background: #5cdb95; display: inline-block; padding: 40px; border-radius: 20px; border: 3px solid #379683; }
      button { background: #05386b; color: white; border: none; padding: 10px; border-radius: 5px; }
    </style>
  </head>
  <body>
    ${nav}
    <div class="card">
      <h1> Hola ADSO 3146019 </h1>
    </div>
  </body>
  </html>`;
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
}


function productosVista(res) {
  let html = `
  <html>
  <head>
    <style>
      body { font-family: Arial; background: #fffbe6; text-align: center; color: #333; }
      table { margin: auto; border-collapse: collapse; width: 80%; background: white; border: 2px solid #fadb14; }
      th { background: #fadb14; color: black; padding: 15px; }
      td { padding: 10px; border: 1px solid #fff1b8; }
      button { background: #faad14; border: none; padding: 10px; margin: 5px; cursor: pointer; }
    </style>
  </head>
  <body>
    ${nav}
    <h1>Inventario de Productos</h1>
    <table>
      <tr><th>ID</th><th>Nombre</th><th>Precio</th></tr>`;

  productos.forEach(p => {
    html += `<tr><td>${p.id}</td><td><a href="/producto?id=${p.id}">${p.nombre}</a></td><td>$${p.precio}</td></tr>`;
  });

  html += `</table></body></html>`;
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
}


function listarClientes(res) {
  const html = `
  <html>
  <head>
    <style>
      body { font-family: 'Verdana'; background: #f3e5f5; text-align: center; color: #4a148c; }
      .user-list { list-style: none; padding: 0; }
      .user-item { background: #ce93d8; margin: 10px auto; width: 50%; padding: 15px; border-radius: 8px; color: white; }
      button { background: #7b1fa2; color: white; border: none; padding: 10px; border-radius: 5px; }
    </style>
  </head>
  <body>
    ${nav}
    <h1>Directorio de Clientes</h1>
    <div class="user-list">
      ${clientes.map(c => `<div class="user-item"><strong>${c.nombre}</strong> - ${c.email}</div>`).join('')}
    </div>
  </body>
  </html>`;
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
}


function contacto(res) {
  const html = `
  <html>
  <head>
    <style>
      body { font-family: sans-serif; background: #fff0f0; text-align: center; }
      .contact-box { border: 5px dashed #ff4d4f; display: inline-block; padding: 30px; background: white; margin-top: 50px; }
      h1 { color: #cf1322; }
      button { background: #ff4d4f; color: white; border: none; padding: 10px; border-radius: 5px; }
    </style>
  </head>
  <body>
    ${nav}
    <div class="contact-box">
      <h1>Contacto NEW ERA B</h1>
      <p> Direccion: Avenida Principal #123</p>
      <p> Email: <strong>soporte@tienda.com</strong></p>
      <p> Telefono: 3001234567</p>
    </div>
  </body>
  </html>`;
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
}


function producto(res, query) {
  const id = parseInt(query.id);
  const prod = productos.find(p => p.id === id);
  if (!prod) {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>Producto no encontrado</h1>');
    return;
  }
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(prod));
}

function clientePorId(res, query) {
  const id = parseInt(query.id);
  const cliente = clientes.find(c => c.id === id);
  if (!cliente) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Cliente no encontrado' }));
    return;
  }
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(cliente));
}

module.exports = {
  inicio,
  saludo,
  productos: productosVista,
  producto,
  listarClientes,
  clientePorId,
  contacto
};