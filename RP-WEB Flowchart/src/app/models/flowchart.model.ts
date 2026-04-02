export interface FlowNode {
  id: string;
  name: string;
  icon?: string;
  description?: string;
  children?: FlowNode[];
  
  // Runtime properties
  expanded?: boolean;
}
