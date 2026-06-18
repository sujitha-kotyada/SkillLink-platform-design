import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Briefcase, User, Users } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router";

export function SignupPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get("role") || null;

  const [step, setStep] = useState<"role" | "details">(initialRole ? "details" : "role");
  const [role, setRole] = useState<"worker" | "customer" | null>(initialRole as "worker" | "customer" | null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });

  const handleRoleSelect = (selectedRole: "worker" | "customer") => {
    setRole(selectedRole);
    setStep("details");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock signup - redirect to appropriate dashboard
    if (role === "worker") {
      navigate("/worker/dashboard");
    } else {
      navigate("/customer/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-10 w-10 bg-primary rounded-lg flex items-center justify-center">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-2xl">SkillLink</span>
          </div>
          <p className="text-muted-foreground">Create your account</p>
        </div>

        {step === "role" ? (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-center mb-6">I want to...</h2>
            <Card
              className="cursor-pointer hover:border-primary hover:shadow-md transition-all"
              onClick={() => handleRoleSelect("worker")}
            >
              <CardContent className="pt-6 flex items-center gap-4">
                <div className="h-12 w-12 bg-primary-light rounded-full flex items-center justify-center shrink-0">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Offer My Skills</h3>
                  <p className="text-sm text-muted-foreground">
                    I'm a worker looking for opportunities
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card
              className="cursor-pointer hover:border-primary hover:shadow-md transition-all"
              onClick={() => handleRoleSelect("customer")}
            >
              <CardContent className="pt-6 flex items-center gap-4">
                <div className="h-12 w-12 bg-secondary-light rounded-full flex items-center justify-center shrink-0">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Find Workers</h3>
                  <p className="text-sm text-muted-foreground">
                    I'm looking to hire skilled workers
                  </p>
                </div>
              </CardContent>
            </Card>
            <p className="text-sm text-center text-muted-foreground mt-6">
              Already have an account?{" "}
              <button
                onClick={() => navigate("/login")}
                className="text-primary hover:underline"
              >
                Login
              </button>
            </p>
          </div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Sign Up as {role === "worker" ? "Worker" : "Customer"}</CardTitle>
              <CardDescription>Fill in your details to get started</CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-4">
                <Button type="submit" className="w-full bg-primary hover:bg-primary-hover">
                  Create Account
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() => setStep("role")}
                >
                  Back
                </Button>
              </CardFooter>
            </form>
          </Card>
        )}
      </div>
    </div>
  );
}
