import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';
import { ResumeDataService } from '../../services/resume-data.service';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent implements OnInit {
  skills$!: Observable<string[]>;

  constructor(private resumeDataService: ResumeDataService) {}

  ngOnInit(): void {
    this.skills$ = this.resumeDataService.getSkills();
  }

  trackByIndex(index: number): number {
    return index;
  }
}
