package com.example.library.service;

import com.example.library.domain.Book;
import com.example.library.domain.User;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

// Service encapsulating business rules (composition of Users and Books)
public class LibraryService {
    private final Map<String, Book> books = new ConcurrentHashMap<>();
    private final Map<String, User> users = new ConcurrentHashMap<>();

    public LibraryService() {
        seed();
    }

    private void seed() {
        // Software/Tech
        addBook("The Pragmatic Programmer", "Andrew Hunt and David Thomas", "978-0201616224", 5, "Software", "1999", 352, "Pragmatic approaches to software development.");
        addBook("Clean Code", "Robert C. Martin", "978-0132350884", 4, "Software", "2008", 464, "Guide to writing clean, maintainable code.");
        addBook("Design Patterns", "Erich Gamma et al.", "978-0201633610", 3, "Software", "1994", 395, "Elements of reusable object-oriented software.");
        addBook("Clean Architecture", "Robert C. Martin", "978-0134494166", 3, "Software", "2017", 432, "Architecture and design practices for maintainable systems.");

        // Classics
        addBook("The Great Gatsby", "F. Scott Fitzgerald", "978-0743273565", 6, "Classic", "1925", 180, "A portrait of the Jazz Age in all of its decadence and excess.");
        addBook("To Kill a Mockingbird", "Harper Lee", "978-0061120084", 6, "Classic", "1960", 324, "A novel of warmth and humor despite dealing with serious issues of rape and racial inequality.");
        addBook("1984", "George Orwell", "978-0452284234", 6, "Dystopian", "1949", 328, "A dystopian social science fiction novel and cautionary tale.");
        addBook("Pride and Prejudice", "Jane Austen", "978-1503290563", 5, "Romance", "1813", 279, "A romantic novel of manners.");
        addBook("Jane Eyre", "Charlotte Brontë", "978-0141441146", 4, "Romance", "1847", 532, "An orphan girl's journey to independence and love.");
        addBook("Wuthering Heights", "Emily Brontë", "978-0141439556", 4, "Romance", "1847", 416, "A story of intense and almost demonic love.");

        // Fantasy
        addBook("The Hobbit", "J.R.R. Tolkien", "978-0547928227", 5, "Fantasy", "1937", 310, "Bilbo Baggins' adventurous quest.");
        addBook("The Lord of the Rings", "J.R.R. Tolkien", "978-0618640157", 2, "Fantasy", "1954", 1216, "Epic high-fantasy trilogy.");
        addBook("Harry Potter and the Sorcerer's Stone", "J.K. Rowling", "978-0590353427", 6, "Fantasy", "1997", 320, "Harry discovers the wizarding world.");

        // Other
        addBook("The Catcher in the Rye", "J.D. Salinger", "978-0316769488", 4, "Classic", "1951", 277, "Holden Caulfield's experiences in New York City.");
        addBook("Brave New World", "Aldous Huxley", "978-0060850524", 5, "Dystopian", "1932", 288, "A futuristic society controlled by technology and conditioning.");
        addBook("Animal Farm", "George Orwell", "978-0451526342", 5, "Political Fiction", "1945", 112, "A satirical allegory of Soviet totalitarianism.");
    }

    public void reset() {
        books.clear();
        users.clear();
        seed();
    }

    public List<Book> listBooks() {
        return new ArrayList<>(books.values());
    }

    public Optional<Book> getBook(String id) { return Optional.ofNullable(books.get(id)); }

    public Book addBook(String title, String author, String isbn, int totalCopies,
                        String genre, String publishedYear, int pages, String description) {
        String id = UUID.randomUUID().toString();
        Book b = new Book(id, title, author, isbn, Math.max(1, totalCopies),
                genre, publishedYear, pages, description);
        books.put(id, b);
        return b;
    }

    public Optional<User> findUserByName(String name) {
        if (name == null) return Optional.empty();
        return users.values().stream()
                .filter(u -> u.getName().equalsIgnoreCase(name))
                .findFirst();
    }

    public User createUser(String name) {
        String id = UUID.randomUUID().toString();
        User u = new User(id, name);
        users.put(id, u);
        return u;
    }

    public User loginOrCreateUser(String name) {
        // Prefer existing user by name; otherwise create
        return findUserByName(name).orElseGet(() -> createUser(name));
    }

    public Optional<User> getUser(String id) { return Optional.ofNullable(users.get(id)); }

    public boolean borrowBook(String userId, String bookId) {
        User u = users.get(userId);
        Book b = books.get(bookId);
        if (u == null || b == null) return false;
        // Prevent user from borrowing the same book more than once
        if (u.getBorrowedBookIds().contains(bookId)) return false;
        if (!b.borrowOne()) return false;
        u.borrow(bookId);
        return true;
    }

    public boolean returnBook(String userId, String bookId) {
        User u = users.get(userId);
        Book b = books.get(bookId);
        if (u == null || b == null) return false;
        if (!u.giveBack(bookId)) return false;
        b.returnOne();
        return true;
    }

    public boolean addToWishlist(String userId, String bookId) {
        User u = users.get(userId);
        Book b = books.get(bookId);
        if (u == null || b == null) return false;
        return u.addWishlist(bookId);
    }

    public boolean removeFromWishlist(String userId, String bookId) {
        User u = users.get(userId);
        Book b = books.get(bookId);
        if (u == null || b == null) return false;
        return u.removeWishlist(bookId);
    }

    public List<Book> search(String q) {
        String s = q == null ? "" : q.toLowerCase(Locale.ROOT);
        return books.values().stream()
                .filter(b -> b.getTitle().toLowerCase(Locale.ROOT).contains(s)
                        || b.getAuthor().toLowerCase(Locale.ROOT).contains(s)
                        || b.getIsbn().toLowerCase(Locale.ROOT).contains(s)
                        || (b.getGenre() != null && b.getGenre().toLowerCase(Locale.ROOT).contains(s))
                        || (b.getDescription() != null && b.getDescription().toLowerCase(Locale.ROOT).contains(s)))
                .collect(Collectors.toList());
    }
}
