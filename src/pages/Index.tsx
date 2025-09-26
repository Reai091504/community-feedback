import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { MessageSquarePlus, Shield, Users, TrendingUp, CheckCircle2, Clock, AlertTriangle, Star, ArrowRight, Zap, Heart } from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: MessageSquarePlus,
      title: "Easy Feedback Submission",
      description: "Submit complaints, suggestions, and requests with a simple, intuitive form"
    },
    {
      icon: Shield,
      title: "Admin Management",
      description: "Comprehensive dashboard for admins to track, respond, and resolve issues"
    },
    {
      icon: Users,
      title: "Community Focused",
      description: "Built for communities, organizations, and teams to improve communication"
    },
    {
      icon: TrendingUp,
      title: "Track Progress",
      description: "Monitor feedback status from submission to resolution"
    }
  ];

  const stats = [
    {
      icon: MessageSquarePlus,
      label: "Total Feedback",
      value: "1,247",
      color: "text-primary"
    },
    {
      icon: CheckCircle2,
      label: "Resolved Issues",
      value: "983",
      color: "text-success"
    },
    {
      icon: Clock,
      label: "Pending Review",
      value: "164",
      color: "text-warning"
    },
    {
      icon: AlertTriangle,
      label: "Urgent Items",
      value: "12",
      color: "text-urgent"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-5"></div>
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative container mx-auto max-w-4xl">
          <Badge variant="outline" className="mb-4 animate-in slide-in-from-top-2 duration-500">
            Community Feedback System
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent animate-in slide-in-from-bottom-2 duration-700">
            Your Voice Matters
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed animate-in slide-in-from-bottom-2 duration-700" style={{ animationDelay: '200ms' }}>
            A modern platform for community feedback, complaints, and suggestions. 
            Streamline communication between residents and management with our intuitive system.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in slide-in-from-bottom-2 duration-700" style={{ animationDelay: '400ms' }}>
            <Button asChild size="lg" className="bg-gradient-primary hover:opacity-90 shadow-medium transition-all duration-300 hover:scale-105 hover:shadow-lg group">
              <Link to="/submit">
                <MessageSquarePlus className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                Submit Feedback
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="shadow-soft transition-all duration-300 hover:scale-105 hover:shadow-md group">
              <Link to="/admin-login">
                <Shield className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                Admin Access
              </Link>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground animate-in fade-in-0 duration-1000" style={{ animationDelay: '600ms' }}>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span>Trusted by 1000+ communities</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-primary" />
              <span>Real-time responses</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="h-4 w-4 text-red-500" />
              <span>Community focused</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card 
                key={index} 
                className="text-center shadow-soft bg-gradient-card border-0 transition-all duration-500 hover:scale-105 hover:shadow-md animate-in slide-in-from-bottom-2"
                style={{ animationDelay: `${800 + index * 100}ms` }}
              >
                <CardContent className="pt-6">
                  <stat.icon className={`h-8 w-8 mx-auto mb-3 ${stat.color} transition-transform duration-300 hover:scale-110`} />
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-in slide-in-from-bottom-2 duration-700" style={{ animationDelay: '1200ms' }}>
              Everything You Need
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-in slide-in-from-bottom-2 duration-700" style={{ animationDelay: '1400ms' }}>
              Our comprehensive feedback system provides all the tools needed for effective community communication
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="shadow-soft hover:shadow-medium transition-all duration-500 bg-gradient-card border-0 group hover:scale-105 animate-in slide-in-from-bottom-2"
                style={{ animationDelay: `${1600 + index * 150}ms` }}
              >
                <CardHeader className="text-center">
                  <feature.icon className="h-12 w-12 text-primary mx-auto mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6" />
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-secondary/30 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="container mx-auto max-w-4xl text-center relative">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-in slide-in-from-bottom-2 duration-700" style={{ animationDelay: '2200ms' }}>
            Ready to Get Started?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-in slide-in-from-bottom-2 duration-700" style={{ animationDelay: '2400ms' }}>
            Join thousands of communities already using our feedback system to improve communication and resolve issues faster.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in slide-in-from-bottom-2 duration-700" style={{ animationDelay: '2600ms' }}>
            <Button asChild size="lg" className="bg-gradient-primary hover:opacity-90 shadow-medium transition-all duration-300 hover:scale-105 hover:shadow-lg group">
              <Link to="/submit">
                <MessageSquarePlus className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                Start Submitting Feedback
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="shadow-soft transition-all duration-300 hover:scale-105 hover:shadow-md group">
              <Link to="/admin-login">
                <Shield className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                Admin Access
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
