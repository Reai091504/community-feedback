import { useState, useEffect } from "react";
import { FeedbackForm } from "@/components/FeedbackForm";
import { FeedbackCard } from "@/components/FeedbackCard";
import { FeedbackDetailDialog } from "@/components/FeedbackDetailDialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquarePlus, History, Eye } from "lucide-react";
import { feedbackStore, ExtendedFeedbackItem } from "@/stores/feedbackStore";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const Submit = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [userFeedback, setUserFeedback] = useState<ExtendedFeedbackItem[]>([]);
  const [selectedFeedback, setSelectedFeedback] = useState<ExtendedFeedbackItem | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);

  // Load user's feedback
  useEffect(() => {
    if (user) {
      const loadUserFeedback = () => {
        setUserFeedback(feedbackStore.getFeedbackByUser(user.name));
      };

      loadUserFeedback();
      const unsubscribe = feedbackStore.subscribe(loadUserFeedback);

      return unsubscribe;
    }
  }, [user]);

  const handleFeedbackSubmit = (data: any) => {
    // Feedback is now handled in the FeedbackForm component
    console.log("Feedback submitted:", data);
  };

  const handleViewDetails = (id: string) => {
    const feedback = feedbackStore.getFeedbackById(id);
    if (feedback) {
      setSelectedFeedback(feedback);
      setIsDetailDialogOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-2">
            Submit Feedback
          </h1>
          <p className="text-muted-foreground">
            Help us improve by sharing your thoughts, suggestions, or concerns
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Feedback Form */}
          <div>
            <FeedbackForm onSubmit={handleFeedbackSubmit} />
          </div>

          {/* User's Previous Feedback */}
          <div>
            <Card className="shadow-soft bg-gradient-card border-0">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <History className="h-5 w-5 text-primary" />
                      Your Feedback History
                    </CardTitle>
                    <CardDescription>
                      Track the status of your previously submitted feedback
                    </CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate("/feedback-history")}
                    className="transition-all duration-200 hover:bg-accent"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {userFeedback.length > 0 ? (
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {userFeedback.map((feedback) => (
                      <div key={feedback.id} className="border rounded-lg p-4 bg-background/50">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <h4 className="font-medium text-sm">{feedback.title}</h4>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            feedback.status === 'resolved' ? 'bg-green-100 text-green-800' :
                            feedback.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                            feedback.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {feedback.status.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                          {feedback.description}
                        </p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>ID: #{feedback.id}</span>
                          <span>{new Date(feedback.submittedAt).toLocaleDateString()}</span>
                          <div className="flex items-center gap-2">
                            {feedback.responses && feedback.responses.length > 0 && (
                              <span className="text-primary font-medium">
                                {feedback.responses.length} response{feedback.responses.length !== 1 ? 's' : ''}
                              </span>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleViewDetails(feedback.id)}
                              className="h-6 px-2 text-xs hover:bg-accent transition-colors duration-200"
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <MessageSquarePlus className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      No feedback submitted yet. Submit your first feedback using the form on the left!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Feedback Detail Dialog */}
        <FeedbackDetailDialog
          feedback={selectedFeedback}
          isOpen={isDetailDialogOpen}
          onClose={() => {
            setIsDetailDialogOpen(false);
            setSelectedFeedback(null);
          }}
        />
      </div>
    </div>
  );
};

export default Submit;