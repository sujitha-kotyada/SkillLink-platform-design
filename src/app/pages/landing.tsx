import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Search, Briefcase, Star, Shield, Users, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router";

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
              <Briefcase className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl">SkillLink</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-foreground hover:text-primary">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-foreground hover:text-primary">
              How It Works
            </a>
            <a href="#about" className="text-sm text-foreground hover:text-primary">
              About
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => navigate("/login")}>
              Login
            </Button>
            <Button className="bg-primary hover:bg-primary-hover" onClick={() => navigate("/signup")}>
              Sign Up
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary-light/30 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Connecting Local Skills with Local Opportunities
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Find skilled workers in your area or offer your services to the community. SkillLink makes it easy to connect, hire, and grow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary-hover" onClick={() => navigate("/signup?role=customer")}>
                Find Workers
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/signup?role=worker")}>
                Offer Your Skills
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose SkillLink?</h2>
            <p className="text-lg text-muted-foreground">
              A trusted platform built for local communities
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="h-12 w-12 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Easy Search</h3>
                <p className="text-sm text-muted-foreground">
                  Find skilled workers by category, location, and availability in seconds
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="h-12 w-12 bg-secondary-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-semibold mb-2">Verified Reviews</h3>
                <p className="text-sm text-muted-foreground">
                  Read honest reviews from real customers before you hire
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="h-12 w-12 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-warning" />
                </div>
                <h3 className="font-semibold mb-2">Trusted Platform</h3>
                <p className="text-sm text-muted-foreground">
                  Safe and secure connections between workers and customers
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="h-12 w-12 bg-info/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-info" />
                </div>
                <h3 className="font-semibold mb-2">Local Community</h3>
                <p className="text-sm text-muted-foreground">
                  Support your local community by hiring nearby skilled workers
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="h-12 w-12 bg-secondary-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-semibold mb-2">Grow Your Business</h3>
                <p className="text-sm text-muted-foreground">
                  Workers can build their reputation and find more opportunities
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="h-12 w-12 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Multiple Categories</h3>
                <p className="text-sm text-muted-foreground">
                  From electricians to tutors, find all types of skilled workers
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of workers and customers in your community
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100" onClick={() => navigate("/signup")}>
            Sign Up Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2026 SkillLink. Connecting Local Skills with Local Opportunities.</p>
        </div>
      </footer>
    </div>
  );
}
