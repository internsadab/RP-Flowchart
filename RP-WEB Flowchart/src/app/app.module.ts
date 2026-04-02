import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppComponent } from './app.component';
import { MindmapComponent } from './components/mindmap/mindmap.component';
import { TreeNodeComponent } from './components/tree-node/tree-node.component';
import { DetailsPanelComponent } from './components/details-panel/details-panel.component';

@NgModule({
  declarations: [
    AppComponent,
    MindmapComponent,
    TreeNodeComponent,
    DetailsPanelComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
