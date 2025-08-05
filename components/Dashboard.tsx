import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { type Book, type User, Role } from "../types";
import { BookOpenIcon, UsersIcon, QrCodeIcon } from "./icons";

interface DashboardProps {
  books: Book[];
  users: User[];
  currentUser: User;
}

const StatCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  value: string | number;
  color: string;
}> = ({ icon, title, value, color }) => (
  <div className="bg-white dark:bg-secondary-800 p-6 rounded-xl shadow-md flex items-center space-x-4 transition-all hover:shadow-lg hover:-translate-y-1">
    <div className={`rounded-full p-3 ${color}`}>{icon}</div>
    <div>
      <p className="text-sm text-secondary-600 dark:text-secondary-400">
        {title}
      </p>
      <p className="text-2xl font-bold text-secondary-900 dark:text-white">
        {value}
      </p>
    </div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ books, users, currentUser }) => {
  const totalBooks = books.length;
  const availableBooks = books.filter((b) => b.isAvailable).length;
  const onLoanBooks = totalBooks - availableBooks;
  const totalMembers = users.filter((u) => u.role === Role.Member).length;

  // Mock data for charts
  const borrowingData = [
    { name: "Jan", borrowed: 30 },
    { name: "Feb", borrowed: 45 },
    { name: "Mar", borrowed: 60 },
    { name: "Apr", borrowed: 50 },
    { name: "May", borrowed: 70 },
    { name: "Jun", borrowed: 85 },
  ];

  const mostBorrowedBooks = books
    .filter((b) => !b.isAvailable)
    .slice(0, 5)
    .map((b) => ({
      name: b.title.split(" ")[0],
      borrows: Math.floor(Math.random() * 50) + 10,
    }));

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 animate-fadeIn">
      <h1 className="text-3xl font-bold text-secondary-900 dark:text-white">
        Welcome, {currentUser.name}!
      </h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={<BookOpenIcon className="w-6 h-6 text-white" />}
          title="Total Books"
          value={totalBooks}
          color="bg-blue-500"
        />
        <StatCard
          icon={<UsersIcon className="w-6 h-6 text-white" />}
          title="Total Members"
          value={totalMembers}
          color="bg-green-500"
        />
        <StatCard
          icon={<BookOpenIcon className="w-6 h-6 text-white" />}
          title="Books on Loan"
          value={onLoanBooks}
          color="bg-yellow-500"
        />
        <StatCard
          icon={<QrCodeIcon className="w-6 h-6 text-white" />}
          title="Available Books"
          value={availableBooks}
          color="bg-purple-500"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-secondary-800 p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold text-secondary-800 dark:text-white mb-4">
            Monthly Lending Report
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={borrowingData}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="rgba(100, 116, 139, 0.3)"
              />
              <XAxis dataKey="name" tick={{ fill: "rgb(100 116 139)" }} />
              <YAxis tick={{ fill: "rgb(100 116 139)" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(30, 41, 59, 0.9)",
                  borderColor: "rgb(51 65 85)",
                  color: "white",
                }}
                cursor={{ fill: "rgba(60, 100, 250, 0.1)" }}
              />
              <Legend />
              <Bar dataKey="borrowed" fill="#3b82f6" name="Books Borrowed" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white dark:bg-secondary-800 p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold text-secondary-800 dark:text-white mb-4">
            Most Popular Books
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mostBorrowedBooks} layout="vertical">
              <CartesianGrid
                strokeDasharray="3 3"
                horizontal={false}
                stroke="rgba(100, 116, 139, 0.3)"
              />
              <XAxis type="number" tick={{ fill: "rgb(100 116 139)" }} />
              <YAxis
                type="category"
                dataKey="name"
                width={80}
                tick={{ fill: "rgb(100 116 139)" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(30, 41, 59, 0.9)",
                  borderColor: "rgb(51 65 85)",
                  color: "white",
                }}
                cursor={{ fill: "rgba(60, 100, 250, 0.1)" }}
              />
              <Bar dataKey="borrows" fill="#10b981" name="Total Borrows" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
