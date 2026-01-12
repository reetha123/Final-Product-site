import { Routes } from '@angular/router';
import { Card } from './card/card';
import { Component } from '@angular/core';
import { Home } from './home/home';
import { SingleListview } from './single-listview/single-listview';
import { Contact } from './contact/contact';

export const routes: Routes = [
    { path: 'card', component: Card },
    { path: 'home', component: Home },
    { path: 'contact', component: Contact },
    { path: 'single-listview/:titileid', component: SingleListview },
    { path: '', redirectTo: 'home', pathMatch: 'full' }
]; 