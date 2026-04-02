import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { MindmapComponent } from './components/mindmap/mindmap.component';
import { TreeNodeComponent } from './components/tree-node/tree-node.component';
import { DetailsPanelComponent } from './components/details-panel/details-panel.component';
import { CmsMindmapComponent } from './components/cms-mindmap/cms-mindmap.component';

@NgModule({
  declarations: [
    AppComponent,
    MindmapComponent,
    TreeNodeComponent,
    DetailsPanelComponent,
    CmsMindmapComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
