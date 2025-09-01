import { NgModule, inject } from '@angular/core';
import { ActivatedRouteSnapshot, RouterModule, RouterStateSnapshot, Routes } from '@angular/router';
import { UsersListComponent } from './users-list/users-list.component';
import { LoginComponent } from './login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { state } from '@angular/animations';
import { AssociationsListComponent } from './associations-list/associations-list.component';
import { UserComponent } from './user/user.component';
import { AssociationComponent } from './association/association.component';
import { AddUserComponent } from './add-user/add-user.component';

const routes: Routes = [
  {
    path: 'user/:id',
    component: UserComponent,
    canActivate: [(next: ActivatedRouteSnapshot, state: RouterStateSnapshot) =>
      inject(AuthGuard).canActivate(next, state)], },
  {
    path: 'association/:id',
    component: AssociationComponent,
    canActivate: [(next: ActivatedRouteSnapshot, state: RouterStateSnapshot) =>
      inject(AuthGuard).canActivate(next, state)],
   },

   //todo enlever, juste pour test
  { path: 'add-user',
  component: AddUserComponent },
  {
    path: 'users',
    component: UsersListComponent,
    canActivate: [(next: ActivatedRouteSnapshot, state: RouterStateSnapshot) =>
      inject(AuthGuard).canActivate(next, state)],
   },
   {
    path: 'associations',
    component: AssociationsListComponent,
    canActivate: [(next: ActivatedRouteSnapshot, state: RouterStateSnapshot) =>
      inject(AuthGuard).canActivate(next, state)],
   },
   { path: 'login', component: LoginComponent },

  { path: '', component: LoginComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
