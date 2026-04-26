import { TestBed } from '@angular/core/testing';
import { ResumeDataService } from './resume-data.service';
import { Profile, Experience, Education } from '../models/resume.model';

describe('ResumeDataService', () => {
  let service: ResumeDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ResumeDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getProfile', () => {
    it('should return profile data as observable', (done) => {
      service.getProfile().subscribe((profile: Profile) => {
        expect(profile).toBeDefined();
        expect(profile.name).toBe('Theri Muthu Selvam');
        expect(profile.designation).toBe('Java Full-Stack Developer');
        expect(profile.contact.email).toBe('theriselvam37@gmail.com');
        done();
      });
    });

    it('should have valid address information', (done) => {
      service.getProfile().subscribe((profile: Profile) => {
        expect(profile.address).toBeDefined();
        expect(profile.address.city).toBe('Madurai-11');
        done();
      });
    });
  });

  describe('getSkills', () => {
    it('should return array of skills', (done) => {
      service.getSkills().subscribe((skills: string[]) => {
        expect(skills).toBeDefined();
        expect(Array.isArray(skills)).toBe(true);
        expect(skills.length).toBeGreaterThan(0);
        expect(skills).toContain('Java');
        expect(skills).toContain('Angular');
        done();
      });
    });
  });

  describe('getLanguages', () => {
    it('should return array of languages', (done) => {
      service.getLanguages().subscribe((languages: string[]) => {
        expect(languages).toBeDefined();
        expect(Array.isArray(languages)).toBe(true);
        expect(languages).toContain('Tamil');
        expect(languages).toContain('English');
        done();
      });
    });
  });

  describe('getExperience', () => {
    it('should return array of experience items', (done) => {
      service.getExperience().subscribe((experience: Experience[]) => {
        expect(experience).toBeDefined();
        expect(Array.isArray(experience)).toBe(true);
        expect(experience.length).toBeGreaterThan(0);
        done();
      });
    });

    it('should have valid experience data structure', (done) => {
      service.getExperience().subscribe((experience: Experience[]) => {
        const firstExp = experience[0];
        expect(firstExp.id).toBeDefined();
        expect(firstExp.company).toBeDefined();
        expect(firstExp.role).toBeDefined();
        expect(firstExp.location).toBeDefined();
        expect(firstExp.startDate).toBeDefined();
        done();
      });
    });

    it('should mark current position correctly', (done) => {
      service.getExperience().subscribe((experience: Experience[]) => {
        const currentJob = experience.find((exp) => exp.current === true);
        expect(currentJob).toBeDefined();
        expect(currentJob?.endDate).toBeNull();
        done();
      });
    });
  });

  describe('getEducation', () => {
    it('should return array of education items', (done) => {
      service.getEducation().subscribe((education: Education[]) => {
        expect(education).toBeDefined();
        expect(Array.isArray(education)).toBe(true);
        expect(education.length).toBeGreaterThan(0);
        done();
      });
    });

    it('should have valid education data structure', (done) => {
      service.getEducation().subscribe((education: Education[]) => {
        const firstEdu = education[0];
        expect(firstEdu.id).toBeDefined();
        expect(firstEdu.degree).toBeDefined();
        expect(firstEdu.institution).toBeDefined();
        expect(firstEdu.startDate).toBeDefined();
        expect(firstEdu.endDate).toBeDefined();
        done();
      });
    });
  });

  describe('getAllData', () => {
    it('should return complete resume data', (done) => {
      service.getAllData().subscribe((data) => {
        expect(data).toBeDefined();
        expect(data.profile).toBeDefined();
        expect(data.skills).toBeDefined();
        expect(data.languages).toBeDefined();
        expect(data.experience).toBeDefined();
        expect(data.education).toBeDefined();
        done();
      });
    });
  });
});

// Made with Bob
