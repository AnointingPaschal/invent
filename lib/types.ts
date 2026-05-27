export type EquipmentCondition = "Excellent" | "Good" | "Needs Repair" | "Damaged";
export type EquipmentStatus = "Available" | "Low Stock" | "Rented" | "Maintenance";
export type TaskStatus = "Pending" | "In Progress" | "Completed";
export type TaskType = "Delivery" | "Pickup";
export type Severity = "Low" | "Medium" | "High" | "Critical";
export type DamageStatus = "Reported" | "For Repair" | "Decommissioned";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "System Admin" | "Operations Manager";
  avatarUrl?: string;
}

export interface EquipmentItem {
  id: string;
  itemCode: string;
  type: string;
  availableQty: number;
  rentedQty: number;
  condition: EquipmentCondition;
  status: EquipmentStatus;
  location: string;
  reorderPoint: number;
}

export interface FieldWorker {
  id: string;
  name: string;
  phone: string;
  loginEmail: string;
  activeTasks: number;
  status: "Available" | "On Route" | "Off Shift";
}

export interface WorkerLoginDetails {
  loginEmail: string;
  temporaryPassword?: string;
}

export interface TaskInventoryAssignment {
  inventoryItemId: string;
  itemCode: string;
  type: string;
  quantity: number;
}

export interface OperationTask {
  id: string;
  taskCode: string;
  type: TaskType;
  status: TaskStatus;
  customer: string;
  address: string;
  assignedWorkerId: string;
  assignedWorkerName: string;
  scheduledAt: string;
  items: TaskInventoryAssignment[];
  proofImages: string[];
  completedAt?: string;
}

export interface DamageReport {
  id: string;
  itemId: string;
  reportedBy: string;
  severity: Severity;
  status: DamageStatus;
  description: string;
  imageUrl: string;
  timestamp: string;
}

export interface ActivityEvent {
  id: string;
  message: string;
  timestamp: string;
  status: "success" | "warning" | "danger" | "info";
}

export interface Conversation {
  id: string;
  title: string;
  subtitle: string;
  unread: number;
  messages: ChatMessage[];
}

export interface ChatMessage {
  id: string;
  sender: string;
  body: string;
  timestamp: string;
  attachmentName?: string;
  isMine?: boolean;
}
