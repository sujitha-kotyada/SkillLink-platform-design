import { Card, CardContent, CardFooter } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { CategoryBadge } from "./category-badge";
import { StatusBadge } from "./status-badge";
import { Star, Phone, MessageCircle } from "lucide-react";

interface WorkerCardProps {
  id: string;
  name: string;
  category: string;
  experience: string;
  rating: number;
  reviewCount: number;
  status: "available" | "busy" | "offline";
  location: string;
  avatar?: string;
  onViewProfile?: () => void;
  onContact?: () => void;
}

export function WorkerCard({
  name,
  category,
  experience,
  rating,
  reviewCount,
  status,
  location,
  avatar,
  onViewProfile,
  onContact,
}: WorkerCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={avatar} alt={name} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold truncate">{name}</h3>
              <StatusBadge status={status} />
            </div>
            <CategoryBadge category={category} />
            <p className="text-sm text-muted-foreground mt-2">{experience} experience</p>
            <p className="text-sm text-muted-foreground">{location}</p>
            <div className="flex items-center gap-1 mt-2">
              <Star className="h-4 w-4 fill-warning text-warning" />
              <span className="font-medium">{rating.toFixed(1)}</span>
              <span className="text-sm text-muted-foreground">({reviewCount} reviews)</span>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="gap-2 pt-0">
        <Button variant="outline" className="flex-1" onClick={onViewProfile}>
          View Profile
        </Button>
        <Button className="flex-1 bg-primary hover:bg-primary-hover" onClick={onContact}>
          <Phone className="h-4 w-4 mr-2" />
          Contact
        </Button>
      </CardFooter>
    </Card>
  );
}
