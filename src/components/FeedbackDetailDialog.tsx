import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, User, Calendar, AlertCircle, Clock, Send } from "lucide-react";
import { ExtendedFeedbackItem, FeedbackResponse, feedbackStore } from "@/stores/feedbackStore";
import { useAuth } from "@/contexts/AuthContext";

interface FeedbackDetailDialogProps {
  feedback: ExtendedFeedbackItem | null;
  isOpen: boolean;
  onClose: () => void;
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

const getStatusColor = (status: string) => {
  switch (status) {
    case "resolved": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
    case "in-progress": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
    case "pending": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
    case "closed": return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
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

export function FeedbackDetailDialog({ feedback, isOpen, onClose }: FeedbackDetailDialogProps) {
  const { user } = useAuth();
  const [replyMessage, setReplyMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  if (!feedback) return null;

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !replyMessage.trim()) return;

    try {
      setIsSending(true);
      // Simulate minimal delay to show feedback
      await new Promise((r) => setTimeout(r, 300));
      feedbackStore.addResponse(feedback.id, replyMessage.trim(), user.name);
      setReplyMessage("");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] animate-in fade-in-0 zoom-in-95 duration-200">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-primary" />
            Feedback Details
          </DialogTitle>
          <DialogDescription>
            View complete feedback information and admin responses
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[70vh] pr-4">
          <div className="space-y-6">
            {/* Feedback Details */}
            <Card className="transition-all duration-200 hover:shadow-md">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{feedback.title}</CardTitle>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="animate-in slide-in-from-left-2 duration-300">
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
                  <Badge className={`${getStatusColor(feedback.status)} animate-in slide-in-from-right-2 duration-300`}>
                    {feedback.status.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">{feedback.description}</p>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <span>{feedback.submittedBy}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{new Date(feedback.submittedAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>ID: #{feedback.id}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Admin Responses */}
            {feedback.responses && feedback.responses.length > 0 ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold">Admin Responses ({feedback.responses.length})</h3>
                </div>
                
                <div className="space-y-3">
                  {feedback.responses.map((response: FeedbackResponse, index: number) => (
                    <Card 
                      key={response.id} 
                      className="bg-primary/5 border-primary/20 transition-all duration-300 hover:shadow-md animate-in slide-in-from-bottom-2"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <CardContent className="pt-4">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <User className="h-4 w-4 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-sm">{response.respondedBy}</span>
                              <span className="text-xs text-muted-foreground">
                                {new Date(response.respondedAt).toLocaleDateString()} at{' '}
                                {new Date(response.respondedAt).toLocaleTimeString([], { 
                                  hour: '2-digit', 
                                  minute: '2-digit' 
                                })}
                              </span>
                            </div>
                            <p className="text-sm leading-relaxed">{response.message}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <Card className="bg-secondary/30">
                <CardContent className="pt-6 text-center">
                  <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground">No admin responses yet</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Our team will review your feedback and respond soon
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Reply box for users */}
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-base">Reply</CardTitle>
              </CardHeader>
              <CardContent>
                {user ? (
                  <form onSubmit={handleReply} className="space-y-3">
                    <Textarea
                      placeholder="Write your reply to the admin..."
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      className="min-h-[100px] resize-none"
                      disabled={isSending}
                    />
                    <div className="flex justify-end">
                      <Button
                        type="submit"
                        disabled={!replyMessage.trim() || isSending}
                        className="bg-gradient-primary hover:opacity-90 transition-opacity"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        {isSending ? "Sending..." : "Send Reply"}
                      </Button>
                    </div>
                  </form>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Please log in to reply to this conversation.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
