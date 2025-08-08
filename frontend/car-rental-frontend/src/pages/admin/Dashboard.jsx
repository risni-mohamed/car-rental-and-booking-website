import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import { useNavigate } from "react-router-dom";

import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Users, Car, DollarSign, ClipboardList } from "lucide-react";

const StatCard = ({ title, value, Icon, onClick }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    onClick={onClick}
    className={`bg-white p-6 rounded-2xl shadow-md flex items-center gap-4 hover:shadow-xl transition ${
      onClick ? "cursor-pointer" : ""
    }`}
  >
    <Icon className="text-blue-600 w-8 h-8" />
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </motion.div>
);

const chartData = [
  { name: "Jan", bookings: 400 },
  { name: "Feb", bookings: 800 },
  { name: "Mar", bookings: 600 },
  { name: "Apr", bookings: 900 },
];

const Dashboard = () => {
  const navigate = useNavigate();

  const [userCount, setUserCount] = useState(0);
  const [activeCarCount, setActiveCarCount] = useState(0);
  const [bookingCount, setBookingCount] = useState(0);
  const [revenue, setRevenue] = useState(0);
  const [monthlyRevenue, setMonthlyRevenue] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Users
        const usersSnap = await getDocs(collection(db, "users"));
        setUserCount(usersSnap.size);

        // Fetch Cars
        const carsSnap = await getDocs(collection(db, "cars"));
        const activeCars = carsSnap.docs.filter(
          (doc) => doc.data().availability === "available"
        );
        setActiveCarCount(activeCars.length);

        // Fetch Bookings
        const bookingsSnap = await getDocs(collection(db, "bookings"));
        setBookingCount(bookingsSnap.size);

        let total = 0;
        const monthlyMap = {};

        bookingsSnap.docs.forEach((doc) => {
          const data = doc.data();
          if (data.amount && data.createdAt) {
            const date = data.createdAt.toDate();
            const month = date.toLocaleString("default", { month: "short" });

            monthlyMap[month] = (monthlyMap[month] || 0) + data.amount;
            total += data.amount;
          }
        });

        setRevenue((total / 100).toFixed(2));

        const monthly = Object.entries(monthlyMap)
          .sort((a, b) => new Date(`1 ${a[0]} 2025`) - new Date(`1 ${b[0]} 2025`))
          .map(([name, revenue]) => ({
            name,
            revenue: (revenue / 100).toFixed(2),
          }));

        setMonthlyRevenue(monthly);
      } catch (err) {
        console.error("Dashboard data error:", err);
      }
    };

    fetchData();
  }, []);

  const stats = [
    { title: "Total Bookings", value: bookingCount, icon: ClipboardList },
    {
      title: "Total Revenue",
      value: `Rs.${revenue}`,
      icon: DollarSign,
      onClick: () => navigate("/admin/revenue"),
    },
    { title: "Total Users", value: userCount, icon: Users },
    { title: "Active Cars", value: activeCarCount, icon: Car },
  ];

  return (
    <div className="p-6 space-y-10 mt-10">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-gray-800 mb-4"
      >
        Dashboard Overview
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(({ title, value, icon, onClick }, index) => (
          <StatCard
            key={index}
            title={title}
            value={value}
            Icon={icon}
            onClick={onClick}
          />
        ))}
      </div>

      {/* Monthly Bookings (Static Demo) */}
      {/*<motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white p-6 rounded-2xl shadow-md"
      >
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Monthly Bookings
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="bookings"
              stroke="#3b82f6"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>*/}

      {/* Monthly Revenue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-white p-6 rounded-2xl shadow-md"
      >
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Monthly Revenue (Rs.)
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyRevenue}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#10b981"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

export default Dashboard;
