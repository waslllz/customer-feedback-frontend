import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { FeedbackFormComponent } from './components/feedback-form/feedback-form';
import { FeedbackListComponent } from './components/feedback-list/feedback-list';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'feedback', component: FeedbackFormComponent },
  { path: 'my-feedback', component: FeedbackListComponent },
  { path: 'admin', component: AdminDashboardComponent },
];