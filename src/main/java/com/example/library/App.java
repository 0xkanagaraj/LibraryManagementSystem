package com.example.library;

import com.example.library.domain.Book;
import com.example.library.service.LibraryService;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.javalin.Javalin;
import io.javalin.http.HttpStatus;

import java.util.List;
import java.util.Map;

public class App {
    public static void main(String[] args) {
        LibraryService service = new LibraryService();
        ObjectMapper mapper = new ObjectMapper();

        Javalin app = Javalin.create(cfg -> {
            cfg.staticFiles.add(staticFiles -> {
                staticFiles.hostedPath = "/";
                staticFiles.directory = "/public";
                staticFiles.precompress = true;
                // disable caching of static assets to avoid stale JS/CSS during development
                staticFiles.headers.put("Cache-Control", "no-store, no-cache, must-revalidate");
                staticFiles.headers.put("Pragma", "no-cache");
                staticFiles.headers.put("Expires", "0");
            });
        });

        // Health
        app.get("/api/health", ctx -> ctx.json(Map.of("status", "ok")));

        // Login or create user (with optional id to prevent data loss)
        app.post("/api/login", ctx -> {
            JsonNode body = mapper.readTree(ctx.body());
            String id = body.path("id").asText("").trim();
            String name = body.path("name").asText("").trim();
            if (name.isEmpty()) { ctx.status(HttpStatus.BAD_REQUEST).json(Map.of("error", "name required")); return; }

            if (!id.isEmpty()) {
                var existing = service.getUser(id);
                if (existing.isPresent()) {
                    var u = existing.get();
                    ctx.json(Map.of(
                            "id", u.getId(),
                            "name", u.getName(),
                            "borrowedBookIds", u.getBorrowedBookIds(),
                            "wishlistBookIds", u.getWishlistBookIds()
                    ));
                    return;
                }
            }

            var byName = service.findUserByName(name);
            var user = byName.orElseGet(() -> service.createUser(name));
            ctx.json(Map.of(
                    "id", user.getId(),
                    "name", user.getName(),
                    "borrowedBookIds", user.getBorrowedBookIds(),
                    "wishlistBookIds", user.getWishlistBookIds()
            ));
        });

        // Books
        app.get("/api/books", ctx -> {
            String q = ctx.queryParam("q");
            List<Book> list = (q == null || q.isBlank()) ? service.listBooks() : service.search(q);
            ctx.json(list);
        });

        app.get("/api/books/{id}", ctx -> {
            String id = ctx.pathParam("id");
            var bOpt = service.getBook(id);
            if (bOpt.isEmpty()) {
                ctx.status(HttpStatus.NOT_FOUND).json(Map.of("error", "book not found"));
                return;
            }
            ctx.json(bOpt.get());
        });

        app.post("/api/books", ctx -> {
            JsonNode body = mapper.readTree(ctx.body());
            String title = body.path("title").asText("").trim();
            String author = body.path("author").asText("").trim();
            String isbn = body.path("isbn").asText("").trim();
            int copies = Math.max(1, body.path("copies").asInt(1));
            String genre = body.path("genre").asText("General").trim();
            String publishedYear = body.path("publishedYear").asText("").trim();
            int pages = Math.max(0, body.path("pages").asInt(0));
            String description = body.path("description").asText("").trim();
            if (title.isEmpty() || author.isEmpty() || isbn.isEmpty()) {
                ctx.status(HttpStatus.BAD_REQUEST).json(Map.of("error", "title, author, isbn are required"));
                return;
            }
            var book = service.addBook(title, author, isbn, Math.max(1, copies), genre, publishedYear, pages, description);
            ctx.status(HttpStatus.CREATED).json(book);
        });

        // Borrow/Return
        app.post("/api/borrow", ctx -> {
            JsonNode body = mapper.readTree(ctx.body());
            String userId = body.path("userId").asText("");
            String bookId = body.path("bookId").asText("");
            boolean ok = service.borrowBook(userId, bookId);
            ctx.json(Map.of("success", ok));
        });

        app.post("/api/return", ctx -> {
            JsonNode body = mapper.readTree(ctx.body());
            String userId = body.path("userId").asText("");
            String bookId = body.path("bookId").asText("");
            boolean ok = service.returnBook(userId, bookId);
            ctx.json(Map.of("success", ok));
        });

        // Wishlist
        app.post("/api/wishlist/add", ctx -> {
            JsonNode body = mapper.readTree(ctx.body());
            String userId = body.path("userId").asText("");
            String bookId = body.path("bookId").asText("");
            boolean ok = service.addToWishlist(userId, bookId);
            ctx.json(Map.of("success", ok));
        });
        app.post("/api/wishlist/remove", ctx -> {
            JsonNode body = mapper.readTree(ctx.body());
            String userId = body.path("userId").asText("");
            String bookId = body.path("bookId").asText("");
            boolean ok = service.removeFromWishlist(userId, bookId);
            ctx.json(Map.of("success", ok));
        });

        // User info
        app.get("/api/users/{id}", ctx -> {
            String id = ctx.pathParam("id");
            var uOpt = service.getUser(id);
            if (uOpt.isEmpty()) { ctx.status(HttpStatus.NOT_FOUND).json(Map.of("error", "user not found")); return; }
            var u = uOpt.get();
            ctx.json(Map.of(
                    "id", u.getId(),
                    "name", u.getName(),
                    "borrowedBookIds", u.getBorrowedBookIds(),
                    "wishlistBookIds", u.getWishlistBookIds()
            ));
        });

        // Admin reset (no auth for demo)
        app.post("/api/admin/reset", ctx -> {
            service.reset();
            ctx.json(Map.of("success", true));
        });

        int port = 7000;
        app.start("0.0.0.0", port);
        System.out.printf("Library app running on port %d\n", port);
    }
}
