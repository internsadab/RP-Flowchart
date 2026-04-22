import { Component, Input, OnInit } from '@angular/core';
import { FlowNode } from '../../models/flowchart.model';
import { MindmapService } from '../../services/mindmap.service';

@Component({
  selector: 'app-tree-node',
  templateUrl: './tree-node.component.html',
  styleUrls: ['./tree-node.component.scss']
})
export class TreeNodeComponent implements OnInit {
  @Input() node!: FlowNode;
  @Input() isRoot: boolean = false;
  @Input() siblings: FlowNode[] = [];

  constructor(private mindmapService: MindmapService) { }

  ngOnInit(): void { }

  get hasChildren(): boolean {
    return !!this.node.children && this.node.children.length > 0;
  }

  toggleNode(event: MouseEvent) {
    event.stopPropagation();

    // If this is a link node, jump to the target via the service
    if (this.node.linkTo) {
      this.mindmapService.notifyNodeFocus(this.node.linkTo);
      return;
    }

    if (!this.hasChildren) return;

    // Toggle expanded state
    const isNowExpanded = !this.node.expanded;

    // If opening, close all siblings
    if (isNowExpanded && this.siblings) {
      this.siblings.forEach(sibling => {
        if (sibling !== this.node) {
          sibling.expanded = false;
        }
      });
    }

    this.node.expanded = isNowExpanded;

    // Auto-expand Settings child if this is the Physio node
    let targetId = this.node.id;
    if (isNowExpanded && this.node.id === 'cms-role-physio') {
      const settingsChild = this.node.children?.find(c => c.id === 'physio-settings');
      if (settingsChild) {
        settingsChild.expanded = true;
        targetId = 'physio-settings';
      }
    }

    // Scroll to center if opening node
    if (isNowExpanded) {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
        }
      }, 150);
    }
  }
}

