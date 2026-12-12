import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ProjectLink } from './project-link';

describe('ProjectLink', () => {
  let component: ProjectLink;
  let fixture: ComponentFixture<ProjectLink>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectLink],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectLink);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('name', 'Ray Tracer');
    fixture.componentRef.setInput('filePath', 'ray-tracer');
    fixture.componentRef.setInput('imagePath', 'projects/images/ray-tracer-1.jpeg');
    fixture.componentRef.setInput('date', '2024');
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
