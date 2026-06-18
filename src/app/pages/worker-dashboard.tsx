import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { JobCard } from "../components/job-card";
import { ReviewCard } from "../components/review-card";
import { StatusBadge } from "../components/status-badge";
import { CategoryBadge } from "../components/category-badge";
import { Briefcase, LogOut, Star, TrendingUp, Eye, Settings } from "lucide-react";
import { useNavigate } from "react-router";

const mockJobs = [
  {
    id: "1",
    title: "Need Electrician for Home Wiring",
    description: "Looking for an experienced electrician to rewire my 2BHK apartment",
    location: "Mumbai, Maharashtra",
    budget: "₹8,000 - ₹12,000",
    category: "electrician",
    postedDate: "2 days ago",
  },
  {
    id: "2",
    title: "Electrical Repair Work",
    description: "Multiple electrical outlets not working, need urgent repair",
    location: "Mumbai, Maharashtra",
    budget: "₹2,000 - ₹4,000",
    category: "electrician",
    postedDate: "1 day ago",
  },
];

const mockReviews = [
  {
    userName: "Amit Verma",
    rating: 5,
    comment: "Excellent work! Very professional and completed the job on time. Highly recommended!",
    date: "2 weeks ago",
  },
  {
    userName: "Sneha Gupta",
    rating: 4,
    comment: "Good service, but took a bit longer than expected. Overall satisfied with the work.",
    date: "1 month ago",
  },
];

export function WorkerDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-muted">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl">SkillLink</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <button className="text-sm font-medium text-primary">Dashboard</button>
              <button className="text-sm text-muted-foreground hover:text-primary">Profile</button>
              <button className="text-sm text-muted-foreground hover:text-primary">Jobs</button>
              <button className="text-sm text-muted-foreground hover:text-primary">Reviews</button>
            </nav>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Profile Summary */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="text-2xl">RK</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center gap-3 mb-3">
                  <h2 className="text-2xl font-bold">Rajesh Kumar</h2>
                  <StatusBadge status="available" />
                </div>
                <CategoryBadge category="Electrician" />
                <p className="text-muted-foreground mt-2">8 years of experience</p>
                <p className="text-muted-foreground">Mumbai, Maharashtra</p>
                <div className="flex items-center gap-1 mt-2">
                  <Star className="h-5 w-5 fill-warning text-warning" />
                  <span className="font-semibold text-lg">4.8</span>
                  <span className="text-muted-foreground">(45 reviews)</span>
                </div>
              </div>
              <Button className="bg-primary hover:bg-primary-hover">
                Edit Profile
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-primary-light rounded-full flex items-center justify-center shrink-0">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">234</p>
                  <p className="text-sm text-muted-foreground">Profile Views</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-secondary-light rounded-full flex items-center justify-center shrink-0">
                  <Briefcase className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">67</p>
                  <p className="text-sm text-muted-foreground">Jobs Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-warning/10 rounded-full flex items-center justify-center shrink-0">
                  <TrendingUp className="h-6 w-6 text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold">92%</p>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Available Jobs */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Available Jobs for You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockJobs.map((job) => (
              <JobCard key={job.id} {...job} />
            ))}
          </div>
        </div>

        {/* Recent Reviews */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Recent Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockReviews.map((review, idx) => (
              <ReviewCard key={idx} {...review} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
