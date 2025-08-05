
import React from 'react';
import { type Book, Role, type User } from '../types';

interface BookCardProps {
    book: Book;
    currentUser: User;
    onBorrow: (bookId: string) => void;
    onReturn: (bookId:string) => void;
    onEdit: (book: Book) => void;
    onDelete: (bookId: string) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, currentUser, onBorrow, onReturn, onEdit, onDelete }) => {
    const isLibrarianOrAdmin = currentUser.role === Role.Admin || currentUser.role === Role.Librarian;

    const handleBorrow = () => {
        if(book.isAvailable && currentUser.role === Role.Member) {
            onBorrow(book.id);
        }
    };

    const handleReturn = () => {
        if(!book.isAvailable && book.borrowedBy === currentUser.id) {
            onReturn(book.id);
        }
    };
    
    const isOverdue = book.dueDate && new Date(book.dueDate) < new Date();

    return (
        <div className="group relative bg-white dark:bg-secondary-800 rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 animate-fadeIn">
            <img src={book.coverImage} alt={`Cover of ${book.title}`} className="w-full h-64 object-cover" />
            
            <div className="p-4">
                <h3 className="text-lg font-bold text-secondary-900 dark:text-white truncate" title={book.title}>{book.title}</h3>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">{book.author}</p>
                <div className="mt-2 flex items-center justify-between">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        book.isAvailable ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                                      : isOverdue ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' 
                                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    }`}>
                        {book.isAvailable ? 'Available' : isOverdue ? 'Overdue' : 'On Loan'}
                    </span>
                    <span className="text-xs text-secondary-500">{book.genre}</span>
                </div>
            </div>

            <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="text-center text-white">
                    <h4 className="font-bold text-xl">{book.title}</h4>
                    <p className="text-sm">{book.author}</p>
                    <p className="text-xs mt-2">ISBN: {book.isbn}</p>
                    <p className="text-xs">Language: {book.language}</p>
                </div>
                <div className="mt-4 w-full flex flex-col space-y-2">
                    {currentUser.role === Role.Member && (
                        <>
                            {book.isAvailable && (
                                <button onClick={handleBorrow} className="w-full bg-primary-600 text-white py-2 rounded-md hover:bg-primary-700 active:ring-4 active:ring-primary-300 transition-all">Borrow</button>
                            )}
                            {book.borrowedBy === currentUser.id && (
                                 <button onClick={handleReturn} className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 active:ring-4 active:ring-blue-300 transition-all">Return</button>
                            )}
                        </>
                    )}
                    {isLibrarianOrAdmin && (
                        <div className="flex space-x-2">
                            <button onClick={() => onEdit(book)} className="flex-1 bg-yellow-500 text-white py-2 rounded-md hover:bg-yellow-600 active:ring-4 active:ring-yellow-300 transition-all">Edit</button>
                            <button onClick={() => onDelete(book.id)} className="flex-1 bg-red-600 text-white py-2 rounded-md hover:bg-red-700 active:ring-4 active:ring-red-300 transition-all">Delete</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BookCard;