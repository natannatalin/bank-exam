import { Routes } from '@angular/router';

export const routes: Routes = [
   {
      path: 'main',
      canActivate: [],
      runGuardsAndResolvers: 'always',
      loadChildren: () => import('./main/main.routes').then(r => r.routes)
   },
   {
      path: '**',
      redirectTo: 'main'
   }
];
