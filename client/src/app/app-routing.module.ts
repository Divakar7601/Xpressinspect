import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingComponent } from './landing/landing.component';
import { LoginComponent } from './login/login.component';
import { InspectorDashboardComponent } from './inspector-dashboard/inspector-dashboard.component';

const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'Xpressinspect', component: LandingComponent },
    { path: 'login', component: LoginComponent},
    {path: 'Dashboard', component: InspectorDashboardComponent},
  { path: '**', redirectTo: '' },

]; 

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
