import { Card, CardContent, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { CategoryBadge } from "./category-badge";
import { MapPin, Calendar, DollarSign } from "lucide-react";

interface JobCardProps {
  id: string;
  title: string;
  description: string;
  location: string;
  budget: string;
  category: string;
  postedDate: string;
  onViewDetails?: () => void;
}

export function JobCard({
  title,
  description,
  location,
  budget,
  category,
  postedDate,
  onViewDetails,
}: JobCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="pt-6">
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold mb-2">{title}</h3>
            <CategoryBadge category={category} />
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span>{budget}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Posted {postedDate}</span>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-0">
        <Button className="w-full bg-primary hover:bg-primary-hover" onClick={onViewDetails}>
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
