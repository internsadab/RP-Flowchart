import { Component, ElementRef, Input } from '@angular/core';
import { FlowNode } from '../../models/flowchart.model';

@Component({
  selector: 'app-tree-node',
  templateUrl: './tree-node.component.html',
  styleUrls: ['./tree-node.component.scss']
})
export class TreeNodeComponent {
  @Input() node!: FlowNode;
  @Input() isRoot: boolean = false;
  @Input() siblings: FlowNode[] = [];

  constructor(private elRef: ElementRef) { }

  get hasChildren(): boolean {
    return !!this.node.children && this.node.children.length > 0;
  }

  toggleNode(event: Event) {
    event.stopPropagation();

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


    // Scroll to center if opening node
    if (isNowExpanded) {
      const el = event.currentTarget as HTMLElement;
      setTimeout(() => {
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
        }
      }, 100);
    }
  }
}

