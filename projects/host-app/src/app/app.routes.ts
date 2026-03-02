import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/module-federation';

export const routes: Routes = [
  {
    path: 'mfe',
    loadChildren: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: 'http://192.168.1.100:4202/remoteEntry.js',
        exposedModule: './routes',
      }).then((m) => m.routes),
  },
];