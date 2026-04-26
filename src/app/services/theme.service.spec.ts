import { TestBed } from '@angular/core/testing';
import { ThemeService, Theme } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    localStorage.clear();
    service = TestBed.inject(ThemeService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize with light theme by default', () => {
    const currentTheme = service.getCurrentTheme();
    expect(currentTheme).toBe('light');
  });

  it('should toggle theme from light to dark', () => {
    service.setTheme('light');
    service.toggleTheme();
    expect(service.getCurrentTheme()).toBe('dark');
  });

  it('should toggle theme from dark to light', () => {
    service.setTheme('dark');
    service.toggleTheme();
    expect(service.getCurrentTheme()).toBe('light');
  });

  it('should save theme preference to localStorage', () => {
    service.setTheme('dark');
    const saved = localStorage.getItem('resume-theme');
    expect(saved).toBe('dark');
  });

  it('should emit theme changes through observable', (done) => {
    service.theme$.subscribe((theme: Theme) => {
      if (theme === 'dark') {
        expect(theme).toBe('dark');
        done();
      }
    });
    service.setTheme('dark');
  });

  it('should apply dark-theme class to body when dark theme is set', () => {
    service.setTheme('dark');
    expect(document.body.classList.contains('dark-theme')).toBe(true);
    expect(document.body.classList.contains('light-theme')).toBe(false);
  });

  it('should apply light-theme class to body when light theme is set', () => {
    service.setTheme('light');
    expect(document.body.classList.contains('light-theme')).toBe(true);
    expect(document.body.classList.contains('dark-theme')).toBe(false);
  });

  it('should load saved theme from localStorage on initialization', () => {
    localStorage.setItem('resume-theme', 'dark');
    const newService = new ThemeService();
    expect(newService.getCurrentTheme()).toBe('dark');
  });
});

// Made with Bob
