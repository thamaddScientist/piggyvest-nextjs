export interface BacklogTask {
  id: string
  title: string
  status: "pending" | "in-progress" | "completed"
  priority: "low" | "medium" | "high"
  dueDate?: string
}

export interface Project {
  projectId: string
  projectName: string
  description: string
  progress: number
  budget: {
    operational: number
    capital: number
  }
  balance: number
  updates: string[]
  location: string
  amountInvested: number
  currentBalance: number
  backlog: BacklogTask[]
}

export interface Transaction {
  id: string
  date: string
  description: string
  amount: number
  type: "Deposit" | "Investment"
}



export const mockProjects: Project[] = [
  {
    projectId: "PRJ-001",
    projectName: "Sutraman Pig Farm – Phase 1",
    description:
      "Expansion of pig farming operations focusing on breeding and fattening with modern facilities and sustainable practices.",
    progress: 65,
    budget: {
      operational: 40000,
      capital: 60000,
    },
    balance: 75000,
    updates: [
      "Foundation completed",
      "First batch of piglets acquired",
      "Feeding system installed",
      "Veterinary protocols established",
    ],
    location: "Eastern Region, Ghana",
    amountInvested: 25000,
    currentBalance: 28750,
    backlog: [
      {
        id: "TASK-001",
        title: "Install automated watering system",
        status: "completed",
        priority: "high",
        dueDate: "2024-03-15",
      },
      {
        id: "TASK-002",
        title: "Set up veterinary clinic",
        status: "in-progress",
        priority: "high",
        dueDate: "2024-04-01",
      },
      {
        id: "TASK-003",
        title: "Complete fencing around perimeter",
        status: "in-progress",
        priority: "medium",
        dueDate: "2024-04-10",
      },
      {
        id: "TASK-004",
        title: "Train staff on biosecurity protocols",
        status: "pending",
        priority: "high",
        dueDate: "2024-04-15",
      },
      {
        id: "TASK-005",
        title: "Install backup power generator",
        status: "pending",
        priority: "medium",
        dueDate: "2024-04-20",
      },
    ],
  },
  {
    projectId: "PRJ-002",
    projectName: "Sutraman Pig Farm – Phase 2",
    description:
      "Second phase expansion including advanced breeding facilities and processing equipment for value-added products.",
    progress: 38,
    budget: {
      operational: 35000,
      capital: 55000,
    },
    balance: 42000,
    updates: ["Site preparation complete", "Initial infrastructure laid"],
    location: "Ashanti Region, Ghana",
    amountInvested: 20000,
    currentBalance: 21500,
    backlog: [
      {
        id: "TASK-006",
        title: "Complete land clearing and leveling",
        status: "completed",
        priority: "high",
        dueDate: "2024-03-01",
      },
      {
        id: "TASK-007",
        title: "Install processing equipment",
        status: "in-progress",
        priority: "high",
        dueDate: "2024-04-05",
      },
      {
        id: "TASK-008",
        title: "Build cold storage facility",
        status: "pending",
        priority: "high",
        dueDate: "2024-05-01",
      },
      {
        id: "TASK-009",
        title: "Set up quality control lab",
        status: "pending",
        priority: "medium",
        dueDate: "2024-05-15",
      },
    ],
  },
]

export const mockTransactions: Transaction[] = [
  {
    id: "TXN-001",
    date: "2024-03-15",
    description: "Initial deposit to PiggyVest account",
    amount: 15000,
    type: "Deposit",
  },
  {
    id: "TXN-002",
    date: "2024-03-16",
    description: "Investment in Sutraman Pig Farm – Phase 1",
    amount: 10000,
    type: "Investment",
  },
  {
    id: "TXN-003",
    date: "2024-03-20",
    description: "Additional deposit",
    amount: 20000,
    type: "Deposit",
  },
  {
    id: "TXN-004",
    date: "2024-03-22",
    description: "Investment in Sutraman Pig Farm – Phase 1",
    amount: 15000,
    type: "Investment",
  },
  {
    id: "TXN-005",
    date: "2024-04-05",
    description: "Investment in Sutraman Pig Farm – Phase 2",
    amount: 20000,
    type: "Investment",
  },
  {
    id: "TXN-006",
    date: "2024-04-12",
    description: "Deposit via mobile money",
    amount: 10000,
    type: "Deposit",
  },
]
