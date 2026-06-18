import { Badge } from "./ui/badge";

const categoryColors: Record<string, string> = {
  electrician: "bg-yellow-100 text-yellow-800 border-yellow-200",
  plumber: "bg-blue-100 text-blue-800 border-blue-200",
  carpenter: "bg-amber-100 text-amber-800 border-amber-200",
  mechanic: "bg-gray-100 text-gray-800 border-gray-200",
  driver: "bg-indigo-100 text-indigo-800 border-indigo-200",
  tutor: "bg-purple-100 text-purple-800 border-purple-200",
  tailor: "bg-pink-100 text-pink-800 border-pink-200",
  farmer: "bg-green-100 text-green-800 border-green-200",
  freelancer: "bg-teal-100 text-teal-800 border-teal-200",
};

interface CategoryBadgeProps {
  category: string;
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const lowerCategory = category.toLowerCase();
  const colorClass = categoryColors[lowerCategory] || "bg-gray-100 text-gray-800 border-gray-200";

  return (
    <Badge variant="outline" className={`${colorClass} capitalize`}>
      {category}
    </Badge>
  );
}
