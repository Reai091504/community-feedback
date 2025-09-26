import { useState, useEffect } from "react";
import { FeedbackCard } from "@/components/FeedbackCard";
import { FeedbackDetailDialog } from "@/components/FeedbackDetailDialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Filter, History, MessageSquarePlus, ArrowLeft } from "lucide-react";
import { feedbackStore, ExtendedFeedbackItem } from "@/stores/feedbackStore";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

const FeedbackHistory = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [userFeedback, setUserFeedback] = useState<ExtendedFeedbackItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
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

  const filteredFeedback = userFeedback.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleViewDetails = (id: string) => {
    const feedback = feedbackStore.getFeedbackById(id);
    if (feedback) {
      setSelectedFeedback(feedback);
      setIsDetailDialogOpen(true);
    }
  };

  // Statistics
  const stats = {
    total: userFeedback.length,
    pending: userFeedback.filter(item => item.status === "pending").length,
    inProgress: userFeedback.filter(item => item.status === "in-progress").length,
    resolved: userFeedback.filter(item => item.status === "resolved").length,
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 animate-in slide-in-from-top-2 duration-500">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 hover:bg-accent transition-colors duration-200"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              My Feedback History
            </h1>
            <p className="text-muted-foreground mt-1">
              Track all your submitted feedback and responses from our team
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Submitted", value: stats.total, color: "text-primary", delay: "0ms" },
            { label: "Pending Review", value: stats.pending, color: "text-yellow-600", delay: "100ms" },
            { label: "In Progress", value: stats.inProgress, color: "text-blue-600", delay: "200ms" },
            { label: "Resolved", value: stats.resolved, color: "text-green-600", delay: "300ms" }
          ].map((stat, index) => (
            <Card 
              key={stat.label} 
              className="shadow-soft bg-gradient-card border-0 transition-all duration-300 hover:shadow-md animate-in slide-in-from-bottom-2"
              style={{ animationDelay: stat.delay }}
            >
              <CardContent className="pt-6 text-center">
                <div className={`text-2xl font-bold mb-1 ${stat.color}`}>{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6 animate-in slide-in-from-top-2 duration-500" style={{ animationDelay: "400ms" }}>
            <TabsTrigger value="all" className="transition-all duration-200">All Feedback</TabsTrigger>
            <TabsTrigger value="pending" className="transition-all duration-200">Pending</TabsTrigger>
            <TabsTrigger value="in-progress" className="transition-all duration-200">In Progress</TabsTrigger>
            <TabsTrigger value="resolved" className="transition-all duration-200">Resolved</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            {/* Filters */}
            <Card className="shadow-soft bg-gradient-card border-0 animate-in slide-in-from-top-2 duration-500" style={{ animationDelay: "500ms" }}>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Search & Filter
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search your feedback..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="transition-all duration-200 focus:ring-2 focus:ring-primary/20">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Feedback List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredFeedback.length > 0 ? (
                filteredFeedback.map((feedback, index) => (
                  <div 
                    key={feedback.id} 
                    className="animate-in slide-in-from-bottom-2 duration-500"
                    style={{ animationDelay: `${600 + index * 100}ms` }}
                  >
                    <FeedbackCard
                      feedback={feedback}
                      isAdmin={false}
                      onRespond={handleViewDetails}
                      onStatusChange={() => {}} // Users can't change status
                    />
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12 animate-in fade-in-0 duration-500" style={{ animationDelay: "600ms" }}>
                  <MessageSquarePlus className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-semibold mb-2">No feedback found</h3>
                  <p className="text-muted-foreground mb-4">
                    {searchTerm || statusFilter !== "all" 
                      ? "Try adjusting your search or filter criteria" 
                      : "You haven't submitted any feedback yet"}
                  </p>
                  <Button 
                    onClick={() => navigate("/submit")}
                    className="bg-gradient-primary hover:opacity-90 transition-opacity duration-200"
                  >
                    Submit Your First Feedback
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Status-specific tabs */}
          {["pending", "in-progress", "resolved"].map(status => (
            <TabsContent key={status} value={status}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {userFeedback
                  .filter(item => item.status === status)
                  .map((feedback, index) => (
                    <div 
                      key={feedback.id} 
                      className="animate-in slide-in-from-bottom-2 duration-500"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <FeedbackCard
                        feedback={feedback}
                        isAdmin={false}
                        onRespond={handleViewDetails}
                        onStatusChange={() => {}}
                      />
                    </div>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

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

export default FeedbackHistory;
