import { Component, OnInit, OnDestroy } from '@angular/core';
import { FlowNode } from '../../models/flowchart.model';
import { CMS_FLOWCHART_DATA } from '../../data/cms-flowchart-data';
import { MindmapService } from '../../services/mindmap.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cms-mindmap',
  templateUrl: './cms-mindmap.component.html',
  styleUrls: ['./cms-mindmap.component.scss']
})
export class CmsMindmapComponent implements OnInit, OnDestroy {
  flowData: FlowNode[] = CMS_FLOWCHART_DATA;
  zoomLevel: number = 1.0;
  connections: { path: string }[] = [];

  // Pan state
  translateX: number = 0;
  translateY: number = 0;
  isDragging: boolean = false;
  private startX: number = 0;
  private startY: number = 0;
  private focusSubscription?: Subscription;
  private resizeObserver?: ResizeObserver;

  constructor(private mindmapService: MindmapService) { }

  ngOnInit(): void {
    this.focusSubscription = this.mindmapService.nodeFocus$.subscribe(nodeId => {
      this.handleNodeFocus(nodeId);
    });

    // Recalculate lines as nodes move/expand
    this.resizeObserver = new ResizeObserver(() => {
      this.updateConnections();
    });

    setTimeout(() => {
      const container = document.querySelector('.canvas-layer');
      if (container) this.resizeObserver?.observe(container);
      this.updateConnections();
    }, 500);
  }

  ngOnDestroy(): void {
    this.focusSubscription?.unsubscribe();
    this.resizeObserver?.disconnect();
  }

  zoomIn() {
    if (this.zoomLevel < 1.0) { // Limit for better performance
      this.zoomLevel += 0.1;
      setTimeout(() => this.updateConnections(), 150);
    }
  }

  zoomOut() {
    if (this.zoomLevel > 0.3) {
      this.zoomLevel -= 0.1;
      setTimeout(() => this.updateConnections(), 150);
    }
  }

  resetZoom() {
    this.zoomLevel = 1.0;
    setTimeout(() => this.centerView(), 50);
  }

  get zoomPercentage(): string {
    return Math.round(this.zoomLevel * 100) + '%';
  }

  // Mouse event handlers for panning
  onMouseDown(event: MouseEvent) {
    // Only left click initiates drag
    if (event.button !== 0) return;

    this.isDragging = true;
    this.startX = event.clientX - this.translateX;
    this.startY = event.clientY - this.translateY;

    // Prevent text selection during drag
    event.preventDefault();
  }

  onMouseMove(event: MouseEvent) {
    if (!this.isDragging) return;

    this.translateX = event.clientX - this.startX;
    this.translateY = event.clientY - this.startY;
  }

  onMouseUp() {
    this.isDragging = false;
  }

  private handleNodeFocus(targetId: string) {
    // 1. Find the target and expand all its parents
    const success = this.expandNodeAndParents(this.flowData, targetId);

    if (success) {
      // 2. Wait for DOM to render expanded nodes, then scroll
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });

          // 3. Visual feedback
          element.classList.add('highlight-link-target');
          setTimeout(() => {
            element.classList.remove('highlight-link-target');
            this.updateConnections(); // Recalculate after move
          }, 2000);
        }
      }, 100);
    }
  }

  updateConnections() {
    this.connections = [];
    const canvas = document.querySelector('.canvas-layer');
    if (!canvas) return;

    const canvasRect = canvas.getBoundingClientRect();
    const linkNodes = document.querySelectorAll('[data-link-to]');

    linkNodes.forEach(node => {
      const sourceId = node.getAttribute('data-node-id');
      const targetId = node.getAttribute('data-link-to');
      if (!sourceId || !targetId) return;

      const sourceEl = document.getElementById(sourceId)?.querySelector('.node-box');
      const targetEl = document.getElementById(targetId)?.querySelector('.node-box');

      if (sourceEl && targetEl) {
        const sRect = sourceEl.getBoundingClientRect();
        const tRect = targetEl.getBoundingClientRect();

        // Calculate center points relative to canvas
        const sMidX = (sRect.left + sRect.width / 2 - canvasRect.left) / this.zoomLevel;
        const sMidY = (sRect.top + sRect.height / 2 - canvasRect.top) / this.zoomLevel;
        const tMidX = (tRect.left + tRect.width / 2 - canvasRect.left) / this.zoomLevel;
        const tMidY = (tRect.top + tRect.height / 2 - canvasRect.top) / this.zoomLevel;

        let startX, startY, endX, endY;
        let cp1x, cp1y, cp2x, cp2y;

        // "Proper Way" logic: Detect relative positioning to choose anchors
        const verticalDist = tMidY - sMidY;
        const horizontalDist = tMidX - sMidX;

        if (Math.abs(verticalDist) > Math.abs(horizontalDist)) {
          // Vertical-dominant: Use Top/Bottom anchors
          if (verticalDist > 0) {
            // Target is below source
            startX = sMidX; startY = (sRect.bottom - canvasRect.top) / this.zoomLevel;
            endX = tMidX; endY = (tRect.top - canvasRect.top) / this.zoomLevel;
          } else {
            // Target is above source (likely our case: Create Case -> Patients)
            startX = sMidX; startY = (sRect.top - canvasRect.top) / this.zoomLevel;
            endX = tMidX; endY = (tRect.bottom - canvasRect.top) / this.zoomLevel;
          }
          const deltaY = (endY - startY) / 2;
          cp1x = startX; cp1y = startY + deltaY;
          cp2x = endX; cp2y = endY - deltaY;
        } else {
          // Horizontal-dominant: Use Left/Right anchors
          if (horizontalDist > 0) {
            startX = (sRect.right - canvasRect.left) / this.zoomLevel; startY = sMidY;
            endX = (tRect.left - canvasRect.left) / this.zoomLevel; endY = tMidY;
          } else {
            startX = (sRect.left - canvasRect.left) / this.zoomLevel; startY = sMidY;
            endX = (tRect.right - canvasRect.left) / this.zoomLevel; endY = tMidY;
          }
          const deltaX = (endX - startX) / 2;
          cp1x = startX + deltaX; cp1y = startY;
          cp2x = endX - deltaX; cp2y = endY;
        }

        const path = `M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${endY}`;
        this.connections.push({ path });
      }
    });
  }

  toggleAll(expand: boolean) {
    this.recursiveToggle(this.flowData, expand);

    // Give DOM time to update before recalculating connections and centering
    setTimeout(() => {
      if (expand) {
        this.zoomLevel = 0.5; // Overview zoom
      } else {
        this.zoomLevel = 1.0; // Detail zoom
      }
      this.centerView();
      this.updateConnections();
    }, 300);
  }

  centerView() {
    const wrapper = document.querySelector('.cms-wrapper');
    const canvas = document.querySelector('.canvas-layer');
    if (!wrapper || !canvas) return;

    const nodes = document.querySelectorAll('.node-box');
    if (nodes.length === 0) return;

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

    nodes.forEach(node => {
      const rect = node.getBoundingClientRect();
      minX = Math.min(minX, rect.left);
      minY = Math.min(minY, rect.top);
      maxX = Math.max(maxX, rect.right);
      maxY = Math.max(maxY, rect.bottom);
    });

    const wrapperRect = wrapper.getBoundingClientRect();
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;

    const viewportCenterX = wrapperRect.left + wrapperRect.width / 2;
    const viewportCenterY = wrapperRect.top + wrapperRect.height / 2;

    // Adjust existing translations by the delta to reach the center
    this.translateX += (viewportCenterX - centerX);
    this.translateY += (viewportCenterY - centerY);
  }

  private recursiveToggle(nodes: FlowNode[], expand: boolean) {
    for (const node of nodes) {
      if (node.children && node.children.length > 0) {
        node.expanded = expand;
        this.recursiveToggle(node.children, expand);
      }
    }
  }

  private expandNodeAndParents(nodes: FlowNode[], targetId: string): boolean {
    for (const node of nodes) {
      if (node.id === targetId) {
        return true;
      }
      if (node.children && node.children.length > 0) {
        const foundInChild = this.expandNodeAndParents(node.children, targetId);
        if (foundInChild) {
          node.expanded = true;
          return true;
        }
      }
    }
    return false;
  }
}
