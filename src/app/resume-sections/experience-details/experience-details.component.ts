import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';
import { Experience } from '../../models/resume.model';
import { ResumeDataService } from '../../services/resume-data.service';

@Component({
  selector: 'app-experience-details',
  templateUrl: './experience-details.component.html',
  styleUrls: ['./experience-details.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceDetailsComponent implements OnInit {
  experience$!: Observable<Experience[]>;

  constructor(private resumeDataService: ResumeDataService) {}

  ngOnInit(): void {
    this.experience$ = this.resumeDataService.getExperience();
  }

  trackById(index: number, item: Experience): string {
    return item.id;
  }
}
