import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, DollarSign, Activity, RefreshCcw,
  LayoutDashboard, Trophy, Mail, MapPin, Clock, Search
} from 'lucide-react';

const AdminDashboard = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('All');

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://stadium-backend-8vd6.vercel.app/stadium/admin/bookings`);
      setData(res.data);
    } catch (err) {
      console.log("Error fetching bookings:", err.message);
    }
    setTimeout(() => setLoading(false), 500);
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`${BASE_URL}/stadium/bookings/${id}`);
        Swal.fire('Deleted!', 'Booking has been deleted.', 'success');
        fetchData();
      } catch (err) {
        Swal.fire('Error!', 'Failed to delete booking.', 'error');
        console.log("Error deleting booking:", err.message);
      }
    }
  };

  const filteredData = activeTab === 'All'
    ? data
    : data.filter(item => (item.sportName || item.sport || '').toLowerCase() === activeTab.toLowerCase());

  const groupedData = filteredData.reduce((acc, curr) => {
    const sport = curr.sportName || curr.sport || 'Other';
    if (!acc[sport]) acc[sport] = [];
    acc[sport].push(curr);
    return acc;
  }, {});

  const totalRevenue = filteredData.reduce((acc, curr) => acc + (curr.price || 0), 0);

  const containerVars = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVars = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } } };

  const SidebarItem = ({ name, icon: Icon }) => (
    <motion.button
      whileHover={{ x: 5 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setActiveTab(name)}
      className={`w-full flex items-center space-x-4 px-6 py-4 rounded-xl transition-all mb-2 ${activeTab === name
        ? "bg-orange-500 text-black font-black shadow-lg shadow-orange-500/20"
        : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
        }`}
    >
      <Icon size={20} />
      <span className="uppercase tracking-widest text-xs font-bold">{name}</span>
    </motion.button>
  );

  return (
    <div className="flex min-h-screen bg-[#050505] text-white font-sans overflow-hidden">

      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-72 bg-zinc-950 border-r border-zinc-900 flex flex-col p-6"
      >
        <div className="mb-10 px-2">
          <h1 className="text-3xl font-black text-orange-500 italic tracking-tighter uppercase">
            STAR SPORT<span className="text-white not-italic font-light">CLUB</span>
          </h1>
        </div>

        <nav className="flex-1">
          <p className="text-zinc-600 text-[10px] font-black uppercase mb-4 px-2">Main Menu</p>
          <SidebarItem name="All" icon={LayoutDashboard} />
          <SidebarItem name="Cricket" icon={Trophy} />
          <SidebarItem name="Football" icon={Trophy} />
          <SidebarItem name="Badminton" icon={Trophy} />
        </nav>

        <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black text-zinc-400 uppercase">Server: Karachi-DC1</span>
          </div>
        </div>
      </motion.div>

      <div className="flex-1 h-screen overflow-y-auto custom-scrollbar">
        <div className="max-w-7xl mx-auto p-10">

          <div className="flex justify-between items-end mb-10">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="text-5xl font-black uppercase italic text-white leading-none">
                {activeTab} <span className="text-orange-500 text-stroke">Analytics</span>
              </h2>
              <p className="text-zinc-500 mt-2 font-medium">Monitoring real-time stadium bookings and player activity</p>
            </motion.div>

            <motion.button
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
              onClick={fetchData}
              className="bg-zinc-900 p-4 rounded-2xl border border-zinc-800 text-orange-500"
            >
              <RefreshCcw className={loading ? "animate-spin" : ""} size={24} />
            </motion.button>
          </div>

          <motion.div
            variants={containerVars}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
          >
            {[ 
              { label: 'Total Revenue', value: `Rs. ${totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-500' },
              { label: 'Total Players', value: filteredData.length, icon: Users, color: 'text-orange-500' },
              { label: 'Platform Status', value: 'Active', icon: Activity, color: 'text-blue-500' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={itemVars}
                whileHover={{ y: -5, borderColor: '#f97316' }}
                className="bg-zinc-900/40 backdrop-blur-md p-8 rounded-[2rem] border border-zinc-800 flex justify-between items-start group"
              >
                <div>
                  <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">{stat.label}</p>
                  <h3 className="text-4xl font-black">{stat.value}</h3>
                </div>
                <div className={`p-3 rounded-xl bg-zinc-800 ${stat.color} group-hover:scale-110 transition-transform`}>
                  <stat.icon size={24} />
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-zinc-950 rounded-[2.5rem] border border-zinc-900 shadow-2xl overflow-hidden"
          >
            <div className="p-8 border-b border-zinc-900 flex justify-between items-center bg-zinc-900/20">
              <h3 className="font-black uppercase italic text-sm tracking-widest text-zinc-400">Booking Manifest</h3>
              <div className="bg-zinc-900 px-4 py-2 rounded-full border border-zinc-800 flex items-center space-x-2 text-zinc-500">
                <Search size={14} />
                <span className="text-[10px] font-bold uppercase">Quick Filter</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="text-zinc-600 text-[10px] font-black uppercase tracking-widest border-b border-zinc-900">
                  <tr>
                    <th className="px-8 py-6">Player Details</th>
                    <th className="px-8 py-6">Origin</th>
                    <th className="px-8 py-6">Discipline & Time</th>
                    <th className="px-8 py-6">Schedule</th>
                    <th className="px-8 py-6 text-right">Settlement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900">
                  <AnimatePresence mode='popLayout'>
                    {Object.keys(groupedData).length > 0 ? Object.keys(groupedData).map((sport) => (
                      <React.Fragment key={sport}>
                        <tr className="bg-zinc-900/40">
                          <td colSpan="5" className="px-8 py-2 text-orange-400 font-black uppercase italic">{sport}</td>
                        </tr>
                        {groupedData[sport].map((b) => (
                          <motion.tr
                            layout
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.3 }}
                            key={b._id}
                            className="hover:bg-orange-500/[0.02] group transition-colors"
                          >
                            <td className="px-8 py-6">
                              <div className="flex flex-col">
                                <span className="font-black text-white group-hover:text-orange-500 transition-colors uppercase italic">{b.name}</span>
                                <div className="flex items-center space-x-3 mt-1">
                                  <span className="text-zinc-500 text-[10px] flex items-center"><Mail size={10} className="mr-1" /> {b.email}</span>
                                  <span className="text-zinc-500 text-[10px] flex items-center"><Activity size={10} className="mr-1" /> {b.phone}</span>
                                </div>
                                <span className="text-zinc-400 text-[10px] font-bold mt-1 uppercase">Seat: {b.seatNumber || 'N/A'}</span>
                              </div>
                            </td>
                            <td className="px-8 py-6">{b.city}, {b.country || 'Pakistan'}</td>
                            <td className="px-8 py-6">
                              <span className="text-xs font-black uppercase italic text-orange-500">{b.sportName || b.sport}</span>
                              <span className="text-zinc-400 text-[10px] font-bold flex items-center mt-1 uppercase">
                                <Clock size={12} className="mr-1" /> {b.timing || b.slot || '18:00 - 20:00'}
                              </span>
                            </td>
                            <td className="px-8 py-6">
                              <div className="flex flex-col">
                                <span className="text-white text-xs font-bold">{b.date || '2026-01-01'}</span>
                                <span className="text-zinc-500 font-black text-[9px] uppercase tracking-[0.2em]">{b.day || 'Monday'}</span>
                              </div>
                            </td>
                            <td className="px-8 py-6 text-right flex justify-end items-center space-x-2">
                              <motion.span
                                whileHover={{ scale: 1.1 }}
                                className="inline-block bg-red-600 text-white px-3 py-1 rounded-full font-black text-[11px] uppercase italic cursor-pointer"
                                onClick={() => handleDelete(b._id)}
                              >
                                Delete
                              </motion.span>
                              <motion.span
                                whileHover={{ scale: 1.1 }}
                                className="inline-block bg-orange-500 text-black px-4 py-1 rounded-full font-black text-[11px] uppercase italic"
                              >
                                Rs. {b.price || 0}
                              </motion.span>
                            </td>
                          </motion.tr>
                        ))}
                      </React.Fragment>
                    )) : (
                      <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <td colSpan="5" className="p-20 text-center text-zinc-700 uppercase font-black italic tracking-[0.5em]">No Data Found</td>
                      </motion.tr>
                    )}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #050505; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #222; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #f97316; }
        .text-stroke { -webkit-text-stroke: 1px #444; color: transparent; }
      `}</style>
    </div>
  );
};

export default AdminDashboard;




