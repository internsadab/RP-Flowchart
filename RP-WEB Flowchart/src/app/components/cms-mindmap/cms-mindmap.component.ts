import { Component } from '@angular/core';
import { FlowNode } from '../../models/flowchart.model';
import { CMS_FLOWCHART_DATA } from '../../data/cms-flowchart-data';

@Component({
  selector: 'app-cms-mindmap',
  templateUrl: './cms-mindmap.component.html',
  styleUrls: ['./cms-mindmap.component.scss']
})
export class CmsMindmapComponent {
  flowData: FlowNode[] = CMS_FLOWCHART_DATA;
}
