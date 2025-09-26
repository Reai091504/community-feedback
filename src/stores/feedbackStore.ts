export interface FeedbackResponse {
  id: string;
  feedbackId: string;
  message: string;
  respondedBy: string;
  respondedAt: string;
}

export interface ExtendedFeedbackItem {
  id: string;
  title: string;
  description: string;
  category: "complaint" | "suggestion" | "request";
  priority: "low" | "medium" | "high" | "urgent";
  status: "pending" | "in-progress" | "resolved" | "closed";
  submittedBy: string;
  submittedAt: string;
  responses?: FeedbackResponse[];
}

// Initial mock data
const initialFeedback: ExtendedFeedbackItem[] = [
  {
    id: "1",
    title: "Improve parking availability",
    description: "There aren't enough parking spots near the main building. Many residents struggle to find parking after work hours.",
    category: "complaint",
    priority: "high",
    status: "pending",
    submittedBy: "Sarah Johnson",
    submittedAt: "2024-01-20",
    responses: []
  },
  {
    id: "2", 
    title: "Add more recycling bins",
    description: "We need more recycling stations throughout the community. Currently, there are only a few, making it inconvenient to properly dispose of recyclables.",
    category: "suggestion",
    priority: "medium",
    status: "in-progress",
    submittedBy: "Mike Chen",
    submittedAt: "2024-01-18",
    responses: [
      {
        id: "r1",
        feedbackId: "2",
        message: "Thank you for this suggestion. We're currently evaluating locations for additional recycling stations.",
        respondedBy: "Admin User",
        respondedAt: "2024-01-19"
      }
    ]
  },
  {
    id: "3",
    title: "Repair broken streetlight on Oak Ave",
    description: "The streetlight at the corner of Oak Avenue and Main Street has been out for over a week. This creates a safety concern for evening walkers.",
    category: "request",
    priority: "urgent",
    status: "resolved",
    submittedBy: "Emily Rodriguez",
    submittedAt: "2024-01-15",
    responses: [
      {
        id: "r2",
        feedbackId: "3",
        message: "We've contacted the maintenance team and they will fix this today.",
        respondedBy: "Admin User",
        respondedAt: "2024-01-16"
      },
      {
        id: "r3",
        feedbackId: "3",
        message: "The streetlight has been repaired and is now working properly. Thank you for reporting this issue!",
        respondedBy: "Admin User",
        respondedAt: "2024-01-17"
      }
    ]
  }
];

class FeedbackStore {
  private storageKey = 'community-feedback-data';
  private listeners: (() => void)[] = [];

  constructor() {
    // Initialize with mock data if no data exists
    if (!localStorage.getItem(this.storageKey)) {
      this.saveFeedback(initialFeedback);
    }
  }

  // Get all feedback
  getAllFeedback(): ExtendedFeedbackItem[] {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? JSON.parse(stored) : initialFeedback;
  }

  // Get feedback by user
  getFeedbackByUser(userName: string): ExtendedFeedbackItem[] {
    return this.getAllFeedback().filter(item => item.submittedBy === userName);
  }

  // Add new feedback
  addFeedback(feedback: Omit<ExtendedFeedbackItem, 'id' | 'submittedAt' | 'responses'>): ExtendedFeedbackItem {
    const allFeedback = this.getAllFeedback();
    const newFeedback: ExtendedFeedbackItem = {
      ...feedback,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
      responses: []
    };
    
    const updatedFeedback = [newFeedback, ...allFeedback];
    this.saveFeedback(updatedFeedback);
    this.notifyListeners();
    
    return newFeedback;
  }

  // Update feedback status
  updateFeedbackStatus(id: string, status: ExtendedFeedbackItem["status"]): void {
    const allFeedback = this.getAllFeedback();
    const updatedFeedback = allFeedback.map(item =>
      item.id === id ? { ...item, status } : item
    );
    
    this.saveFeedback(updatedFeedback);
    this.notifyListeners();
  }

  // Add response to feedback
  addResponse(feedbackId: string, message: string, respondedBy: string): void {
    const allFeedback = this.getAllFeedback();
    const response: FeedbackResponse = {
      id: Date.now().toString(),
      feedbackId,
      message,
      respondedBy,
      respondedAt: new Date().toISOString()
    };

    const updatedFeedback = allFeedback.map(item => {
      if (item.id === feedbackId) {
        return {
          ...item,
          responses: [...(item.responses || []), response],
          status: item.status === 'pending' ? 'in-progress' as const : item.status
        };
      }
      return item;
    });

    this.saveFeedback(updatedFeedback);
    this.notifyListeners();
  }

  // Get feedback by ID
  getFeedbackById(id: string): ExtendedFeedbackItem | undefined {
    return this.getAllFeedback().find(item => item.id === id);
  }

  // Subscribe to changes
  subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private saveFeedback(feedback: ExtendedFeedbackItem[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(feedback));
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener());
  }

  // Clear all data (for testing)
  clearAll(): void {
    localStorage.removeItem(this.storageKey);
    this.notifyListeners();
  }
}

export const feedbackStore = new FeedbackStore();
