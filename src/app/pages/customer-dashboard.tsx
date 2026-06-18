import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { WorkerCard } from "../components/worker-card";
import { JobCard } from "../components/job-card";
import { Briefcase, LogOut, Search, Plus, BookmarkIcon, Settings } from "lucide-react";
import { useNavigate } from "react-router";

const mockWorkers = [
  {
    id: "1",
    name: "Rajesh Kumar",
    category: "electrician",
    experience: "8 years",
    rating: 4.8,
    reviewCount: 45,
    status: "available" as const,
    location: "Mumbai, Maharashtra",
  },
  {
    id: "2",
    name: "Priya Sharma",
    category: "tutor",
    experience: "5 years",
    rating: 4.9,
    reviewCount: 67,
    status: "available" as const,
    location: "Delhi, NCR",
  },
  {
    id: "3",
    name: "Amit Patel",
    category: "plumber",
    experience: "12 years",
    rating: 4.7,
    reviewCount: 89,
    status: "busy" as const,
    location: "Bangalore, Karnataka",
  },
];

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
];

export function CustomerDashboard() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredWorkers = mockWorkers.filter((worker) => {
    const matchesSearch = worker.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || worker.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
              <button className="text-sm text-muted-foreground hover:text-primary" onClick={() => navigate("/customer/search")}>
                Search Workers
              </button>
              <button className="text-sm text-muted-foreground hover:text-primary" onClick={() => navigate("/customer/post-job")}>
                Post Job
              </button>
              <button className="text-sm text-muted-foreground hover:text-primary">My Jobs</button>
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
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back!</h1>
          <p className="text-muted-foreground">Find skilled workers for your projects</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/customer/search")}>
            <CardContent className="pt-6 flex items-center gap-4">
              <div className="h-12 w-12 bg-primary-light rounded-full flex items-center justify-center shrink-0">
                <Search className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Search Workers</h3>
                <p className="text-sm text-muted-foreground">Find skilled workers in your area</p>
              </div>
            </CardContent>
          </Card>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/customer/post-job")}>
            <CardContent className="pt-6 flex items-center gap-4">
              <div className="h-12 w-12 bg-secondary-light rounded-full flex items-center justify-center shrink-0">
                <Plus className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Post a Job</h3>
                <p className="text-sm text-muted-foreground">Let workers come to you</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Quick Search</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search by name or skill..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="md:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="electrician">Electrician</SelectItem>
                  <SelectItem value="plumber">Plumber</SelectItem>
                  <SelectItem value="carpenter">Carpenter</SelectItem>
                  <SelectItem value="mechanic">Mechanic</SelectItem>
                  <SelectItem value="driver">Driver</SelectItem>
                  <SelectItem value="tutor">Tutor</SelectItem>
                  <SelectItem value="tailor">Tailor</SelectItem>
                  <SelectItem value="farmer">Farmer</SelectItem>
                  <SelectItem value="freelancer">Freelancer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Available Workers */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Available Workers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorkers.map((worker) => (
              <WorkerCard key={worker.id} {...worker} />
            ))}
          </div>
        </div>

        {/* Your Posted Jobs */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Your Posted Jobs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockJobs.map((job) => (
              <JobCard key={job.id} {...job} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
