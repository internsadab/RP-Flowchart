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

    const isNowExpanded = !this.node.expanded;

    // Close all siblings when opening this one
    if (isNowExpanded && this.siblings) {
      this.siblings.forEach(sibling => {
        if (sibling !== this.node) {
          sibling.expanded = false;
        }
      });
    }

    this.node.expanded = isNowExpanded;

    // After Angular renders the children, scroll them into center of viewport
    if (isNowExpanded) {
      setTimeout(() => {
        const childrenContainer: HTMLElement | null =
          this.elRef.nativeElement.querySelector('.children-container');
        if (childrenContainer) {
          childrenContainer.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
            inline: 'center'
          });
        }
      }, 80); // small delay so Angular renders children first
    }
  }
}
