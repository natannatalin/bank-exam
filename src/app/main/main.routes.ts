import { Routes } from '@angular/router';
import { Numbers } from './components/numbers/numbers';
import { Strings } from './components/strings/strings';
import { Vectors } from './components/vectors/vectors';

export const routes: Routes = [
    {
        path: '',
        children: [
            {path: '', redirectTo: 'numbers', pathMatch: 'full'},
            { path: 'numbers', component: Numbers },
            { path: 'strings', component: Strings },
            { path: 'vectors', component: Vectors },
            {path: '**', redirectTo: 'numbers'}
        ]
    }
];
