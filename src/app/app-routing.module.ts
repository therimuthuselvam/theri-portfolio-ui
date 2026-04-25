import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { ResumeSectionsComponent } from './resume-sections/resume-sections.component';

const routes: Routes = [
  // { path: 'resume', component: AppComponent },
  { path: 'resume', component: ResumeSectionsComponent }
  //{ path: '**', component: ErrorComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
