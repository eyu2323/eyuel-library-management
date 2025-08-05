
export enum Role {
  Admin = 'Admin',
  Librarian = 'Librarian',
  Member = 'Member',
  Guest = 'Guest',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  membershipId: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  genre: string;
  language: string;
  coverImage: string;
  isAvailable: boolean;
  borrowedBy?: string; // userId
  dueDate?: Date;
}

export interface BorrowingRecord {
  bookId: string;
  userId: string;
  borrowedDate: Date;
  dueDate: Date;
  returnedDate?: Date;
}