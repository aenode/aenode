import { bootstrap } from '@aenode/boot';
import { globalValidationPipe } from '@aenode/prop';
import { AppModule } from './app/app.module.js';

bootstrap({
  appModule: AppModule,
  filters: [],
  middlewares: [],
  interceptors: [],
  pipes: [globalValidationPipe],
  guards: [],
});
