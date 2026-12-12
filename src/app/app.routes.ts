import { Routes } from '@angular/router';
import { HomePage } from './pages/home/components/home-page/home-page';
import { ContactPage } from './pages/contact/components/contact-page/contact-page';
import { WorkPage } from './pages/work/components/work-page/work-page';
import { ProjectView } from './pages/work/components/project-view/project-view';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
    title: 'Home Page',
  },
  {
    path: 'projects',
    component: WorkPage,
    title: 'My Projects',
  },
  {
    path: 'projects/view',
    component: ProjectView,
    title: 'Project',
  },
  {
    path: 'contact',
    component: ContactPage,
    title: 'Contact Me',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
