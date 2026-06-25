import './styles.css';
import router from './router/index.js';
import { createApp } from 'vue';
import App from './app/App.vue';
import { createSmartParrot } from '@smartparrot/smartparrot-ui';
import logo from '../public/logo.png';

const app = createApp(App);

app.use(router);
app.use(
  createSmartParrot({
    title: 'PolySplit',
    logo: logo as string,
    apiUrl: import.meta.env['VITE_API_URL'] as string ?? 'http://localhost:3000',
  }),
  router,
);

app.mount('#root');
