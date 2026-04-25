import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResumeSectionsComponent } from './resume-sections.component';

describe('ResumeSectionsComponent', () => {
  let component: ResumeSectionsComponent;
  let fixture: ComponentFixture<ResumeSectionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResumeSectionsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResumeSectionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
