import { Component, OnInit } from '@angular/core';
import { FlowNode } from '../../models/flowchart.model';
import { FLOWCHART_DATA } from '../../data/flowchart-data';

@Component({
  selector: 'app-mindmap',
  templateUrl: './mindmap.component.html',
  styleUrls: ['./mindmap.component.scss']
})
export class MindmapComponent implements OnInit {
  flowData: FlowNode[] = [];

  ngOnInit() {
    // Clone to prevent mutating original if reloading
    this.flowData = JSON.parse(JSON.stringify(FLOWCHART_DATA));
  }
}
