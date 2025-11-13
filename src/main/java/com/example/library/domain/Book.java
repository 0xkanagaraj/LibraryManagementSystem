package com.example.library.domain;

public class Book extends LibraryItem implements Borrowable {
    private String isbn;
    private int totalCopies;
    private int availableCopies;
    private String genre;
    private String publishedYear;
    private int pages;
    private String description;

    public Book(String id, String title, String author, String isbn, int totalCopies,
                String genre, String publishedYear, int pages, String description) {
        super(id, title, author);
        this.isbn = isbn;
        this.totalCopies = Math.max(0, totalCopies);
        this.availableCopies = this.totalCopies;
        this.genre = (genre == null || genre.isBlank()) ? "General" : genre;
        this.publishedYear = publishedYear;
        this.pages = Math.max(0, pages);
        this.description = description;
    }

    public String getIsbn() { return isbn; }
    public void setIsbn(String isbn) { this.isbn = isbn; }
    public int getTotalCopies() { return totalCopies; }
    public void setTotalCopies(int totalCopies) { this.totalCopies = Math.max(0, totalCopies); }
    @Override public int getAvailableCopies() { return availableCopies; }

    public String getGenre() { return genre; }
    public void setGenre(String genre) { this.genre = genre; }

    public String getPublishedYear() { return publishedYear; }
    public void setPublishedYear(String publishedYear) { this.publishedYear = publishedYear; }

    public int getPages() { return pages; }
    public void setPages(int pages) { this.pages = Math.max(0, pages); }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    @Override public String getType() { return "Book"; }

    @Override public boolean borrowOne() {
        if (availableCopies > 0) {
            availableCopies--;
            return true;
        }
        return false;
    }

    @Override public void returnOne() {
        if (availableCopies < totalCopies) {
            availableCopies++;
        }
    }

    @Override public String info() {
        return super.info() + String.format(" (ISBN: %s, available: %d/%d)", isbn, availableCopies, totalCopies);
    }
}
