import React, { useEffect, useState, useCallback } from "react";

import {
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Wallet,
  TrendingUp,
  ArrowRight,
  Bell
} from "lucide-react";

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API_BASE = "/api/accounts";
const TRANSACTION_API = "/api/transactions";

function formatMoney(value) {
  if (value === null || value === undefined) {
    return "Unavailable";
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return "Unavailable";
  }

  return `₹${number.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

export default function Dashboard() {
  const { user, token } = useAuth();

  const firstName = user?.name?.split(" ")[0] || "Customer";

  const [balance, setBalance] = useState(null);
  const [balanceLoading, setBalanceLoading] = useState(true);

  const [transactions, setTransactions] = useState([]);
  const [transactionsLoading, setTransactionsLoading] = useState(true);

  const [action, setAction] = useState(null);
  const [amount, setAmount] = useState("");
  const [toAccountNumber, setToAccountNumber] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // FETCH ACCOUNT BALANCE

  const fetchBalance = useCallback(async (signal) => {
    if (!token) {
      setBalance(null);
      setBalanceLoading(false);
      return;
    }

    setBalanceLoading(true);

    try {
      const response = await fetch(`${API_BASE}/balance`, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        signal
      });

      if (!response.ok) {
        throw new Error(
          `Failed to fetch balance. Status: ${response.status}`
        );
      }

      const data = await response.json();

      if (!signal?.aborted) {
        setBalance(data.balance);
      }

    } catch (err) {
      if (!signal?.aborted) {
        console.error("Balance API Error:", err);
        setBalance(null);
        setError(err.message);
      }

    } finally {
      if (!signal?.aborted) {
        setBalanceLoading(false);
      }
    }
  }, [token]);

  // FETCH TRANSACTION HISTORY

  const fetchTransactions = useCallback(async (signal) => {
    if (!token) {
      setTransactions([]);
      setTransactionsLoading(false);
      return;
    }

    setTransactionsLoading(true);

    try {
      const response = await fetch(TRANSACTION_API, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        signal
      });

      if (!response.ok) {
        throw new Error(
          `Failed to fetch transactions. Status: ${response.status}`
        );
      }

      const data = await response.json();

      if (!signal?.aborted) {
        setTransactions(Array.isArray(data) ? data : []);
      }

    } catch (err) {
      if (!signal?.aborted) {
        console.error("Transaction API Error:", err);
        setTransactions([]);
      }

    } finally {
      if (!signal?.aborted) {
        setTransactionsLoading(false);
      }
    }
  }, [token]);

  // LOAD DATA AFTER LOGIN

  useEffect(() => {
    const controller = new AbortController();

    fetchBalance(controller.signal);
    fetchTransactions(controller.signal);

    return () => controller.abort();
  }, [fetchBalance, fetchTransactions]);

  // OPEN FORM

  const openAction = (type) => {
    setAction(type);
    setAmount("");
    setToAccountNumber("");
    setError("");
    setSuccess("");
  };

  // CLOSE FORM

  const closeAction = () => {
    if (loading) return;

    setAction(null);
    setAmount("");
    setToAccountNumber("");
    setError("");
  };

  // DEPOSIT / WITHDRAW / TRANSFER

  const handleTransaction = async (e) => {
    e.preventDefault();

    if (!token) {
      setError("Please login first.");
      return;
    }

    if (!["deposit", "withdraw", "transfer"].includes(action)) {
      setError("Invalid transaction type.");
      return;
    }

    if (
      !/^\d+(\.\d{1,2})?$/.test(amount) ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      setError("Enter a valid positive amount (up to 2 decimals).");
      return;
    }

    if (action === "transfer" && !toAccountNumber.trim()) {
      setError("Receiver account number is required.");
      return;
    }

    if (loading) return;

    const requestBody =
      action === "transfer"
        ? {
            toAccountNumber: toAccountNumber.trim(),
            amount
          }
        : {
            amount
          };

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_BASE}/${action}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("Session expired. Please login again.");
        }

        if (response.status === 403) {
          throw new Error("You are not authorized.");
        }

        const contentType =
          response.headers.get("content-type") || "";

        const data = contentType.includes("application/json")
          ? await response.json()
          : null;

        throw new Error(
          data?.message ||
          data?.detail ||
          `${action} failed. Please try again.`
        );
      }

      const data = await response.json();

      // UPDATE BALANCE
      setBalance(data.balance);
      setBalanceLoading(false);

      setSuccess(
        action === "deposit"
          ? "Deposit successful!"
          : action === "withdraw"
          ? "Withdrawal successful!"
          : "Money transferred successfully!"
      );

      setAction(null);
      setAmount("");
      setToAccountNumber("");

      // REFRESH TRANSACTION HISTORY
      fetchTransactions();

    } catch (err) {
      setError(err.message || "Something went wrong.");

    } finally {
      setLoading(false);
    }
  };

  // FORMAT RECENT TRANSACTIONS

  const recentTransactions = transactions.slice(0, 5).map((t) => {
    const isCredit = ["DEPOSIT", "TRANSFER_IN"].includes(t.type);

    return {
      id: t.id,
      name: t.description || t.type,
      date: t.transactionDate
        ? new Date(t.transactionDate).toLocaleDateString("en-IN")
        : "Unknown date",
      type: isCredit ? "credit" : "debit",
      amount: `${isCredit ? "+" : "-"}${formatMoney(t.amount)}`,
      tag: (t.type || "TRANSACTION").replaceAll("_", " ")
    };
  });

  return (
    <div className="page">

      {/* PAGE HEADING */}

      <div className="page-heading-row">
        <div>
          <div className="eyebrow">OVERVIEW</div>

          <h1>
            Welcome back, {firstName}
            <span className="wave"> ✦</span>
          </h1>

          <p>Here's what's happening with your account today.</p>
        </div>

        <button
          type="button"
          className="notification-button"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <i />
        </button>
      </div>

      {/* BALANCE BANNER */}

      <section className="balance-banner">
        <div>
          <span className="banner-label">
            TOTAL ACCOUNT BALANCE
          </span>

          <h2>
            {balanceLoading ? "Loading..." : formatMoney(balance)}
          </h2>

          <div className="balance-change">
            <TrendingUp size={15} />
            Your SmartBank account overview
          </div>
        </div>

        <div className="card-chip">
          <CreditCard size={31} />
          <span>SMARTBANK</span>
          <small>•••• &nbsp; •••• &nbsp; •••• &nbsp; 2048</small>
        </div>
      </section>

      {/* STATISTICS */}

      <div className="stats-grid">
        <StatCard
          icon={<Wallet />}
          label="Available Balance"
          amount={balanceLoading ? "Loading..." : formatMoney(balance)}
          note="Live account balance"
          tone="blue"
        />

        <StatCard
          icon={<ArrowDownLeft />}
          label="Total Deposits"
          amount="Demo"
          note="Transaction summary coming soon"
          tone="green"
        />

        <StatCard
          icon={<ArrowUpRight />}
          label="Total Withdrawals"
          amount="Demo"
          note="Transaction summary coming soon"
          tone="orange"
        />
      </div>

      {/* SUCCESS MESSAGE */}

      {success && (
        <div
          role="status"
          style={{
            padding: "14px",
            marginTop: "16px",
            background: "#dcfce7",
            color: "#166534",
            borderRadius: "10px"
          }}
        >
          {success}
        </div>
      )}

      {/* ERROR MESSAGE */}

      {error && (
        <div
          role="alert"
          style={{
            padding: "14px",
            marginTop: "16px",
            background: "#fee2e2",
            color: "#991b1b",
            borderRadius: "10px"
          }}
        >
          {error}
        </div>
      )}

      {/* RECENT TRANSACTIONS */}

      <section className="content-card transactions-card">
        <div className="section-title">
          <div>
            <h2>Recent Transactions</h2>
            <p>Your latest account activity</p>
          </div>

          <Link to="/transactions" className="text-link">
            View all <ArrowRight size={16} />
          </Link>
        </div>

        {transactionsLoading ? (
          <p>Loading transactions...</p>
        ) : recentTransactions.length === 0 ? (
          <p>No transactions found.</p>
        ) : (
          <TransactionList items={recentTransactions} />
        )}
      </section>

      {/* QUICK ACTIONS */}

      <section className="quick-actions">
        <div>
          <h2>Quick Actions</h2>
          <p>Common banking shortcuts</p>
        </div>

        <div className="quick-action-list">
          <QuickAction
            icon={<ArrowDownLeft />}
            title="Deposit"
            desc="Add funds"
            onClick={() => openAction("deposit")}
          />

          <QuickAction
            icon={<ArrowUpRight />}
            title="Withdraw"
            desc="Move funds"
            onClick={() => openAction("withdraw")}
          />

          <QuickAction
            icon={<ArrowLeftRightIcon />}
            title="Transfer"
            desc="Send money"
            onClick={() => openAction("transfer")}
          />
        </div>
      </section>

      {/* TRANSACTION FORM */}

      {action && (
        <section
          className="content-card"
          style={{
            padding: "24px",
            marginTop: "20px"
          }}
        >
          <h2>
            {action === "deposit"
              ? "Deposit Money"
              : action === "withdraw"
              ? "Withdraw Money"
              : "Transfer Money"}
          </h2>

          <p>
            {action === "deposit"
              ? "Add funds to your SmartBank account"
              : action === "withdraw"
              ? "Withdraw funds from your account"
              : "Transfer money to another SmartBank account"}
          </p>

          <form onSubmit={handleTransaction}>

            {action === "transfer" && (
              <div>
                <label htmlFor="receiver-account">
                  Receiver Account Number
                </label>

                <input
                  id="receiver-account"
                  type="text"
                  placeholder="Enter receiver account number"
                  value={toAccountNumber}
                  onChange={(e) =>
                    setToAccountNumber(e.target.value)
                  }
                  required
                  style={{
                    padding: "12px",
                    width: "100%",
                    boxSizing: "border-box",
                    marginTop: "8px",
                    marginBottom: "15px",
                    borderRadius: "8px",
                    border: "1px solid #ddd"
                  }}
                />
              </div>
            )}

            <label htmlFor="transaction-amount">
              Amount (₹)
            </label>

            <input
              id="transaction-amount"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              style={{
                padding: "12px",
                width: "100%",
                boxSizing: "border-box",
                marginTop: "8px",
                borderRadius: "8px",
                border: "1px solid #ddd"
              }}
            />

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "16px"
              }}
            >
              <button
                type="submit"
                className="quick-action"
                disabled={loading || !token}
              >
                {loading
                  ? "Processing..."
                  : action === "deposit"
                  ? "Confirm Deposit"
                  : action === "withdraw"
                  ? "Confirm Withdrawal"
                  : "Confirm Transfer"}
              </button>

              <button
                type="button"
                className="quick-action"
                onClick={closeAction}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      <p className="demo-disclaimer">
        Demo banking application. Transactions update SmartBank
        database records. No real money is transferred.
      </p>

    </div>
  );
}

function StatCard({ icon, label, amount, note, tone }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}>{icon}</div>
      <div className="stat-copy">
        <span>{label}</span>
        <strong>{amount}</strong>
        <small>{note}</small>
      </div>
    </div>
  );
}

function QuickAction({ icon, title, desc, onClick }) {
  return (
    <button
      type="button"
      className="quick-action"
      onClick={onClick}
    >
      <span>{icon}</span>
      <div>
        <strong>{title}</strong>
        <small>{desc}</small>
      </div>
      <ArrowRight size={16} />
    </button>
  );
}

function ArrowLeftRightIcon() {
  return <ArrowRight size={20} />;
}

export function TransactionList({ items }) {
  return (
    <div className="transaction-list">
      {items.map((item, index) => (
        <div
          className="transaction-row"
          key={item.id ?? `${item.name}-${index}`}
        >
          <div className={`transaction-icon ${item.type}`}>
            {item.type === "credit"
              ? <ArrowDownLeft size={19} />
              : <ArrowUpRight size={19} />}
          </div>

          <div className="transaction-info">
            <strong>{item.name}</strong>
            <span>{item.date} · {item.tag}</span>
          </div>

          <strong
            className={
              item.type === "credit"
                ? "amount-credit"
                : "amount-debit"
            }
          >
            {item.amount}
          </strong>
        </div>
      ))}
    </div>
  );
}