import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Punto1Component } from './components/punto1/punto1';
// import { Punto2Component } from './components/punto2/punto2';
// import { Punto3Component } from './components/punto3/punto3';
// import { Punto4Component } from './components/punto4/punto4';

@NgModule({
    declarations: [
        AppComponent,
        Punto1Component,
        // Punto2Component,
        // Punto3Component,
        // Punto4Component
    ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        FormsModule
    ],
    providers: [],
    bootstrap: [AppComponent]
})
export class AppModule { }