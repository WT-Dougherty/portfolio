import { Component } from '@angular/core';
import { ProjectLink } from '../project-link/project-link';

@Component({
  selector: 'app-work-page',
  imports: [ProjectLink],
  templateUrl: './work-page.html',
})
export class WorkPage {
  projects = [
    {
      name: 'ray-tracer',
      filePath: 'ray-tracer',
      imagePath: 'projects/images/ray-tracer-1.jpeg',
      date: 'june 2025',
    },
  ];
}
