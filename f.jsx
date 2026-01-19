import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Home, PlusCircle, List, PieChart, Settings,
    TrendingUp, TrendingDown, Coffee, Car, Film, ShoppingBag,
    Utensils, Wifi, Heart, Trash2, Search, ChevronRight,
    Sun, Moon, Download, AlertTriangle, X, Check,
    DollarSign, Calendar, Camera, Sparkles, MessageCircle
} from 'lucide-react';

// Mock data
const initialExpenses = [
    { id: 1, amount: 4.50, category: 'Coffee', date: '2026-01-11', note: 'Morning latte' },
    { id: 2, amount: 45.00, category: 'Food', date: '2026-01-10', note: 'Grocery run' },
    { id: 3, amount: 12.99, category: 'Entertainment', date: '2026-01-10', note: 'Netflix' },
    { id: 4, amount: 35.00, category: 'Transport', date: '2026-01-09', note: 'Uber rides' },
    { id: 5, amount: 89.00, category: 'Shopping', date: '2026-01-08', note: 'New headphones' },
    { id: 6, amount: 5.25, category: 'Coffee', date: '2026-01-08', note: 'Afternoon espresso' },
    { id: 7, amount: 28.00, category: 'Food', date: '2026-01-07', note: 'Dinner out' },
    { id: 8, amount: 15.00, category: 'Health', date: '2026-01-06', note: 'Vitamins' },
];

const categories = [
    { name: 'Food', icon: Utensils, color: '#10B981', budget: 400 },
    { name: 'Coffee', icon: Coffee, color: '#8B5CF6', budget: 60 },
    { name: 'Transport', icon: Car, color: '#3B82F6', budget: 200 },
    { name: 'Entertainment', icon: Film, color: '#F59E0B', budget: 100 },
    { name: 'Shopping', icon: ShoppingBag, color: '#EC4899', budget: 300 },
    { name: 'Health', icon: Heart, color: '#EF4444', budget: 150 },
    { name: 'Utilities', icon: Wifi, color: '#6366F1', budget: 100 },
];

const springConfig = { damping: 22, stiffness: 180 };

// Glass Card Component
const GlassCard = ({ children, className = '', depth = 1, onClick }) => {
    const depthStyles = {
        1: 'bg-white/10 backdrop-blur-xl border-white/20',
        2: 'bg-white/15 backdrop-blur-2xl border-white/30',
        3: 'bg-white/20 backdrop-blur-3xl border-white/40',
    };

    return (
        <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={springConfig}
            onClick={onClick}
            className={`rounded-3xl border shadow-xl ${depthStyles[depth]} ${className}`}
            style={{
                boxShadow: `0 8px 32px rgba(0, 0, 0, 0.1), 
                    inset 0 1px 0 rgba(255, 255, 255, 0.2),
                    inset 0 -1px 0 rgba(0, 0, 0, 0.1)`
            }}
        >
            {children}
        </motion.div>
    );
};

// Dashboard Screen
const Dashboard = ({ expenses, darkMode }) => {
    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
    const lastWeekTotal = 312.50;
    const trend = ((totalSpent - lastWeekTotal) / lastWeekTotal * 100).toFixed(1);
    const isUp = trend > 0;

    const categoryTotals = categories.map(cat => ({
        ...cat,
        total: expenses.filter(e => e.category === cat.name).reduce((sum, e) => sum + e.amount, 0)
    })).sort((a, b) => b.total - a.total);

    const avgDaily = (totalSpent / 7).toFixed(2);
    const topCategory = categoryTotals[0];

    return (
        <div className="p-4 space-y-4 pb-24">
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl font-bold text-white mb-6"
            >
                Good morning! ☀️
            </motion.h1>

            {/* Total Spent Card */}
            <GlassCard depth={3} className="p-6">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-white/60 text-sm mb-1">Total Spent This Week</p>
                        <motion.p
                            initial={{ scale: 0.5 }}
                            animate={{ scale: 1 }}
                            transition={springConfig}
                            className="text-4xl font-bold text-white"
                        >
                            ${totalSpent.toFixed(2)}
                        </motion.p>
                    </div>
                    <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${isUp ? 'bg-red-500/20' : 'bg-emerald-500/20'}`}>
                        {isUp ? <TrendingUp size={16} className="text-red-400" /> : <TrendingDown size={16} className="text-emerald-400" />}
                        <span className={`text-sm font-medium ${isUp ? 'text-red-400' : 'text-emerald-400'}`}>{Math.abs(trend)}%</span>
                    </div>
                </div>
            </GlassCard>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
                <GlassCard depth={2} className="p-4">
                    <p className="text-white/60 text-xs mb-1">Avg Daily</p>
                    <p className="text-xl font-semibold text-white">${avgDaily}</p>
                </GlassCard>
                <GlassCard depth={2} className="p-4">
                    <div className="flex items-center gap-2">
                        {topCategory && <topCategory.icon size={20} style={{ color: topCategory.color }} />}
                        <div>
                            <p className="text-white/60 text-xs mb-1">Top Category</p>
                            <p className="text-xl font-semibold text-white">{topCategory?.name}</p>
                        </div>
                    </div>
                </GlassCard>
            </div>

            {/* Pie Chart Visualization */}
            <GlassCard depth={2} className="p-5">
                <p className="text-white/80 text-sm font-medium mb-4">Category Breakdown</p>
                <div className="flex items-center justify-center">
                    <div className="relative w-40 h-40">
                        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                            {categoryTotals.filter(c => c.total > 0).reduce((acc, cat, i, arr) => {
                                const prevOffset = acc.offset;
                                const percentage = (cat.total / totalSpent) * 100;
                                const circumference = 2 * Math.PI * 40;
                                const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
                                const strokeDashoffset = -prevOffset * (circumference / 100);

                                acc.elements.push(
                                    <motion.circle
                                        key={cat.name}
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ delay: i * 0.1, duration: 0.5 }}
                                        cx="50"
                                        cy="50"
                                        r="40"
                                        fill="none"
                                        stroke={cat.color}
                                        strokeWidth="12"
                                        strokeDasharray={strokeDasharray}
                                        strokeDashoffset={strokeDashoffset}
                                        strokeLinecap="round"
                                    />
                                );
                                acc.offset += percentage;
                                return acc;
                            }, { elements: [], offset: 0 }).elements}
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                                <p className="text-2xl font-bold text-white">{categoryTotals.filter(c => c.total > 0).length}</p>
                                <p className="text-white/60 text-xs">categories</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-4 justify-center">
                    {categoryTotals.filter(c => c.total > 0).slice(0, 4).map(cat => (
                        <div key={cat.name} className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                            <span className="text-white/70 text-xs">{cat.name}</span>
                        </div>
                    ))}
                </div>
            </GlassCard>

            {/* Budget Progress */}
            <GlassCard depth={2} className="p-5">
                <p className="text-white/80 text-sm font-medium mb-3">Budget Progress</p>
                {categoryTotals.slice(0, 3).map(cat => {
                    const progress = Math.min((cat.total / cat.budget) * 100, 100);
                    const isOver = cat.total > cat.budget;
                    return (
                        <div key={cat.name} className="mb-3 last:mb-0">
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-white/70">{cat.name}</span>
                                <span className={isOver ? 'text-red-400' : 'text-white/70'}>
                                    ${cat.total.toFixed(0)} / ${cat.budget}
                                </span>
                            </div>
                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    className="h-full rounded-full"
                                    style={{
                                        backgroundColor: isOver ? '#EF4444' : progress > 80 ? '#F59E0B' : '#10B981'
                                    }}
                                />
                            </div>
                        </div>
                    );
                })}
            </GlassCard>
        </div>
    );
};

// Add Expense Screen
const AddExpense = ({ onAdd, darkMode }) => {
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('Food');
    const [date, setDate] = useState('2026-01-11');
    const [note, setNote] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSubmit = () => {
        if (!amount) return;
        onAdd({
            id: Date.now(),
            amount: parseFloat(amount),
            category,
            date,
            note
        });
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            setAmount('');
            setNote('');
        }, 1500);
    };

    const selectedCat = categories.find(c => c.name === category);

    return (
        <div className="p-4 space-y-4 pb-24">
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl font-bold text-white mb-6"
            >
                Add Expense
            </motion.h1>

            {/* Amount Input */}
            <GlassCard depth={3} className="p-6">
                <p className="text-white/60 text-sm mb-2">Amount</p>
                <div className="flex items-center gap-2">
                    <DollarSign size={32} className="text-emerald-400" />
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="bg-transparent text-4xl font-bold text-white w-full outline-none placeholder-white/30"
                    />
                </div>

                {/* Quick Amount Buttons */}
                <div className="flex gap-2 mt-4">
                    {[5, 10, 25, 50, 100].map(val => (
                        <motion.button
                            key={val}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setAmount(val.toString())}
                            className="flex-1 py-2 rounded-xl bg-white/10 text-white/80 text-sm font-medium hover:bg-white/20 transition-colors"
                        >
                            ${val}
                        </motion.button>
                    ))}
                </div>
            </GlassCard>

            {/* Category Selection */}
            <GlassCard depth={2} className="p-4">
                <p className="text-white/60 text-sm mb-3">Category</p>
                <div className="grid grid-cols-4 gap-2">
                    {categories.map(cat => (
                        <motion.button
                            key={cat.name}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setCategory(cat.name)}
                            className={`p-3 rounded-2xl flex flex-col items-center gap-1 transition-all ${category === cat.name
                                ? 'bg-white/20 ring-2 ring-white/40'
                                : 'bg-white/5 hover:bg-white/10'
                                }`}
                        >
                            <cat.icon size={24} style={{ color: cat.color }} />
                            <span className="text-white/70 text-xs">{cat.name}</span>
                        </motion.button>
                    ))}
                </div>
            </GlassCard>

            {/* Date & Note */}
            <div className="grid grid-cols-2 gap-3">
                <GlassCard depth={2} className="p-4">
                    <p className="text-white/60 text-xs mb-2">Date</p>
                    <div className="flex items-center gap-2">
                        <Calendar size={18} className="text-blue-400" />
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="bg-transparent text-white text-sm w-full outline-none"
                        />
                    </div>
                </GlassCard>
                <GlassCard depth={2} className="p-4">
                    <p className="text-white/60 text-xs mb-2">Receipt</p>
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center gap-2 text-white/70"
                    >
                        <Camera size={18} className="text-purple-400" />
                        <span className="text-sm">Add photo</span>
                    </motion.button>
                </GlassCard>
            </div>

            <GlassCard depth={2} className="p-4">
                <p className="text-white/60 text-xs mb-2">Note (optional)</p>
                <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="What was this for?"
                    className="bg-transparent text-white w-full outline-none placeholder-white/30"
                />
            </GlassCard>

            {/* Submit Button */}
            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                disabled={!amount}
                className={`w-full py-4 rounded-2xl font-semibold text-lg flex items-center justify-center gap-2 transition-all ${amount
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30'
                    : 'bg-white/10 text-white/40'
                    }`}
            >
                {showSuccess ? (
                    <>
                        <Check size={24} />
                        Added!
                    </>
                ) : (
                    <>
                        <PlusCircle size={24} />
                        Add Expense
                    </>
                )}
            </motion.button>
        </div>
    );
};

// Expense List Screen
const ExpenseList = ({ expenses, onDelete, darkMode }) => {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');

    const filteredExpenses = expenses
        .filter(e => {
            if (filter !== 'All') {
                const thisMonth = new Date().getMonth();
                const expMonth = new Date(e.date).getMonth();
                if (filter === 'This Month' && expMonth !== thisMonth) return false;
            }
            if (search) {
                return e.category.toLowerCase().includes(search.toLowerCase()) ||
                    e.note?.toLowerCase().includes(search.toLowerCase());
            }
            return true;
        })
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    const total = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);

    return (
        <div className="p-4 pb-24">
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl font-bold text-white mb-4"
            >
                Expenses
            </motion.h1>

            {/* Search */}
            <GlassCard depth={2} className="p-3 mb-4">
                <div className="flex items-center gap-2">
                    <Search size={20} className="text-white/50" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search expenses..."
                        className="bg-transparent text-white w-full outline-none placeholder-white/40"
                    />
                </div>
            </GlassCard>

            {/* Filter Chips */}
            <div className="flex gap-2 mb-4">
                {['All', 'This Month', 'Food', 'Coffee'].map(f => (
                    <motion.button
                        key={f}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === f
                            ? 'bg-white/20 text-white'
                            : 'bg-white/5 text-white/60 hover:bg-white/10'
                            }`}
                    >
                        {f}
                    </motion.button>
                ))}
            </div>

            {/* Expense Cards */}
            <div className="space-y-2">
                <AnimatePresence>
                    {filteredExpenses.map((expense, i) => {
                        const cat = categories.find(c => c.name === expense.category);
                        const IconComponent = cat?.icon || DollarSign;
                        return (
                            <motion.div
                                key={expense.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 100 }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <GlassCard depth={2} className="p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-10 h-10 rounded-xl flex items-center justify-center"
                                                style={{ backgroundColor: `${cat?.color}20` }}
                                            >
                                                <IconComponent size={20} style={{ color: cat?.color }} />
                                            </div>
                                            <div>
                                                <p className="text-white font-medium">{expense.category}</p>
                                                <p className="text-white/50 text-xs">{expense.note || expense.date}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <p className="text-white font-semibold">${expense.amount.toFixed(2)}</p>
                                            <motion.button
                                                whileTap={{ scale: 0.8 }}
                                                onClick={() => onDelete(expense.id)}
                                                className="p-2 rounded-full hover:bg-red-500/20 transition-colors"
                                            >
                                                <Trash2 size={16} className="text-red-400" />
                                            </motion.button>
                                        </div>
                                    </div>
                                </GlassCard>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Running Total */}
            <GlassCard depth={3} className="p-4 mt-4 sticky bottom-20">
                <div className="flex justify-between items-center">
                    <span className="text-white/70">Total ({filteredExpenses.length} items)</span>
                    <span className="text-xl font-bold text-white">${total.toFixed(2)}</span>
                </div>
            </GlassCard>
        </div>
    );
};

// Category Breakdown Screen
const CategoryBreakdown = ({ expenses, darkMode }) => {
    const [expanded, setExpanded] = useState(null);

    const categoryData = categories.map(cat => ({
        ...cat,
        total: expenses.filter(e => e.category === cat.name).reduce((sum, e) => sum + e.amount, 0),
        count: expenses.filter(e => e.category === cat.name).length
    })).sort((a, b) => b.total - a.total);

    const totalSpent = categoryData.reduce((sum, c) => sum + c.total, 0);

    return (
        <div className="p-4 pb-24">
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl font-bold text-white mb-6"
            >
                Categories
            </motion.h1>

            <div className="space-y-3">
                {categoryData.map((cat, i) => {
                    const percentage = totalSpent > 0 ? (cat.total / totalSpent * 100).toFixed(1) : 0;
                    const budgetProgress = (cat.total / cat.budget * 100);
                    const isExpanded = expanded === cat.name;

                    return (
                        <motion.div
                            key={cat.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <GlassCard
                                depth={2}
                                className="p-4 cursor-pointer"
                                onClick={() => setExpanded(isExpanded ? null : cat.name)}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-12 h-12 rounded-2xl flex items-center justify-center"
                                            style={{ backgroundColor: `${cat.color}20` }}
                                        >
                                            <cat.icon size={24} style={{ color: cat.color }} />
                                        </div>
                                        <div>
                                            <p className="text-white font-medium">{cat.name}</p>
                                            <p className="text-white/50 text-sm">{cat.count} transactions</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="text-right">
                                            <p className="text-white font-semibold">${cat.total.toFixed(2)}</p>
                                            <p className="text-white/50 text-xs">{percentage}%</p>
                                        </div>
                                        <motion.div
                                            animate={{ rotate: isExpanded ? 90 : 0 }}
                                            transition={springConfig}
                                        >
                                            <ChevronRight size={20} className="text-white/50" />
                                        </motion.div>
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={springConfig}
                                            className="overflow-hidden"
                                        >
                                            <div className="pt-4 mt-4 border-t border-white/10">
                                                <div className="flex justify-between text-sm mb-2">
                                                    <span className="text-white/60">Budget: ${cat.budget}</span>
                                                    <span className={budgetProgress > 100 ? 'text-red-400' : 'text-emerald-400'}>
                                                        {budgetProgress.toFixed(0)}% used
                                                    </span>
                                                </div>
                                                <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${Math.min(budgetProgress, 100)}%` }}
                                                        transition={{ duration: 0.5 }}
                                                        className="h-full rounded-full"
                                                        style={{ backgroundColor: cat.color }}
                                                    />
                                                </div>

                                                {/* Mini donut */}
                                                <div className="flex items-center justify-center mt-4">
                                                    <div className="relative w-20 h-20">
                                                        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                                                            <circle cx="50" cy="50" r="35" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
                                                            <motion.circle
                                                                initial={{ pathLength: 0 }}
                                                                animate={{ pathLength: Math.min(budgetProgress / 100, 1) }}
                                                                transition={{ duration: 0.8 }}
                                                                cx="50" cy="50" r="35"
                                                                fill="none"
                                                                stroke={cat.color}
                                                                strokeWidth="10"
                                                                strokeLinecap="round"
                                                                style={{ pathLength: Math.min(budgetProgress / 100, 1) }}
                                                            />
                                                        </svg>
                                                        <div className="absolute inset-0 flex items-center justify-center">
                                                            <cat.icon size={20} style={{ color: cat.color }} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </GlassCard>
                        </motion.div>
                    );
                })}
            </div>

            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-6 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold flex items-center justify-center gap-2"
            >
                <Settings size={20} />
                Set Budgets
            </motion.button>
        </div>
    );
};

// Settings Screen
const SettingsScreen = ({ darkMode, setDarkMode }) => {
    const [currency, setCurrency] = useState('USD');
    const [showClearModal, setShowClearModal] = useState(false);

    const settingItems = [
        { icon: darkMode ? Moon : Sun, label: 'Dark Mode', toggle: true, value: darkMode, onChange: () => setDarkMode(!darkMode) },
        { icon: DollarSign, label: 'Currency', value: currency },
        { icon: Download, label: 'Export as CSV', action: true },
        { icon: Download, label: 'Export as JSON', action: true },
        { icon: Sparkles, label: 'AI Assistant', badge: 'Beta' },
        { icon: AlertTriangle, label: 'Clear All Data', danger: true, onClick: () => setShowClearModal(true) },
    ];

    return (
        <div className="p-4 pb-24">
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl font-bold text-white mb-6"
            >
                Settings
            </motion.h1>

            <div className="space-y-2">
                {settingItems.map((item, i) => (
                    <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                    >
                        <GlassCard depth={2} className="p-4" onClick={item.onClick}>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <item.icon size={22} className={item.danger ? 'text-red-400' : 'text-white/70'} />
                                    <span className={`font-medium ${item.danger ? 'text-red-400' : 'text-white'}`}>
                                        {item.label}
                                    </span>
                                    {item.badge && (
                                        <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-400 text-xs font-medium">
                                            {item.badge}
                                        </span>
                                    )}
                                </div>
                                {item.toggle ? (
                                    <motion.button
                                        onClick={item.onChange}
                                        className={`w-12 h-7 rounded-full p-1 transition-colors ${item.value ? 'bg-emerald-500' : 'bg-white/20'}`}
                                    >
                                        <motion.div
                                            animate={{ x: item.value ? 20 : 0 }}
                                            transition={springConfig}
                                            className="w-5 h-5 rounded-full bg-white shadow-md"
                                        />
                                    </motion.button>
                                ) : item.action ? (
                                    <ChevronRight size={20} className="text-white/50" />
                                ) : null}
                            </div>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>

            {/* Theme Picker */}
            <GlassCard depth={2} className="p-4 mt-4">
                <p className="text-white/70 text-sm mb-3">Accent Color</p>
                <div className="flex gap-3">
                    {['#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B'].map(color => (
                        <motion.button
                            key={color}
                            whileTap={{ scale: 0.8 }}
                            className="w-10 h-10 rounded-full ring-2 ring-white/20"
                            style={{ backgroundColor: color }}
                        />
                    ))}
                </div>
            </GlassCard>

            {/* AI Chat Teaser */}
            <GlassCard depth={3} className="p-5 mt-4 bg-gradient-to-br from-purple-500/20 to-blue-500/20">
                <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                        <MessageCircle size={24} className="text-white" />
                    </div>
                    <div className="flex-1">
                        <p className="text-white font-semibold">AI Assistant</p>
                        <p className="text-white/60 text-sm mt-1">
                            Ask questions like "What did I spend on coffee this week?"
                        </p>
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            className="mt-3 px-4 py-2 rounded-xl bg-white/10 text-white/80 text-sm font-medium"
                        >
                            Try it out →
                        </motion.button>
                    </div>
                </div>
            </GlassCard>

            {/* Clear Data Modal */}
            <AnimatePresence>
                {showClearModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                        onClick={() => setShowClearModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={e => e.stopPropagation()}
                            className="bg-slate-800/90 backdrop-blur-xl rounded-3xl p-6 max-w-sm w-full border border-white/10"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                                    <AlertTriangle size={24} className="text-red-400" />
                                </div>
                                <div>
                                    <p className="text-white font-semibold">Clear All Data?</p>
                                    <p className="text-white/60 text-sm">This cannot be undone</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowClearModal(false)}
                                    className="flex-1 py-3 rounded-xl bg-white/10 text-white font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => setShowClearModal(false)}
                                    className="flex-1 py-3 rounded-xl bg-red-500 text-white font-medium"
                                >
                                    Clear
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Main App
export default function MintlyApp() {
    const [activeTab, setActiveTab] = useState('home');
    const [expenses, setExpenses] = useState(initialExpenses);
    const [darkMode, setDarkMode] = useState(true);

    const handleAddExpense = (expense) => {
        setExpenses(prev => [expense, ...prev]);
    };

    const handleDeleteExpense = (id) => {
        setExpenses(prev => prev.filter(e => e.id !== id));
    };

    const tabs = [
        { id: 'home', icon: Home, label: 'Home' },
        { id: 'list', icon: List, label: 'List' },
        { id: 'add', icon: PlusCircle, label: 'Add', special: true },
        { id: 'categories', icon: PieChart, label: 'Categories' },
        { id: 'settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <div className={`min-h-screen ${darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-slate-100 via-white to-slate-100'}`}>
            {/* Decorative background blobs */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            {/* Content */}
            <div className="relative max-w-md mx-auto min-h-screen">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={springConfig}
                    >
                        {activeTab === 'home' && <Dashboard expenses={expenses} darkMode={darkMode} />}
                        {activeTab === 'add' && <AddExpense onAdd={handleAddExpense} darkMode={darkMode} />}
                        {activeTab === 'list' && <ExpenseList expenses={expenses} onDelete={handleDeleteExpense} darkMode={darkMode} />}
                        {activeTab === 'categories' && <CategoryBreakdown expenses={expenses} darkMode={darkMode} />}
                        {activeTab === 'settings' && <SettingsScreen darkMode={darkMode} setDarkMode={setDarkMode} />}
                    </motion.div>
                </AnimatePresence>

                {/* Bottom Navigation */}
                <div className="fixed bottom-0 left-0 right-0 p-4">
                    <div className="max-w-md mx-auto">
                        <GlassCard depth={3} className="px-2 py-3">
                            <div className="flex items-center justify-around">
                                {tabs.map((tab) => {
                                    const isActive = activeTab === tab.id;
                                    return (
                                        <motion.button
                                            key={tab.id}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={() => setActiveTab(tab.id)}
                                            className="relative flex flex-col items-center"
                                        >
                                            {tab.special ? (
                                                <motion.div
                                                    whileHover={{ scale: 1.1 }}
                                                    className="w-14 h-14 -mt-8 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/30"
                                                >
                                                    <tab.icon size={28} className="text-white" />
                                                </motion.div>
                                            ) : (
                                                <>
                                                    <motion.div
                                                        animate={{
                                                            scale: isActive ? 1.1 : 1,
                                                            y: isActive ? -2 : 0
                                                        }}
                                                        transition={springConfig}
                                                    >
                                                        <tab.icon
                                                            size={isActive ? 26 : 24}
                                                            className={isActive ? 'text-emerald-400' : 'text-white/50'}
                                                            strokeWidth={isActive ? 2.5 : 2}
                                                        />
                                                    </motion.div>
                                                    <span className={`text-xs mt-1 ${isActive ? 'text-emerald-400' : 'text-white/40'}`}>
                                                        {tab.label}
                                                    </span>
                                                    {isActive && (
                                                        <motion.div
                                                            layoutId="activeTab"
                                                            className="absolute -bottom-1 w-1 h-1 rounded-full bg-emerald-400"
                                                            transition={springConfig}
                                                        />
                                                    )}
                                                </>
                                            )}
                                        </motion.button>
                                    );
                                })}
                            </div>
                        </GlassCard>
                    </div>
                </div>
            </div>
        </div>
    );
}
