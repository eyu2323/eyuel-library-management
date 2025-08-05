
import { Role, type User, type Book } from './types';

export const MOCK_USERS: User[] = [
  { id: 'user-1', name: 'Admin User', email: 'admin@zenith.com', role: Role.Admin, membershipId: 'ADM001' },
  { id: 'user-2', name: 'Librarian Larry', email: 'librarian@zenith.com', role: Role.Librarian, membershipId: 'LIB001' },
  { id: 'user-3', name: 'Member Mary', email: 'member@zenith.com', role: Role.Member, membershipId: 'MEM001' },
  { id: 'user-4', name: 'John Doe', email: 'john.d@email.com', role: Role.Member, membershipId: 'MEM002'},
  { id: 'user-5', name: 'Jane Smith', email: 'jane.s@email.com', role: Role.Member, membershipId: 'MEM003'},
];

export const MOCK_BOOKS: Book[] = [
  { id: 'book-1', title: 'The Quantum Thief', author: 'Hannu Rajaniemi', isbn: '9780575088887', category: 'Fiction', genre: 'Sci-Fi', language: 'English', coverImage: 'https://picsum.photos/id/42/400/600', isAvailable: true },
  { id: 'book-2', title: 'Dune', author: 'Frank Herbert', isbn: '9780441013593', category: 'Fiction', genre: 'Sci-Fi', language: 'English', coverImage: 'https://picsum.photos/id/55/400/600', isAvailable: true },
  { id: 'book-3', title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', isbn: '9780062316097', category: 'Non-Fiction', genre: 'History', language: 'English', coverImage: 'https://picsum.photos/id/10/400/600', isAvailable: false, borrowedBy: 'user-3', dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000) },
  { id: 'book-4', title: 'The Hitchhiker\'s Guide to the Galaxy', author: 'Douglas Adams', isbn: '9780345391803', category: 'Fiction', genre: 'Comedy', language: 'English', coverImage: 'https://picsum.photos/id/101/400/600', isAvailable: true },
  { id: 'book-5', title: 'Project Hail Mary', author: 'Andy Weir', isbn: '9780593135204', category: 'Fiction', genre: 'Sci-Fi', language: 'English', coverImage: 'https://picsum.photos/id/123/400/600', isAvailable: true },
  { id: 'book-6', title: 'Atomic Habits', author: 'James Clear', isbn: '9780735211292', category: 'Non-Fiction', genre: 'Self-Help', language: 'English', coverImage: 'https://picsum.photos/id/155/400/600', isAvailable: false, borrowedBy: 'user-4', dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) }, // Overdue
  { id: 'book-7', title: 'Klara and the Sun', author: 'Kazuo Ishiguro', isbn: '9780593318171', category: 'Fiction', genre: 'Literary', language: 'English', coverImage: 'https://picsum.photos/id/211/400/600', isAvailable: true },
  { id: 'book-8', title: 'Foundation', author: 'Isaac Asimov', isbn: '9780553803714', category: 'Fiction', genre: 'Sci-Fi', language: 'English', coverImage: 'https://picsum.photos/id/244/400/600', isAvailable: true },
];

export const BOOK_CATEGORIES = ['Fiction', 'Non-Fiction'];
export const BOOK_GENRES = ['Sci-Fi', 'History', 'Comedy', 'Self-Help', 'Literary', 'Fantasy', 'Mystery'];
export const BOOK_LANGUAGES = ['English', 'Spanish', 'French', 'Arabic', 'Amharic'];