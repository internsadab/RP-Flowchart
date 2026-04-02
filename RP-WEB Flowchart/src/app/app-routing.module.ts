import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MindmapComponent } from './components/mindmap/mindmap.component';
import { CmsMindmapComponent } from './components/cms-mindmap/cms-mindmap.component';

const routes: Routes = [
  { path: '', redirectTo: 'rp-web', pathMatch: 'full' },
  { path: 'rp-web', component: MindmapComponent },
  { path: 'cms-portal', component: CmsMindmapComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
