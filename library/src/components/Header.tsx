import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAuth } from "@/lib/auth";

const Header = () => {
  const { user, isLoggedIn, login, logout, isLoading, error } = useAuth();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [query, setQuery] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLocalError(null);
    try {
      await login(name.trim());
      setOpen(false);
      setName("");
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : "Login failed. Please try again.");
    }
  };

  const onSignOut = () => {
    logout();
    setName("");
    setLocalError(null);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-primary">LibraryHub</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/books" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Browse Books
          </Link>
          <Link to="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            About
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 max-w-xs">
            <Input 
              type="search" 
              placeholder="Search books..." 
              className="h-9"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") navigate(`/books?q=${encodeURIComponent(query)}`);
              }}
            />
            <Button size="sm" variant="secondary" onClick={() => navigate(`/books?q=${encodeURIComponent(query)}`)}>
              <Search className="h-4 w-4" />
            </Button>
          </div>

          {!isLoggedIn ? (
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button size="sm">Sign In</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Sign in</DialogTitle>
                </DialogHeader>
                <form onSubmit={onSubmit} className="space-y-4">
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                  />
                  {(localError || error) && (
                    <p className="text-sm text-red-600">{localError || error}</p>
                  )}
                  <DialogFooter>
                    <Button type="submit" disabled={isLoading || !name.trim()}>
                      {isLoading ? "Signing in..." : "Continue"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground hidden sm:inline">Hello,</span>
              <span className="text-sm font-medium">{user?.name}</span>
              <Button size="sm" variant="outline" onClick={onSignOut}>Sign Out</Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
