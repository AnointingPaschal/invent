import type {
  ActivityEvent,
  Conversation,
  DamageReport,
  EquipmentItem,
  FieldWorker,
  OperationTask
} from "@/lib/types";

export const inventoryItems: EquipmentItem[] = [
  {
    id: "EQ-1001",
    type: "Traffic Signs",
    availableQty: 42,
    rentedQty: 18,
    condition: "Good",
    status: "Available",
    location: "North Yard",
    reorderPoint: 20
  },
  {
    id: "EQ-1028",
    type: "Barricades",
    availableQty: 11,
    rentedQty: 64,
    condition: "Good",
    status: "Low Stock",
    location: "Main Depot",
    reorderPoint: 18
  },
  {
    id: "EQ-1140",
    type: "Message Boards",
    availableQty: 7,
    rentedQty: 13,
    condition: "Excellent",
    status: "Rented",
    location: "South Yard",
    reorderPoint: 5
  },
  {
    id: "EQ-1215",
    type: "Arrow Boards",
    availableQty: 4,
    rentedQty: 9,
    condition: "Needs Repair",
    status: "Maintenance",
    location: "Repair Bay",
    reorderPoint: 4
  },
  {
    id: "EQ-1332",
    type: "Safety Cones",
    availableQty: 120,
    rentedQty: 340,
    condition: "Good",
    status: "Available",
    location: "Main Depot",
    reorderPoint: 100
  }
];

export const workers: FieldWorker[] = [
  { id: "W-01", name: "Avery Cole", phone: "(555) 019-3301", activeTasks: 3, status: "On Route" },
  { id: "W-02", name: "Mia Thompson", phone: "(555) 012-8840", activeTasks: 1, status: "Available" },
  { id: "W-03", name: "Jordan Lee", phone: "(555) 011-4572", activeTasks: 2, status: "On Route" },
  { id: "W-04", name: "Noah Reed", phone: "(555) 016-7821", activeTasks: 0, status: "Off Shift" }
];

export const tasks: OperationTask[] = [
  {
    id: "TASK-2408",
    type: "Delivery",
    status: "Pending",
    customer: "Metro Roadworks",
    address: "2140 S Industrial Pkwy",
    gps: "33.7488,-84.3877",
    assignedWorkerId: "W-02",
    scheduledAt: "2026-05-28T09:30:00Z",
    itemIds: ["EQ-1001", "EQ-1332"],
    proofImages: []
  },
  {
    id: "TASK-2409",
    type: "Pickup",
    status: "In Progress",
    customer: "Civic Events Group",
    address: "18 Harbor Event Plaza",
    gps: "33.7615,-84.3903",
    assignedWorkerId: "W-01",
    scheduledAt: "2026-05-27T15:00:00Z",
    itemIds: ["EQ-1028"],
    proofImages: ["https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "TASK-2410",
    type: "Delivery",
    status: "Completed",
    customer: "Summit Utilities",
    address: "901 Westline Service Rd",
    gps: "33.7344,-84.4011",
    assignedWorkerId: "W-03",
    scheduledAt: "2026-05-27T08:15:00Z",
    itemIds: ["EQ-1140"],
    proofImages: ["https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=600&q=80"],
    completedAt: "2026-05-27T09:04:00Z"
  }
];

export const damageReports: DamageReport[] = [
  {
    id: "DR-510",
    itemId: "EQ-1215",
    reportedBy: "Avery Cole",
    severity: "High",
    status: "For Repair",
    description: "Arrow board panel flickers after battery swap. Housing has a cracked lower hinge.",
    imageUrl: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&q=80",
    timestamp: "2026-05-27T12:44:00Z"
  },
  {
    id: "DR-511",
    itemId: "EQ-1028",
    reportedBy: "Mia Thompson",
    severity: "Medium",
    status: "Reported",
    description: "Six barricades returned with broken reflective panels.",
    imageUrl: "https://images.unsplash.com/photo-1485083269755-a7b559a4fe5e?auto=format&fit=crop&w=600&q=80",
    timestamp: "2026-05-26T18:22:00Z"
  }
];

export const activityEvents: ActivityEvent[] = [
  { id: "A-1", message: "TASK-2410 completed with proof image", timestamp: "9:04 AM", status: "success" },
  { id: "A-2", message: "Barricades dropped below reorder point", timestamp: "10:18 AM", status: "warning" },
  { id: "A-3", message: "New damage report DR-510 submitted", timestamp: "12:44 PM", status: "danger" },
  { id: "A-4", message: "TASK-2409 pickup moved to In Progress", timestamp: "2:15 PM", status: "info" }
];

export const rentalTrendData = [
  { month: "Jan", rentals: 82, pickups: 74 },
  { month: "Feb", rentals: 96, pickups: 88 },
  { month: "Mar", rentals: 110, pickups: 103 },
  { month: "Apr", rentals: 124, pickups: 117 },
  { month: "May", rentals: 138, pickups: 129 }
];

export const workerPerformanceData = [
  { name: "Avery", completed: 38, delayed: 4 },
  { name: "Mia", completed: 31, delayed: 2 },
  { name: "Jordan", completed: 42, delayed: 3 },
  { name: "Noah", completed: 18, delayed: 1 }
];

export const conversations: Conversation[] = [
  {
    id: "C-1",
    title: "Avery Cole",
    subtitle: "TASK-2409 pickup",
    unread: 2,
    messages: [
      { id: "M-1", sender: "Avery", body: "Arrived at the event plaza. Loading barricades now.", timestamp: "2:12 PM" },
      { id: "M-2", sender: "Ops", body: "Please photograph any damaged panels before leaving.", timestamp: "2:13 PM", isMine: true },
      { id: "M-3", sender: "Avery", body: "Uploaded the first batch. Six look damaged.", timestamp: "2:19 PM", attachmentName: "pickup-proof.jpg" }
    ]
  },
  {
    id: "C-2",
    title: "Delivery Room: Metro Roadworks",
    subtitle: "Tomorrow morning delivery",
    unread: 0,
    messages: [
      { id: "M-4", sender: "Mia", body: "Can stage traffic signs beside dock two?", timestamp: "11:05 AM" },
      { id: "M-5", sender: "Ops", body: "Yes, staging ticket is attached.", timestamp: "11:06 AM", isMine: true, attachmentName: "staging-ticket.pdf" }
    ]
  }
];
