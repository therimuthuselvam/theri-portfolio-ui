import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';
import { ResumeDataService } from '../../services/resume-data.service';

@Component({
  selector: 'app-known-languages',
  templateUrl: './known-languages.component.html',
  styleUrls: ['./known-languages.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KnownLanguagesComponent implements OnInit {
  languages$!: Observable<string[]>;

  constructor(private resumeDataService: ResumeDataService) {}

  ngOnInit(): void {
    this.languages$ = this.resumeDataService.getLanguages();
  }

  trackByIndex(index: number): number {
    return index;
  }
}
