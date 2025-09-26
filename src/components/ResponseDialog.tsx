import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Send, MessageCircle, User, Calendar, AlertCircle } from "lucide-react";
import { ExtendedFeedbackItem, FeedbackResponse } from "@/stores/feedbackStore";
import { useAuth } from "@/hooks/useAuth";

interface ResponseDialogProps {
  feedback: ExtendedFeedbackItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmitResponse: (feedbackId: string, message: string, respondedBy: string) => void;
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "urgent": return "text-red-600";
    case "high": return "text-orange-600";
    case "medium": return "text-blue-600";
    case "low": return "text-gray-600";
    default: return "text-gray-600";
  }
};

const getCategoryLabel = (category: string) => {
  switch (category) {
    case "complaint": return "Complaint";
    case "suggestion": return "Suggestion";
    case "request": return "Request";
    default: return category;
  }
};

export function ResponseDialog({ feedback, isOpen, onClose, onSubmitResponse }: ResponseDialogProps) {
  const [responseMessage, setResponseMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!responseMessage.trim() || !feedback || !user) return;

    setIsSubmitting(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      onSubmitResponse(feedback.id, responseMessage.trim(), user.name);
      setResponseMessage("");
      onClose();
    } catch (error) {
      console.error("Error submitting response:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!feedback) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-primary" />
            Respond to Feedback
          </DialogTitle>
          <DialogDescription>
            Review the feedback details and provide a response to the community member.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Feedback Details */}
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <CardTitle className="text-lg">{feedback.title}</CardTitle>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline">
                      {getCategoryLabel(feedback.category)}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <AlertCircle className={`h-3 w-3 ${getPriorityColor(feedback.priority)}`} />
                      <span className={`text-sm font-medium capitalize ${getPriorityColor(feedback.priority)}`}>
                        {feedback.priority}
                      </span>
                    </div>
                  </div>
                </div>
                <Badge variant={feedback.status === 'resolved' ? 'default' : 'secondary'}>
                  {feedback.status.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{feedback.description}</p>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  <span>{feedback.submittedBy}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{new Date(feedback.submittedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Previous Responses */}
          {feedback.responses && feedback.responses.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Previous Responses</h3>
              <div className="space-y-3">
                {feedback.responses.map((response: FeedbackResponse) => (
                  <Card key={response.id} className="bg-secondary/30">
                    <CardContent className="pt-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <p className="text-sm">{response.message}</p>
                          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                            <span className="font-medium">{response.respondedBy}</span>
                            <span>•</span>
                            <span>{new Date(response.respondedAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <Separator />
            </div>
          )}

          {/* Response Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="response">Your Response</Label>
              <Textarea
                id="response"
                placeholder="Type your response to this feedback..."
                value={responseMessage}
                onChange={(e) => setResponseMessage(e.target.value)}
                className="min-h-[120px] resize-none"
                disabled={isSubmitting}
              />
            </div>
          </form>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit}
            disabled={!responseMessage.trim() || isSubmitting}
            className="bg-gradient-primary hover:opacity-90"
          >
            {isSubmitting ? (
              "Sending..."
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Send Response
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
