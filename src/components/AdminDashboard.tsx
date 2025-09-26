import { useState, useEffect } from "react";
import { FeedbackCard } from "./FeedbackCard";
import { ResponseDialog } from "./ResponseDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Filter, BarChart3, Users, MessageCircle, CheckCircle2 } from "lucide-react";
import { feedbackStore, ExtendedFeedbackItem } from "@/stores/feedbackStore";
import { toast } from "@/hooks/use-toast";

interface AdminDashboardProps {
  isAdmin?: boolean;
}

export function AdminDashboard({ isAdmin = true }: AdminDashboardProps) {
  const [feedbackList, setFeedbackList] = useState<ExtendedFeedbackItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [selectedFeedback, setSelectedFeedback] = useState<ExtendedFeedbackItem | null>(null);
  const [isResponseDialogOpen, setIsResponseDialogOpen] = useState(false);

  // Load feedback data and subscribe to changes
  useEffect(() => {
    const loadFeedback = () => {
      setFeedbackList(feedbackStore.getAllFeedback());
    };

    loadFeedback();
    const unsubscribe = feedbackStore.subscribe(loadFeedback);

    return unsubscribe;
  }, []);

  const filteredFeedback = feedbackList.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.submittedBy.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || item.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleStatusChange = (id: string, newStatus: ExtendedFeedbackItem["status"]) => {
    feedbackStore.updateFeedbackStatus(id, newStatus);
    toast({
      title: "Status Updated",
      description: `Feedback status has been updated to ${newStatus.replace("-", " ")}.`,
    });
  };

  const handleRespond = (id: string) => {
    const feedback = feedbackStore.getFeedbackById(id);
    if (feedback) {
      setSelectedFeedback(feedback);
      setIsResponseDialogOpen(true);
    }
  };

  const handleSubmitResponse = (feedbackId: string, message: string, respondedBy: string) => {
    feedbackStore.addResponse(feedbackId, message, respondedBy);
    toast({
      title: "Response Sent",
      description: "Your response has been sent to the community member.",
    });
  };

  // Statistics
  const stats = {
    total: feedbackList.length,
    pending: feedbackList.filter(item => item.status === "pending").length,
    inProgress: feedbackList.filter(item => item.status === "in-progress").length,
    resolved: feedbackList.filter(item => item.status === "resolved").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            {isAdmin ? "Admin Dashboard" : "My Feedback"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {isAdmin ? "Manage and respond to community feedback" : "Track your submitted feedback"}
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-soft bg-gradient-card border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Feedback</CardTitle>
            <MessageCircle className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-soft bg-gradient-card border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <BarChart3 className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{stats.pending}</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-soft bg-gradient-card border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.inProgress}</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-soft bg-gradient-card border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{stats.resolved}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Feedback</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="resolved">Resolved</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {/* Filters */}
          <Card className="shadow-soft bg-gradient-card border-0">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filters & Search
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search feedback..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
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
                
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Feedback List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredFeedback.length > 0 ? (
              filteredFeedback.map((feedback) => (
                <FeedbackCard
                  key={feedback.id}
                  feedback={feedback}
                  isAdmin={isAdmin}
                  onRespond={handleRespond}
                  onStatusChange={handleStatusChange}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">No feedback matches your current filters.</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="pending">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {feedbackList
              .filter(item => item.status === "pending")
              .map((feedback) => (
                <FeedbackCard
                  key={feedback.id}
                  feedback={feedback}
                  isAdmin={isAdmin}
                  onRespond={handleRespond}
                  onStatusChange={handleStatusChange}
                />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="in-progress">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {feedbackList
              .filter(item => item.status === "in-progress")
              .map((feedback) => (
                <FeedbackCard
                  key={feedback.id}
                  feedback={feedback}
                  isAdmin={isAdmin}
                  onRespond={handleRespond}
                  onStatusChange={handleStatusChange}
                />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="resolved">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {feedbackList
              .filter(item => item.status === "resolved")
              .map((feedback) => (
                <FeedbackCard
                  key={feedback.id}
                  feedback={feedback}
                  isAdmin={isAdmin}
                  onRespond={handleRespond}
                  onStatusChange={handleStatusChange}
                />
              ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Response Dialog */}
      <ResponseDialog
        feedback={selectedFeedback}
        isOpen={isResponseDialogOpen}
        onClose={() => {
          setIsResponseDialogOpen(false);
          setSelectedFeedback(null);
        }}
        onSubmitResponse={handleSubmitResponse}
      />
    </div>
  );
}