import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent implements OnInit {

  skills: string[] = ['Java', 'Spring Boot', 'Oracle SQL', 'Angular', 'SASS', 'Git',
    'Finastra FCC', 'Finastra TICC', 'IBM WebSphere', 'Good Communication', 'Servicenow', 'JIRA'];

  constructor() { }

  ngOnInit(): void {
  }

}
