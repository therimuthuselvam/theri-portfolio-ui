import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProfileDetailsComponent } from './resume-sections/profile-details/profile-details.component';
import { SkillsComponent } from './resume-sections/skills/skills.component';
import { KnownLanguagesComponent } from './resume-sections/known-languages/known-languages.component';
import { EducationDetailsComponent } from './resume-sections/education-details/education-details.component';
import { ExperienceDetailsComponent } from './resume-sections/experience-details/experience-details.component';
import { ResumeSectionsComponent } from './resume-sections/resume-sections.component';

@NgModule({
  declarations: [
    AppComponent,
    ProfileDetailsComponent,
    SkillsComponent,
    KnownLanguagesComponent,
    EducationDetailsComponent,
    ExperienceDetailsComponent,
    ResumeSectionsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
