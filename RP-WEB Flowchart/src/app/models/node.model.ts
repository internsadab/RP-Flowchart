// ============================================================
// NODE MODEL — Centralized Type Definitions
// ============================================================

export type NodeRole = 'website' | 'auth' | 'dashboard' | 'case' | 'feature' | 'leaf';

export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  description: string;
}

export interface MindmapNode {
  id: string;
  label: string;
  icon: string;                    // emoji or symbol
  role: NodeRole;
  description?: string;
  badge?: string;                  // e.g. "Public", "Auth Required"
  tags?: string[];
  apis?: ApiEndpoint[];
  children?: MindmapNode[];

  // runtime state (added by service)
  expanded?: boolean;
  selected?: boolean;
  visible?: boolean;               // used for search filtering
  depth?: number;
}
