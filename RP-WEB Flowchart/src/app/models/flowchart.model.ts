export interface FlowNode {
  id: string;
  name: string;
  icon?: string;
  description?: string;
  children?: FlowNode[];
  linkTo?: string; // ID of another node to 'connect' or jump to

  // Runtime properties
  expanded?: boolean;
}
