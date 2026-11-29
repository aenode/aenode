import { bootstrap } from '@aenode/boot';
import { AppModule } from './app/app.module.js';

bootstrap({
  appModule: AppModule,
  filters: [],
  middlewares: [],
  interceptors: [],
  pipes: [],
  guargs: [],
});
