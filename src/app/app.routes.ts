import { Routes } from '@angular/router';
import { HomePage } from './+pages/home-page/home-page';
import { ResumePage } from './+pages/resume-page/resume-page';
import { LifeletterPage } from './+pages/lifeletter-page/lifeletter-page';
import { TamasPage } from './+pages/tamas-page/tamas-page';
import { Component } from '@angular/core';
import { BiographyPage } from './+pages/biography-page/biography-page';
import { ErrorPage } from './+pages/error-page/error-page';

export const routes: Routes = [
    {path:'home',component:HomePage,},
    {path:'resume',component:ResumePage},
    {path:'biography',component:BiographyPage},
    {path:'lifeletter', component:LifeletterPage},
    {path:'tamas',component:TamasPage},
    {path:'',redirectTo:'/home', pathMatch:'full'},
    {path:'error',component:ErrorPage},
    {path:'**',redirectTo:'/error'}
];
