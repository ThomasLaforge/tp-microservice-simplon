import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();

app.use('/musics', createProxyMiddleware({
  target: 'http://music-service:3000',
  changeOrigin: true
}));

app.use('/games', createProxyMiddleware({
  target: 'http://game-service:2500',
  changeOrigin: true
}));

app.listen(3002, '0.0.0.0', () => {
  console.log('Gateway listening on port 3002');
  console.log('Proxying /musics to http://music-service:3000');
});