
import React, { useState, useEffect, useCallback } from 'react';
import { MOCK_USERS, MOCK_BOOKS, BOOK_CATEGORIES, BOOK_GENRES, BOOK_LANGUAGES } from './constants';
import { Role, type User, type Book } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import BookCard from './components/BookCard';
import { SunIcon, MoonIcon, BookOpenIcon, UsersIcon, ChartBarIcon } from './components/icons';

type View = 'dashboard' | 'books' | 'members';

const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [view, setView] = useState<View>('dashboard');
    const [isDarkMode, setIsDarkMode] = useState(false);
    
    const [books, setBooks] = useState<Book[]>(MOCK_BOOKS);
    const [users, setUsers] = useState<User[]>(MOCK_USERS);

    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        category: 'All',
        genre: 'All',
        language: 'All',
        availability: 'All',
    });

    useEffect(() => {
        const root = window.document.documentElement;
        if (isDarkMode) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [isDarkMode]);

    const handleLogin = (user: User) => {
        setCurrentUser(user);
        if (user.role === Role.Member) {
            setView('books');
        } else {
            setView('dashboard');
        }
    };

    const handleLogout = () => {
        setCurrentUser(null);
    };
    
    const handleBorrowBook = useCallback((bookId: string) => {
        if (!currentUser) return;
        setBooks(prevBooks => 
            prevBooks.map(book => 
                book.id === bookId 
                ? { ...book, isAvailable: false, borrowedBy: currentUser.id, dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) } 
                : book
            )
        );
    }, [currentUser]);

    const handleReturnBook = useCallback((bookId: string) => {
        setBooks(prevBooks =>
            prevBooks.map(book =>
                book.id === bookId
                ? { ...book, isAvailable: true, borrowedBy: undefined, dueDate: undefined }
                : book
            )
        );
    }, []);

    const handleFilterChange = (filterType: keyof typeof filters, value: string) => {
        setFilters(prev => ({...prev, [filterType]: value}));
    };
    
    const filteredBooks = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) || book.author.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filters.category === 'All' || book.category === filters.category;
        const matchesGenre = filters.genre === 'All' || book.genre === filters.genre;
        const matchesLanguage = filters.language === 'All' || book.language === filters.language;
        const matchesAvailability = filters.availability === 'All' || (filters.availability === 'Available' && book.isAvailable) || (filters.availability === 'On Loan' && !book.isAvailable);

        return matchesSearch && matchesCategory && matchesGenre && matchesLanguage && matchesAvailability;
    });

    if (!currentUser) {
        return <Login onLogin={handleLogin} />;
    }
    
    const renderView = () => {
        switch(view) {
            case 'dashboard':
                return <Dashboard books={books} users={users} currentUser={currentUser} />;
            case 'books':
                return (
                    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <select onChange={(e) => handleFilterChange('category', e.target.value)} className="w-full p-2 rounded-md bg-white dark:bg-secondary-700 border border-secondary-300 dark:border-secondary-600 focus:ring-2 focus:ring-primary-500">
                                <option>All Categories</option>
                                {BOOK_CATEGORIES.map(c => <option key={c}>{c}</option>)}
                            </select>
                             <select onChange={(e) => handleFilterChange('genre', e.target.value)} className="w-full p-2 rounded-md bg-white dark:bg-secondary-700 border border-secondary-300 dark:border-secondary-600 focus:ring-2 focus:ring-primary-500">
                                <option>All Genres</option>
                                {BOOK_GENRES.map(g => <option key={g}>{g}</option>)}
                            </select>
                             <select onChange={(e) => handleFilterChange('language', e.target.value)} className="w-full p-2 rounded-md bg-white dark:bg-secondary-700 border border-secondary-300 dark:border-secondary-600 focus:ring-2 focus:ring-primary-500">
                                <option>All Languages</option>
                                {BOOK_LANGUAGES.map(l => <option key={l}>{l}</option>)}
                            </select>
                             <select onChange={(e) => handleFilterChange('availability', e.target.value)} className="w-full p-2 rounded-md bg-white dark:bg-secondary-700 border border-secondary-300 dark:border-secondary-600 focus:ring-2 focus:ring-primary-500">
                                <option>All</option>
                                <option>Available</option>
                                <option>On Loan</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                            {filteredBooks.map(book => (
                                <BookCard 
                                    key={book.id} 
                                    book={book} 
                                    currentUser={currentUser} 
                                    onBorrow={handleBorrowBook} 
                                    onReturn={handleReturnBook}
                                    onEdit={(b) => alert(`Editing ${b.title}`)}
                                    onDelete={(id) => alert(`Deleting book ${id}`)}
                                />
                            ))}
                        </div>
                    </div>
                );
            case 'members':
                 return (
                    <div className="p-4 sm:p-6 lg:p-8 animate-fadeIn">
                        <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-6">Member Management</h1>
                        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-secondary-50 dark:bg-secondary-700">
                                    <tr>
                                        <th className="p-4 font-semibold text-secondary-600 dark:text-secondary-300">Name</th>
                                        <th className="p-4 font-semibold text-secondary-600 dark:text-secondary-300">Email</th>
                                        <th className="p-4 font-semibold text-secondary-600 dark:text-secondary-300">Role</th>
                                        <th className="p-4 font-semibold text-secondary-600 dark:text-secondary-300">Membership ID</th>
                                        <th className="p-4 font-semibold text-secondary-600 dark:text-secondary-300">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(user => (
                                        <tr key={user.id} className="border-t border-secondary-200 dark:border-secondary-700">
                                            <td className="p-4 text-secondary-800 dark:text-secondary-200">{user.name}</td>
                                            <td className="p-4 text-secondary-600 dark:text-secondary-400">{user.email}</td>
                                            <td className="p-4"><span className="px-2 py-1 text-xs font-medium rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200">{user.role}</span></td>
                                            <td className="p-4 text-secondary-600 dark:text-secondary-400 font-mono">{user.membershipId}</td>
                                            <td className="p-4 flex space-x-2">
                                                <button className="text-yellow-500 hover:text-yellow-700">Edit</button>
                                                <button className="text-red-500 hover:text-red-700">Remove</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );
            default: return null;
        }
    };
    
    const NavButton: React.FC<{ icon: React.ReactNode; label: string; targetView: View; }> = ({ icon, label, targetView }) => (
        <button
            onClick={() => setView(targetView)}
            className={`flex items-center space-x-3 px-3 py-2 rounded-lg w-full text-left transition-colors duration-200 ${
                view === targetView
                    ? 'bg-primary-500 text-white'
                    : 'text-secondary-600 dark:text-secondary-300 hover:bg-secondary-200 dark:hover:bg-secondary-700'
            }`}
        >
            {icon}
            <span className="font-medium">{label}</span>
        </button>
    );

    return (
        <div className="flex h-screen bg-secondary-100 dark:bg-secondary-900 text-secondary-800 dark:text-secondary-200">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-secondary-800 shadow-lg flex flex-col p-4">
                <div className="flex items-center space-x-3 mb-8">
                    <BookOpenIcon className="w-10 h-10 text-primary-600 dark:text-primary-500" />
                    <span className="text-xl font-bold text-secondary-900 dark:text-white">Zenith Hub</span>
                </div>
                <nav className="flex-1 space-y-2">
                    {(currentUser.role === Role.Admin || currentUser.role === Role.Librarian) && (
                       <NavButton icon={<ChartBarIcon className="w-6 h-6"/>} label="Dashboard" targetView="dashboard" />
                    )}
                    <NavButton icon={<BookOpenIcon className="w-6 h-6"/>} label="Books" targetView="books" />
                    {(currentUser.role === Role.Admin || currentUser.role === Role.Librarian) && (
                       <NavButton icon={<UsersIcon className="w-6 h-6"/>} label="Members" targetView="members" />
                    )}
                </nav>
                <div className="mt-auto">
                    <div className="flex items-center p-2 rounded-lg bg-secondary-100 dark:bg-secondary-700">
                        <div className="flex-1">
                            <p className="font-semibold text-sm text-secondary-900 dark:text-white">{currentUser.name}</p>
                            <p className="text-xs text-secondary-500 dark:text-secondary-400">{currentUser.role}</p>
                        </div>
                        <button onClick={handleLogout} className="text-secondary-500 hover:text-red-500 dark:text-secondary-400 dark:hover:text-red-400 p-1 rounded-full">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                        </button>
                    </div>
                </div>
            </aside>
            
            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                <header className="flex-shrink-0 bg-white dark:bg-secondary-800 shadow-sm p-4 flex items-center justify-between">
                     <div className="relative w-full max-w-xs">
                        <input
                            type="text"
                            placeholder="Search books by title or author..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-full bg-secondary-100 dark:bg-secondary-700 border-transparent focus:ring-2 focus:ring-primary-500 focus:bg-white dark:focus:bg-secondary-800"
                        />
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        </div>
                    </div>
                    <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full text-secondary-500 hover:bg-secondary-100 dark:hover:bg-secondary-700">
                        {isDarkMode ? <SunIcon className="w-6 h-6 text-yellow-400"/> : <MoonIcon className="w-6 h-6 text-secondary-700"/>}
                    </button>
                </header>
                <div className="flex-1 overflow-y-auto">
                    {renderView()}
                </div>
            </main>
        </div>
    );
};

export default App;