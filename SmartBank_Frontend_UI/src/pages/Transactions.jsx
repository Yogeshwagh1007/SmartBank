import React, { useMemo, useState } from "react";
import { Search, ArrowDownLeft, ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { TransactionList } from "./Dashboard";

const transactions = [
  { name: "Salary credited", date: "24 Dec 2026", type: "credit", amount: "+₹45,000.00", tag: "Income" },
  { name: "Grocery Store", date: "22 Dec 2026", type: "debit", amount: "-₹2,450.00", tag: "Shopping" },
  { name: "Electricity Bill", date: "20 Dec 2026", type: "debit", amount: "-₹1,200.00", tag: "Bills" },
  { name: "Online transfer received", date: "18 Dec 2026", type: "credit", amount: "+₹5,000.00", tag: "Transfer" },
  { name: "Fuel Station", date: "16 Dec 2026", type: "debit", amount: "-₹2,000.00", tag: "Travel" },
  { name: "Cash deposit", date: "12 Dec 2026", type: "credit", amount: "+₹10,000.00", tag: "Deposit" }
];

export default function Transactions() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => transactions.filter((item) => {
    const matchesType = filter === "all" || item.type === filter;
    const matchesSearch = `${item.name} ${item.tag} ${item.date}`.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  }), [filter, search]);
  return <div className="page">
    <div className="page-heading-row"><div><div className="eyebrow">ACCOUNT ACTIVITY</div><h1>Transactions</h1><p>Review your recent deposits and withdrawals.</p></div></div>
    <div className="content-card transaction-tools">
      <div className="search-box"><Search size={18} /><input placeholder="Search transactions..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
      <div className="filter-control"><SlidersHorizontal size={17} /><select value={filter} onChange={(e) => setFilter(e.target.value)}><option value="all">All transactions</option><option value="credit">Deposits</option><option value="debit">Withdrawals</option></select></div>
    </div>
    <section className="content-card"><div className="section-title"><div><h2>Transaction History</h2><p>{filtered.length} transactions found · sample data</p></div></div>{filtered.length ? <TransactionList items={filtered} /> : <div className="empty-state">No matching transactions found.</div>}</section>
    <p className="demo-disclaimer">Sample transaction history for UI demonstration only.</p>
  </div>;
}
