import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ResumeData, Profile, Experience, Education } from '../models/resume.model';

@Injectable({
  providedIn: 'root',
})
export class ResumeDataService {
  private resumeData: ResumeData = {
    profile: {
      name: 'Theri Muthu Selvam',
      designation: 'Java Full-Stack Developer',
      address: {
        street: '178, Mahalakshmi Kovil 2nd Street',
        area: 'Solai Alagupuram 1st Street',
        city: 'Madurai, Tamil Nadu - 625011',
      },
      contact: {
        email: 'theriselvam37@gmail.com',
        phone: '+91-95787-65915',
      },
      socialLinks: {
        linkedin: 'https://www.linkedin.com/in/therimuthuselvam/',
        github: 'https://github.com/therimuthuselvam',
        stackoverflow: 'https://stackoverflow.com/users/20225739/theri-muthu-selvam',
        leetcode: 'https://leetcode.com/u/therimuthuselvam/',
      },
      photoUrl: 'assets/images/theri.jpg',
      resumeUrl: "assets/pdf/Theri's Resume.pdf",
    },
    skills: [
      'Java',
      'Spring Boot',
      'Angular',
      'Microservices',
      'Oracle SQL',
      'Git & GitHub',
      'Postman API',
      'DevOps',
      'Good Communication',
      'JIRA',
    ],
    languages: ['Tamil', 'English'],
    experience: [
      {
        id: '1',
        company: 'IBM ISL',
        role: 'Full Stack Developer',
        location: 'Kochi',
        startDate: 'May 2024',
        endDate: null,
        current: true,
        description: [
          'Currently working as a Full-Stack Developer with a focus on DevOps and cloud tools to automate existing manual processes',
          'Working on IBM Datastage NextGen CP4D project',
          'Implementing automation solutions using modern DevOps practices',
        ],
      },
      {
        id: '2',
        company: 'Cognizant',
        role: 'Associate - Projects',
        location: 'Coimbatore',
        startDate: 'Aug 2022',
        endDate: 'May 2024',
        current: false,
        description: [
          'Worked as a Full-Stack Developer on Nationwide - RSC PlanSponsor project',
          'Migrated legacy Struts application JSP pages to Angular for enhanced performance and modernized UI',
          'Transitioned legacy Struts application backend services to Spring Boot, improving scalability and maintainability',
          'Developed and delivered a production-ready batch tool called One Time Load (OTL) using Spring Boot, successfully migrating 80,000 users between databases with 100% data accuracy',
          'Introduced numerous backend services tailored to business requirements and integrated them with the front end',
        ],
      },
      {
        id: '3',
        company: 'Wipro Limited',
        role: 'Technical Consultant',
        location: 'Chennai',
        startDate: 'Jun 2019',
        endDate: 'Aug 2022',
        current: false,
        description: [
          'Provided technical consulting for banking and financial applications',
          'Worked with enterprise-level applications and platforms',
          'Delivered solutions meeting client requirements and industry standards',
        ],
      },
    ],
    education: [
      {
        id: '1',
        degree: 'B.E. Mechanical Engineering',
        institution: 'Kamaraj College of Engineering and Technology',
        location: 'Madurai',
        startDate: 'Jun 2015',
        endDate: 'May 2019',
        grade: '7.71 CGPA',
      },
      {
        id: '2',
        degree: 'HSC',
        institution: 'Grace Matriculation Higher Secondary School',
        location: 'Madurai',
        startDate: 'Jun 2014',
        endDate: 'May 2015',
        grade: '92.25%',
      },
      {
        id: '3',
        degree: 'SSLC',
        institution: 'Grace Matriculation Higher Secondary School',
        location: 'Madurai',
        startDate: 'Jun 2012',
        endDate: 'May 2013',
        grade: '95.5%',
      },
    ],
  };

  private resumeDataSubject = new BehaviorSubject<ResumeData>(this.resumeData);
  public resumeData$ = this.resumeDataSubject.asObservable();

  constructor() {}

  getProfile(): Observable<Profile> {
    return new BehaviorSubject<Profile>(this.resumeData.profile).asObservable();
  }

  getSkills(): Observable<string[]> {
    return new BehaviorSubject<string[]>(this.resumeData.skills).asObservable();
  }

  getLanguages(): Observable<string[]> {
    return new BehaviorSubject<string[]>(this.resumeData.languages).asObservable();
  }

  getExperience(): Observable<Experience[]> {
    return new BehaviorSubject<Experience[]>(this.resumeData.experience).asObservable();
  }

  getEducation(): Observable<Education[]> {
    return new BehaviorSubject<Education[]>(this.resumeData.education).asObservable();
  }

  getAllData(): Observable<ResumeData> {
    return this.resumeData$;
  }
}

// Made with Bob
