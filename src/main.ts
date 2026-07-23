import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // Убрали расширение .ts, теперь Angular поймет путь

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
