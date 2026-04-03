import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { MindmapNode } from '../models/node.model';
import { PROJECT_STRUCTURE } from '../data/project-structure';

@Injectable({ providedIn: 'root' })
export class MindmapService {

  private _selectedNode$ = new BehaviorSubject<MindmapNode | null>(null);
  private _searchQuery$ = new BehaviorSubject<string>('');
  private _roleFilter$ = new BehaviorSubject<string>('all');

  // Node focus notification for cross-linking
  private nodeFocusSource = new Subject<string>();
  nodeFocus$ = this.nodeFocusSource.asObservable();

  selectedNode$ = this._selectedNode$.asObservable();
  searchQuery$ = this._searchQuery$.asObservable();
  roleFilter$ = this._roleFilter$.asObservable();

  notifyNodeFocus(nodeId: string) {
    this.nodeFocusSource.next(nodeId);
  }

  /** Deep-clone and annotate tree with depth + default states */
  private buildTree(nodes: MindmapNode[], depth = 0): MindmapNode[] {
    return nodes.map(node => ({
      ...node,
      depth,
      expanded: depth === 0,   // top-level nodes expanded by default
      selected: false,
      visible: true,
      children: node.children ? this.buildTree(node.children, depth + 1) : []
    }));
  }

  private _tree: MindmapNode[] = this.buildTree(PROJECT_STRUCTURE);

  getTree(): MindmapNode[] {
    return this._tree;
  }

  selectNode(node: MindmapNode): void {
    // Deselect previous
    this.clearSelection(this._tree);
    node.selected = true;
    this._selectedNode$.next({ ...node });
  }

  clearSelection(nodes: MindmapNode[]): void {
    nodes.forEach(n => {
      n.selected = false;
      if (n.children?.length) this.clearSelection(n.children);
    });
  }

  toggleExpand(node: MindmapNode): void {
    node.expanded = !node.expanded;
  }

  expandAll(nodes: MindmapNode[] = this._tree): void {
    nodes.forEach(n => {
      n.expanded = true;
      if (n.children?.length) this.expandAll(n.children);
    });
  }

  collapseAll(nodes: MindmapNode[] = this._tree): void {
    nodes.forEach(n => {
      n.expanded = false;
      if (n.children?.length) this.collapseAll(n.children);
    });
  }

  /** Search — marks nodes visible/hidden and auto-expands parents */
  search(query: string): void {
    this._searchQuery$.next(query);
    const q = query.trim().toLowerCase();
    if (!q) {
      this.resetVisibility(this._tree);
      return;
    }
    this.applySearch(this._tree, q);
  }

  private resetVisibility(nodes: MindmapNode[]): void {
    nodes.forEach(n => {
      n.visible = true;
      n.expanded = n.depth === 0;
      if (n.children?.length) this.resetVisibility(n.children);
    });
  }

  /** Returns true if node or any descendant matches */
  private applySearch(nodes: MindmapNode[], q: string): boolean {
    let anyVisible = false;
    nodes.forEach(n => {
      const matches =
        n.label.toLowerCase().includes(q) ||
        (n.description || '').toLowerCase().includes(q) ||
        (n.tags || []).some(t => t.toLowerCase().includes(q)) ||
        (n.badge || '').toLowerCase().includes(q);

      const childVisible = n.children?.length
        ? this.applySearch(n.children, q)
        : false;

      n.visible = matches || childVisible;
      n.expanded = childVisible; // auto-expand if children match
      if (n.visible) anyVisible = true;
    });
    return anyVisible;
  }

  setRoleFilter(role: string): void {
    this._roleFilter$.next(role);
  }

  /** Get flat list of all nodes for stats */
  flattenTree(nodes: MindmapNode[] = this._tree): MindmapNode[] {
    const result: MindmapNode[] = [];
    const walk = (ns: MindmapNode[]) => {
      ns.forEach(n => {
        result.push(n);
        if (n.children?.length) walk(n.children);
      });
    };
    walk(nodes);
    return result;
  }

  getTotalNodes(): number {
    return this.flattenTree().length;
  }

  getTotalApis(): number {
    return this.flattenTree().reduce((acc, n) => acc + (n.apis?.length || 0), 0);
  }
}
