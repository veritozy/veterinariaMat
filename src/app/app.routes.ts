import { Routes } from '@angular/router';
import { HomePage } from './features/home-page/home-page';
import { Consultas } from './features/consultas/consultas';
import { Mascotas } from './shared/mascotas/mascotas';
import { Usuarios } from './features/usuarios/usuarios';
import { FormularioCuenta } from './shared/formulario-cuenta/formulario-cuenta';
import { Login } from './shared/login/login';
import { authGuard } from './guards/auth-guard';
import { outhGuardGuard } from './guards/outh-guard-guard';
import { childGuardGuard } from './guards/child-guard-guard';
import { adminMatchGuard, empleadoMatchGuard, publicMatchGuard } from './guards/match-guard';

export const routes: Routes = [
    //Ruta inicial
    {path:'', component:HomePage},

    {path: '', component:Mascotas},
    {path:'usuarios', component:Usuarios},
    {path: 'consultas', component:Consultas},
    {path:'cuenta', component:FormularioCuenta},
    {path:'mascotas', component:Mascotas},
    {path:'login', component:Login},

    //ERROR 404
    //{path:'**', component:Pagina404}
];

/* //Ruta inicial
    {path:'', component:HomePage, canMatch:[publicMatchGuard]},
    {path:'consultas', component:Consultas, canMatch:[adminMatchGuard], canActivateChild: [childGuardGuard],
        children:[
            {path: 'ver', component: Consultas}
        ]
    },

    {path: '', canActivateChild: [childGuardGuard], 
        children: [
        {path:'mascotas', component:Mascotas, canMatch:[empleadoMatchGuard]},
    ]
},

    {path:'usuarios', component:Usuarios, canActivate:[authGuard], canDeactivate:[outhGuardGuard], canMatch:[adminMatchGuard]},
    {path:'cuenta', component:FormularioCuenta, canMatch:[publicMatchGuard]},
    {path:'login', component:Login, canMatch:[publicMatchGuard]},

    //ERROR 404
    //{path:'**', component:Pagina404} */