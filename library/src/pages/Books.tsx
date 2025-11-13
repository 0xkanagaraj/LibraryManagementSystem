import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import BookCard from "@/components/BookCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";

interface ApiBook {
  id: string;
  title: string;
  author: string;
  isbn: string;
  genre: string;
  totalCopies: number;
  availableCopies: number;
}

const Books = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");

  // hydrate search from URL param
  useEffect(() => {
    const qParam = searchParams.get("q") || "";
    setSearchQuery(qParam);
  }, [searchParams]);

  const { data: apiBooks = [], isLoading } = useQuery<ApiBook[]>({
    queryKey: ["books", searchQuery],
    queryFn: async () => {
      const q = searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : "";
      const res = await fetch(`/api/books${q}`);
      if (!res.ok) throw new Error("Failed to load books");
      return res.json();
    },
  });

  const allBooks = useMemo(
    () =>
      apiBooks.map((b) => ({
        id: b.id,
        title: b.title,
        author: b.author,
        genre: b.genre || "General",
        available: (b.availableCopies ?? 0) > 0,
      })),
    [apiBooks]
  );

  const filteredBooks = allBooks.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === "all" || book.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  const genres = useMemo(() => ["all", ...Array.from(new Set(allBooks.map((b) => b.genre)))], [allBooks]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Book Catalog</h1>
          <p className="text-muted-foreground">Browse and discover your next read</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex gap-2">
            <Input
              type="search"
              placeholder="Search by title or author..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchParams((prev) => {
                  const next = new URLSearchParams(prev);
                  if (e.target.value) next.set("q", e.target.value); else next.delete("q");
                  return next;
                });
              }}
              className="flex-1"
            />
            <Button variant="secondary">
              <Search className="h-4 w-4" />
            </Button>
          </div>
          <Select value={selectedGenre} onValueChange={setSelectedGenre}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Filter by genre" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Genres</SelectItem>
              {genres
                .filter((g) => g !== "all")
                .map((genre) => (
                  <SelectItem key={genre} value={genre}>
                    {genre}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            {isLoading ? "Loading..." : `Showing ${filteredBooks.length} of ${allBooks.length} books`}
          </p>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} {...book} />
          ))}
        </div>

        {!isLoading && filteredBooks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No books found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Books;
