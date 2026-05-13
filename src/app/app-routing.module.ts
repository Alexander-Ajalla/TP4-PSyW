import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Punto1Component } from './components/punto1/punto1';
// import { Punto2Component } from './components/punto2/punto2';
// import { Punto3Component } from './components/punto3/punto3';
// import { Punto4Component } from './components/punto4/punto4';

const routes: Routes = [
    { path: 'punto1', component: Punto1Component },
    { path: '', redirectTo: '/punto1', pathMatch: 'full' },
    { path: '**', redirectTo: '/punto1' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }