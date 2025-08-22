import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { RouterModule } from '@angular/router';
import { CounterComponent } from './counter/counter';


export const routes: Routes = [
      { path: 'counter', component: CounterComponent },
      { path: '', redirectTo: '/counter', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }