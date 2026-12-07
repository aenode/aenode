import { boot } from '@aenode/boot';
import { globalValidationPipe } from '@aenode/prop';
import { AppModule } from './app/app.module.js';

boot({
  appModule: AppModule,
  filters: [],
  middlewares: [],
  interceptors: [],
  pipes: [globalValidationPipe],
  guards: [],
});
