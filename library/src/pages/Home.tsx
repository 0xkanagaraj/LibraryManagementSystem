import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Clock } from "lucide-react";
import Header from "@/components/Header";
import BookCard from "@/components/BookCard";
import { useQuery } from "@tanstack/react-query";

const Home = () => {
  type BookListItem = { id: string; title: string; author: string; genre?: string; availableCopies?: number };
  const { data: books = [] } = useQuery<BookListItem[]>({
    queryKey: ["books", "home"],
    queryFn: async () => {
      const res = await fetch("/api/books");
      if (!res.ok) return [];
      return res.json();
    },
  });
  const featuredBooks = books.slice(0, 4).map((b) => ({
    id: b.id,
    title: b.title,
    author: b.author,
    genre: b.genre || "General",
    available: (b.availableCopies ?? 0) > 0,
  }));
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5" />
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              Your Gateway to
              <span className="text-primary block mt-2">Knowledge & Discovery</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Explore thousands of books, manage your reading journey, and discover your next favorite story.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/books">
                <Button size="lg" className="text-base">
                  Browse Catalog
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="text-base">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-card">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Vast Collection</h3>
              <p className="text-muted-foreground">
                Access thousands of books across all genres and topics
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Easy Management</h3>
              <p className="text-muted-foreground">
                Track borrowed books and manage your reading list effortlessly
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">24/7 Access</h3>
              <p className="text-muted-foreground">
                Browse and reserve books anytime, from anywhere
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Books</h2>
              <p className="text-muted-foreground">Popular picks from our collection</p>
            </div>
            <Link to="/books">
              <Button variant="outline">View All</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} {...book} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-8">
        <div className="container text-center text-muted-foreground">
          <p>&copy; 2024 LibraryHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
