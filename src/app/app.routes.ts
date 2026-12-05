import { Routes } from '@angular/router';
import { Contribute } from './pages/contribute/contribute';
import { Docs } from './pages/docs/docs';
import { Home } from './pages/home/home';
import { Labs } from './pages/labs/labs';
import { LearningPath } from './pages/learning-path/learning-path';

export const routes: Routes = [
  { path: '', component: Home, title: 'DeployAlien — AI Infrastructure Engineering' },
  {
    path: 'learning-path',
    component: LearningPath,
    title: 'Learning Path — DeployAlien',
  },
  { path: 'docs', component: Docs, title: 'Daily Docs — DeployAlien' },
  { path: 'labs', component: Labs, title: 'GPU Labs — DeployAlien' },
  { path: 'contribute', component: Contribute, title: 'Contribute — DeployAlien' },
  { path: '**', redirectTo: '' },
];
