import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';
import { Education } from '../../models/resume.model';
import { ResumeDataService } from '../../services/resume-data.service';

@Component({
  selector: 'app-education-details',
  templateUrl: './education-details.component.html',
  styleUrls: ['./education-details.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducationDetailsComponent implements OnInit {
  education$!: Observable<Education[]>;

  constructor(private resumeDataService: ResumeDataService) {}

  ngOnInit(): void {
    this.education$ = this.resumeDataService.getEducation();
  }

  trackById(index: number, item: Education): string {
    return item.id;
  }
}
