import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, Calendar, User, AlertCircle } from "lucide-react";

export interface FeedbackItem {
  id: string;
  title: string;
  description: string;
  category: "complaint" | "suggestion" | "request";
  priority: "low" | "medium" | "high" | "urgent";
  status: "pending" | "in-progress" | "resolved" | "closed";
  submittedBy: string;
  submittedAt: string;
  responses?: number;
}

interface FeedbackCardProps {
  feedback: FeedbackItem;
  isAdmin?: boolean;
  onRespond?: (id: string) => void;
  onStatusChange?: (id: string, status: FeedbackItem["status"]) => void;
}

interface ExtendedFeedbackCardProps {
  feedback: any; // Accept both FeedbackItem and ExtendedFeedbackItem
  isAdmin?: boolean;
  onRespond?: (id: string) => void;
  onStatusChange?: (id: string, status: FeedbackItem["status"]) => void;
}

const getStatusVariant = (status: FeedbackItem["status"]) => {
  switch (status) {
    case "resolved": return "default";
    case "in-progress": return "secondary";
    case "pending": return "outline";
    case "closed": return "destructive";
    default: return "outline";
  }
};

const getStatusColor = (status: FeedbackItem["status"]) => {
  switch (status) {
    case "resolved": return "text-success";
    case "in-progress": return "text-primary";
    case "pending": return "text-warning";
    case "closed": return "text-muted-foreground";
    default: return "text-muted-foreground";
  }
};

const getPriorityColor = (priority: FeedbackItem["priority"]) => {
  switch (priority) {
    case "urgent": return "text-urgent";
    case "high": return "text-warning";
    case "medium": return "text-primary";
    case "low": return "text-muted-foreground";
    default: return "text-muted-foreground";
  }
};

const getCategoryLabel = (category: FeedbackItem["category"]) => {
  switch (category) {
    case "complaint": return "Complaint";
    case "suggestion": return "Suggestion";
    case "request": return "Request";
  }
};

export function FeedbackCard({ feedback, isAdmin = false, onRespond, onStatusChange }: ExtendedFeedbackCardProps) {
  // Handle both response formats (number or array)
  const responseCount = Array.isArray(feedback.responses) 
    ? feedback.responses.length 
    : feedback.responses || 0;
  return (
    <Card className="shadow-soft hover:shadow-medium transition-all duration-300 bg-gradient-card border-0">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg font-semibold leading-tight mb-2">{feedback.title}</CardTitle>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="text-xs">
                {getCategoryLabel(feedback.category)}
              </Badge>
              <div className="flex items-center gap-1">
                <AlertCircle className={`h-3 w-3 ${getPriorityColor(feedback.priority)}`} />
                <span className={`text-xs font-medium capitalize ${getPriorityColor(feedback.priority)}`}>
                  {feedback.priority}
                </span>
              </div>
            </div>
          </div>
          <Badge variant={getStatusVariant(feedback.status)} className={getStatusColor(feedback.status)}>
            {feedback.status.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="pb-4">
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
          {feedback.description}
        </p>
        
        <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <User className="h-3 w-3" />
            <span>{feedback.submittedBy}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{new Date(feedback.submittedAt).toLocaleDateString()}</span>
          </div>
          {responseCount > 0 && (
            <div className="flex items-center gap-1">
              <MessageCircle className="h-3 w-3" />
              <span>{responseCount} response{responseCount !== 1 ? 's' : ''}</span>
            </div>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="pt-0 flex gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1"
          onClick={() => onRespond?.(feedback.id)}
        >
          <MessageCircle className="h-3 w-3 mr-1" />
          {isAdmin ? 'Respond' : 'View Details'}
        </Button>
        
        {isAdmin && feedback.status !== "resolved" && (
          <Button 
            variant="default" 
            size="sm"
            onClick={() => onStatusChange?.(feedback.id, "resolved")}
            className="bg-gradient-primary hover:opacity-90"
          >
            Mark Resolved
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}