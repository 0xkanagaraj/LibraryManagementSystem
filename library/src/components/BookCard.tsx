import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface BookCardProps {
  id: string;
  title: string;
  author: string;
  genre: string;
  available: boolean;
  coverUrl?: string;
}

const BookCard = ({ id, title, author, genre, available, coverUrl }: BookCardProps) => {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <div className="aspect-[2/3] bg-secondary overflow-hidden">
        {coverUrl ? (
          <img 
            src={coverUrl} 
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
            <span className="text-4xl font-bold text-primary/30">{title.charAt(0)}</span>
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-bold text-lg line-clamp-2 mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground mb-2">{author}</p>
        <p className="text-xs text-muted-foreground mb-2">{genre}</p>
        <Badge variant={available ? "default" : "secondary"}>
          {available ? "Available" : "Borrowed"}
        </Badge>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Link to={`/books/${id}`} className="w-full">
          <Button className="w-full" variant="outline" size="sm">
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default BookCard;
