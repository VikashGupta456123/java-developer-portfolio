package com.vikash.taskapi.library;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Scanner;

public class LibraryManagementSystem {
    private static final String DB_URL = envOrDefault(
            "LIBRARY_DB_URL",
            "jdbc:mysql://localhost:3306/library_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC");
    private static final String DB_USER = envOrDefault("LIBRARY_DB_USER", "root");
    private static final String DB_PASS = envOrDefault("LIBRARY_DB_PASSWORD", "");

    private static final Scanner scanner = new Scanner(System.in);

    public static void main(String[] args) {
        while (true) {
            System.out.println("\n=== Library Management System (MySQL) ===");
            System.out.println("1. View All Books");
            System.out.println("2. Add a New Book");
            System.out.println("3. Issue a Book");
            System.out.println("4. Return a Book");
            System.out.println("5. Exit");
            System.out.print("Enter your choice: ");

            int choice = readInt();

            switch (choice) {
                case 1 -> viewBooks();
                case 2 -> addBook();
                case 3 -> issueBook();
                case 4 -> returnBook();
                case 5 -> {
                    System.out.println("Thank you for using Library Management System!");
                    return;
                }
                default -> System.out.println("Invalid choice! Please try again.");
            }
        }
    }

    private static String envOrDefault(String name, String fallback) {
        String value = System.getenv(name);
        return value == null || value.isBlank() ? fallback : value;
    }

    private static Connection getConnection() throws SQLException {
        return DriverManager.getConnection(DB_URL, DB_USER, DB_PASS);
    }

    private static int readInt() {
        while (true) {
            String input = scanner.nextLine().trim();
            try {
                return Integer.parseInt(input);
            } catch (NumberFormatException e) {
                System.out.print("Please enter a valid number: ");
            }
        }
    }

    private static void viewBooks() {
        String sql = "SELECT id, title, author, is_issued FROM books ORDER BY id";
        System.out.println("\n--- Available & Issued Books ---");

        try (Connection conn = getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {

            boolean hasRows = false;
            while (rs.next()) {
                hasRows = true;
                int id = rs.getInt("id");
                String title = rs.getString("title");
                String author = rs.getString("author");
                String status = rs.getBoolean("is_issued") ? "Issued" : "Available";
                System.out.println("ID: " + id + " | Title: " + title
                        + " | Author: " + author + " | Status: " + status);
            }
            if (!hasRows) {
                System.out.println("No books found in the database.");
            }
        } catch (SQLException e) {
            System.out.println("Database error while fetching books: " + e.getMessage());
        }
    }

    private static void addBook() {
        System.out.print("Enter Book ID: ");
        int id = readInt();
        System.out.print("Enter Book Title: ");
        String title = scanner.nextLine().trim();
        System.out.print("Enter Author Name: ");
        String author = scanner.nextLine().trim();

        String sql = "INSERT INTO books (id, title, author, is_issued) VALUES (?, ?, ?, FALSE)";

        try (Connection conn = getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setInt(1, id);
            stmt.setString(2, title);
            stmt.setString(3, author);
            stmt.executeUpdate();
            System.out.println("Book added successfully!");
        } catch (SQLException e) {
            if ("23000".equals(e.getSQLState())) {
                System.out.println("A book with ID " + id + " already exists.");
            } else {
                System.out.println("Database error while adding book: " + e.getMessage());
            }
        }
    }

    private static void issueBook() {
        System.out.print("Enter Book ID to issue: ");
        int id = readInt();

        String selectSql = "SELECT is_issued FROM books WHERE id = ?";
        String updateSql = "UPDATE books SET is_issued = TRUE WHERE id = ?";

        try (Connection conn = getConnection();
             PreparedStatement selectStmt = conn.prepareStatement(selectSql)) {

            selectStmt.setInt(1, id);
            try (ResultSet rs = selectStmt.executeQuery()) {
                if (!rs.next()) {
                    System.out.println("Book not found!");
                    return;
                }
                if (rs.getBoolean("is_issued")) {
                    System.out.println("Sorry, this book is already issued.");
                    return;
                }
            }

            try (PreparedStatement updateStmt = conn.prepareStatement(updateSql)) {
                updateStmt.setInt(1, id);
                updateStmt.executeUpdate();
                System.out.println("Book issued successfully!");
            }
        } catch (SQLException e) {
            System.out.println("Database error while issuing book: " + e.getMessage());
        }
    }

    private static void returnBook() {
        System.out.print("Enter Book ID to return: ");
        int id = readInt();

        String selectSql = "SELECT is_issued FROM books WHERE id = ?";
        String updateSql = "UPDATE books SET is_issued = FALSE WHERE id = ?";

        try (Connection conn = getConnection();
             PreparedStatement selectStmt = conn.prepareStatement(selectSql)) {

            selectStmt.setInt(1, id);
            try (ResultSet rs = selectStmt.executeQuery()) {
                if (!rs.next()) {
                    System.out.println("Book not found!");
                    return;
                }
                if (!rs.getBoolean("is_issued")) {
                    System.out.println("This book was not issued.");
                    return;
                }
            }

            try (PreparedStatement updateStmt = conn.prepareStatement(updateSql)) {
                updateStmt.setInt(1, id);
                updateStmt.executeUpdate();
                System.out.println("Book returned successfully!");
            }
        } catch (SQLException e) {
            System.out.println("Database error while returning book: " + e.getMessage());
        }
    }
}
