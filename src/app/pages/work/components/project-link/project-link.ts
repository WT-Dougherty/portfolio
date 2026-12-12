import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-project-link',
  imports: [RouterLink],
  templateUrl: './project-link.html',
})
export class ProjectLink {
  name = input.required<string>();
  filePath = input.required<string>();
  imagePath = input.required<string>();
  date = input.required<string>();
}
