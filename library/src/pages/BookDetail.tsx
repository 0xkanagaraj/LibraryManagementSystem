import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, BookOpen, User } from "lucide-react";
import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth";

interface ApiBook {
  id: string;
  title: string;
  author: string;
  isbn: string;
  genre: string;
  publishedYear: string;
  pages: number;
  description: string;
  totalCopies: number;
  availableCopies: number;
}

const BookDetail = () => {
  const { id } = useParams();
  const { user, isLoggedIn, refreshUser } = useAuth();
  const qc = useQueryClient();

  const { data: book, isLoading, isSuccess, error } = useQuery<ApiBook | null>({
    queryKey: ["book", id],
    enabled: Boolean(id),
    queryFn: async () => {
      try {
        const res = await fetch(`/api/books/${id}`);
        if (res.status === 404) {
          throw new Error("Book not found in the library system.");
        }
        if (!res.ok) {
          throw new Error("Failed to load book details. Please try again.");
        }
        return res.json();
      } catch (err) {
        throw err instanceof Error ? err : new Error("An unexpected error occurred while loading the book.");
      }
    },
  });

  useEffect(() => {
    if (isLoggedIn && isSuccess) {
      // Ensure we have the latest borrowed/wishlist state from server
      refreshUser().catch(() => {});
    }
  }, [isLoggedIn, isSuccess, refreshUser]);

  const borrowMutation = useMutation({
    mutationFn: async () => {
      if (!user || !book) throw new Error("User or book information is missing");
      const res = await fetch("/api/borrow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, bookId: book.id }),
      });
      if (!res.ok) throw new Error("Failed to process borrow request");
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Unable to borrow the book. It may not be available or you may have already borrowed it.");
    },
    onSuccess: async () => {
      await Promise.all([
        qc.invalidateQueries({ queryKey: ["book", id] }),
        qc.invalidateQueries({ queryKey: ["books"] }),
        refreshUser().catch(() => {}),
      ]);
    },
    onError: (error: Error) => {
      console.error("Borrow error:", error);
    },
  });

  const returnMutation = useMutation({
    mutationFn: async () => {
      if (!user || !book) throw new Error("User or book information is missing");
      const res = await fetch("/api/return", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, bookId: book.id }),
      });
      if (!res.ok) throw new Error("Failed to process return request");
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Unable to return the book. Please try again.");
    },
    onSuccess: async () => {
      await Promise.all([
        qc.invalidateQueries({ queryKey: ["book", id] }),
        qc.invalidateQueries({ queryKey: ["books"] }),
        refreshUser().catch(() => {}),
      ]);
    },
    onError: (error: Error) => {
      console.error("Return error:", error);
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-12 text-center">Loading book details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-12 text-center">
          <h1 className="text-2xl font-bold mb-2">Unable to Load Book</h1>
          <p className="text-muted-foreground mb-6">{(error as Error).message || "The book is no longer available or could not be accessed."}</p>
          <Link to="/books">
            <Button>Back to Catalog</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-12 text-center">
          <h1 className="text-2xl font-bold mb-2">Book Not Available</h1>
          <p className="text-muted-foreground mb-6">This book is currently not available in the library.</p>
          <Link to="/books">
            <Button>Back to Catalog</Button>
          </Link>
        </div>
      </div>
    );
  }

  const available = (book.availableCopies ?? 0) > 0;
  const isBorrowed = Boolean(user?.borrowedBookIds?.includes(book.id));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container py-12">
        <Link to="/books">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Catalog
          </Button>
        </Link>

        <div className="grid md:grid-cols-[300px,1fr] gap-8">
          {/* Book Cover */}
          <div className="aspect-[2/3] bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center">
            <span className="text-8xl font-bold text-primary/30">{book.title.charAt(0)}</span>
          </div>

          {/* Book Details */}
          <div>
            <div className="mb-4">
              <Badge variant={available ? "default" : "secondary"} className="mb-4">
                {available ? "Available" : "Currently Borrowed"}
              </Badge>
              <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
              <p className="text-xl text-muted-foreground mb-6">{book.author}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-card rounded-lg border">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Genre</p>
                  <p className="font-medium">{book.genre || "General"}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Published</p>
                  <p className="font-medium">{book.publishedYear || "—"}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Pages</p>
                  <p className="font-medium">{book.pages && book.pages > 0 ? book.pages : "—"}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">ISBN</p>
                  <p className="font-medium text-sm">{book.isbn}</p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-bold mb-3">Description</h2>
              <p className="text-muted-foreground leading-relaxed">{book.description || "—"}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => (isBorrowed ? returnMutation.mutate() : borrowMutation.mutate())}
                disabled={!isLoggedIn || (!isBorrowed && !available) || borrowMutation.isPending || returnMutation.isPending}
              >
                {!isLoggedIn
                  ? "Sign in to Borrow"
                  : isBorrowed
                  ? returnMutation.isPending
                    ? "Returning..."
                    : "Return Book"
                  : borrowMutation.isPending
                  ? "Borrowing..."
                  : available
                  ? "Borrow Book"
                  : "Currently Unavailable"}
              </Button>
              <WishlistButton bookId={book.id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const WishlistButton: React.FC<{ bookId: string }> = ({ bookId }) => {
  const { user, isLoggedIn, refreshUser } = useAuth();
  const qc = useQueryClient();
  const inWishlist = Boolean(user?.wishlistBookIds?.includes(bookId));

  const add = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error("Not ready");
      const res = await fetch("/api/wishlist/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, bookId }),
      });
      if (!res.ok) throw new Error("Failed to add to wishlist");
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Add failed");
    },
    onSuccess: async () => {
      await Promise.all([
        qc.invalidateQueries({ queryKey: ["books"] }),
        refreshUser().catch(() => {}),
      ]);
    },
    onError: (error: Error) => {
      console.error("Wishlist add error:", error);
    },
  });

  const remove = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error("Not ready");
      const res = await fetch("/api/wishlist/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, bookId }),
      });
      if (!res.ok) throw new Error("Failed to remove from wishlist");
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Remove failed");
    },
    onSuccess: async () => {
      await Promise.all([
        qc.invalidateQueries({ queryKey: ["books"] }),
        refreshUser().catch(() => {}),
      ]);
    },
    onError: (error: Error) => {
      console.error("Wishlist remove error:", error);
    },
  });

  return (
    <Button
      size="lg"
      variant="outline"
      disabled={!isLoggedIn || add.isPending || remove.isPending}
      onClick={() => (inWishlist ? remove.mutate() : add.mutate())}
    >
      {!isLoggedIn ? "Sign in to Wishlist" : inWishlist ? (remove.isPending ? "Removing..." : "Remove from Wishlist") : (add.isPending ? "Adding..." : "Add to Wishlist")}
    </Button>
  );
};

export default BookDetail;
