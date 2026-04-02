import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { MindmapNode, ApiEndpoint } from '../../models/node.model';
import { MindmapService } from '../../services/mindmap.service';

@Component({
  selector: 'app-details-panel',
  templateUrl: './details-panel.component.html',
  styleUrls: ['./details-panel.component.scss']
})
export class DetailsPanelComponent implements OnInit, OnDestroy {
  selectedNode: MindmapNode | null = null;
  private sub!: Subscription;

  readonly methodColors: Record<string, string> = {
    GET:    '#10b981',
    POST:   '#3b82f6',
    PUT:    '#f59e0b',
    PATCH:  '#8b5cf6',
    DELETE: '#ef4444'
  };

  constructor(private mindmapService: MindmapService) {}

  ngOnInit(): void {
    this.sub = this.mindmapService.selectedNode$.subscribe(node => {
      this.selectedNode = node;
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  get roleLabel(): string {
    const map: Record<string, string> = {
      website:   '🌐 Website',
      auth:      '🔐 Auth',
      dashboard: '📊 Dashboard',
      case:      '📁 Case',
      feature:   '⚙️ Feature',
      leaf:      '🍃 Detail'
    };
    return map[this.selectedNode?.role || ''] || this.selectedNode?.role || '';
  }

  get childCount(): number {
    return this.selectedNode?.children?.length || 0;
  }

  getMethodStyle(method: string): object {
    return {
      'background-color': this.methodColors[method] + '20',
      'color': this.methodColors[method],
      'border': `1px solid ${this.methodColors[method]}50`
    };
  }

  close(): void {
    // Deselect current node
    if (this.selectedNode) {
      this.selectedNode.selected = false;
    }
    this.selectedNode = null;
  }

  trackByPath(_: number, api: ApiEndpoint): string {
    return api.method + api.path;
  }
}
