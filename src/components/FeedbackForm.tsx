import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "@/hooks/use-toast";
import { Send, MessageSquarePlus } from "lucide-react";
import { feedbackStore } from "@/stores/feedbackStore";
import { useAuth } from "@/hooks/useAuth";

interface FeedbackFormData {
  title: string;
  description: string;
  category: "complaint" | "suggestion" | "request";
  priority: "low" | "medium" | "high" | "urgent";
  submittedBy: string;
}

interface FeedbackFormProps {
  onSubmit?: (data: FeedbackFormData) => void;
}

export function FeedbackForm({ onSubmit }: FeedbackFormProps) {
  const { user } = useAuth();
  const [formData, setFormData] = useState<FeedbackFormData>({
    title: "",
    description: "",
    category: "suggestion",
    priority: "medium",
    submittedBy: user?.name || "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.description.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to submit feedback.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Save to feedback store
      const newFeedback = feedbackStore.addFeedback({
        title: formData.title,
        description: formData.description,
        category: formData.category,
        priority: formData.priority,
        submittedBy: user.name,
        status: "pending"
      });
      
      // Call optional callback
      onSubmit?.(formData);
      
      toast({
        title: "Feedback Submitted Successfully!",
        description: `Your ${formData.category} has been submitted and assigned ID #${newFeedback.id}. We'll review it and get back to you soon.`,
      });
      
      // Reset form
      setFormData({
        title: "",
        description: "",
        category: "suggestion",
        priority: "medium",
        submittedBy: user.name,
      });
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your feedback. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="shadow-medium bg-gradient-card border-0">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <MessageSquarePlus className="h-5 w-5 text-primary" />
          <CardTitle className="text-xl">Submit Feedback</CardTitle>
        </div>
        <CardDescription>
          Share your suggestions, complaints, or requests with our team
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {user && (
            <div className="p-3 bg-secondary/30 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Submitting as: <span className="font-medium text-foreground">{user.name}</span>
              </p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Brief summary of your feedback"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select 
              value={formData.category} 
              onValueChange={(value: FeedbackFormData["category"]) => 
                setFormData(prev => ({ ...prev, category: value }))
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="suggestion">Suggestion</SelectItem>
                <SelectItem value="complaint">Complaint</SelectItem>
                <SelectItem value="request">Request</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label>Priority Level</Label>
            <RadioGroup 
              value={formData.priority} 
              onValueChange={(value: FeedbackFormData["priority"]) => 
                setFormData(prev => ({ ...prev, priority: value }))
              }
              className="flex flex-wrap gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="low" id="low" />
                <Label htmlFor="low" className="text-sm">Low</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="medium" id="medium" />
                <Label htmlFor="medium" className="text-sm">Medium</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="high" id="high" />
                <Label htmlFor="high" className="text-sm">High</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="urgent" id="urgent" />
                <Label htmlFor="urgent" className="text-sm text-urgent">Urgent</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Please provide detailed information about your feedback..."
              className="min-h-[120px] resize-none"
              required
            />
          </div>

          <Button 
            type="submit" 
            className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              "Submitting..."
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Submit Feedback
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}