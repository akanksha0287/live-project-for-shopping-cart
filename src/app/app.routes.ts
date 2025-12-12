import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { WalletAuthComponent } from './wallet-auth/wallet-auth.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'wallet',
        component: WalletAuthComponent,
    },
];
