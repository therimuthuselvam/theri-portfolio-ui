import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';
import { Profile } from '../../models/resume.model';
import { ResumeDataService } from '../../services/resume-data.service';

@Component({
  selector: 'app-profile-details',
  templateUrl: './profile-details.component.html',
  styleUrls: ['./profile-details.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileDetailsComponent implements OnInit {
  profile$!: Observable<Profile>;

  constructor(private resumeDataService: ResumeDataService) {}

  ngOnInit(): void {
    this.profile$ = this.resumeDataService.getProfile();
  }
}
