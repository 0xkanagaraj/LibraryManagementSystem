package com.example.library.domain;

import java.util.Collections;
import java.util.HashSet;
import java.util.Set;

// Child class extending Person, encapsulating borrowed and wishlist books
public class User extends Person {
    private final Set<String> borrowedBookIds = new HashSet<>();
    private final Set<String> wishlistBookIds = new HashSet<>();

    public User(String id, String name) {
        super(id, name);
    }

    public Set<String> getBorrowedBookIds() {
        return Collections.unmodifiableSet(borrowedBookIds);
    }

    public boolean borrow(String bookId) {
        return borrowedBookIds.add(bookId);
    }

    public boolean giveBack(String bookId) {
        return borrowedBookIds.remove(bookId);
    }

    public Set<String> getWishlistBookIds() {
        return Collections.unmodifiableSet(wishlistBookIds);
    }

    public boolean addWishlist(String bookId) {
        return wishlistBookIds.add(bookId);
    }

    public boolean removeWishlist(String bookId) {
        return wishlistBookIds.remove(bookId);
    }
}
