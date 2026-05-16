import '../config/env.js';
import http from 'http';
import fs from 'fs/promises';
import path from 'path';
import { routerAuth } from './routes/authRoutes.js';
import { routerReservations } from './routes/reservationRoutes.js';
import { openApiSpec, renderSwaggerHtml } from './docs/swagger.js';
import { envoyerJson } from './utils/reponseHttp.js';
import logger from '../ressources/logger.js';

const PORT = process.env.PORT || 3002;
const frontendDir = path.resolve('frontend1');

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

function ajouterCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

async function servirFichierStatique(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const requestedPath = url.pathname === '/' ? '/index.html' : url.pathname;
  const filePath = path.resolve(frontendDir, `.${requestedPath}`);

  if (!filePath.startsWith(frontendDir)) {
    res.writeHead(403);
    return res.end('Acces interdit');
  }

  try {
    const content = await fs.readFile(filePath);
    const contentType = contentTypes[path.extname(filePath)] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    return res.end(content);
  } catch (error) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Page introuvable');
  }
}

const server = http.createServer(async (req, res) => {
  ajouterCors(res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.url === '/api/health') {
    return envoyerJson(res, 200, { status: 'ok' });
  }

  if (req.method === 'GET' && (req.url === '/api/docs' || req.url === '/api/docs/')) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(renderSwaggerHtml());
  }

  if (req.method === 'GET' && req.url === '/api/docs/openapi.json') {
    return envoyerJson(res, 200, openApiSpec);
  }

  if (req.url.startsWith('/api/auth/')) {
    return routerAuth(req, res);
  }

  if (req.url.startsWith('/api/reservations')) {
    return routerReservations(req, res);
  }

  if (req.method === 'GET') {
    return servirFichierStatique(req, res);
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  return res.end('Route introuvable');
});

server.listen(PORT, () => {
  logger.info({ port: PORT }, 'Backend1 démarré');
});
