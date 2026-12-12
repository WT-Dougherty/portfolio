import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';
import { MarkdownComponent } from 'ngx-markdown';

@Component({
  selector: 'app-project-view',
  imports: [MarkdownComponent],
  templateUrl: './project-view.html',
})
export class ProjectView {
  private route = inject(ActivatedRoute);
  src = `./projects/${this.route.snapshot.queryParamMap.get('project')}.md`;
}
