import { useState } from "react";

// ─── Dummy Data ───────────────────────────────────────────────────────────────
const LATEST_AUCTIONS = [
  {
    id: 1,
    title: "Pentax K70",
    subtitle: "Appareil photo numérique ApxC",
    category: "Electronics",
    currentBid: 500,
    bids: 0,
    timeLeft: "2d left",
    seller: "John Doe",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=220&fit=crop",
  },
  {
    id: 2,
    title: "abc",
    subtitle: "hello...",
    category: "Vehicles",
    currentBid: 10000000000,
    bids: 0,
    timeLeft: "15d left",
    seller: "test1",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=220&fit=crop",
  },
  {
    id: 3,
    title: "rgdf",
    subtitle: "dgtrhbt",
    category: "Books",
    currentBid: 1237,
    bids: 6,
    timeLeft: "4d left",
    seller: "Chan Ponkeur",
    image:
      "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=400&h=220&fit=crop",
  },
  {
    id: 4,
    title: "Vintage Rolex",
    subtitle: "1960s Swiss movement",
    category: "Collectibles",
    currentBid: 85000,
    bids: 12,
    timeLeft: "1d left",
    seller: "Marco T.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=220&fit=crop",
  },
  {
    id: 5,
    title: "MacBook Pro M3",
    subtitle: "16-inch, Space Black, 32GB",
    category: "Electronics",
    currentBid: 120000,
    bids: 7,
    timeLeft: "5h left",
    seller: "TechResale",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=220&fit=crop",
  },
  {
    id: 6,
    title: "Oil Painting",
    subtitle: "Abstract landscape, 24x36in",
    category: "Art",
    currentBid: 3200,
    bids: 2,
    timeLeft: "2d left",
    seller: "ArtStudio",
    image:
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=220&fit=crop",
  },
];

const CATEGORY_COLORS = {
  Electronics: "bg-blue-500",
  Vehicles: "bg-green-500",
  Books: "bg-orange-500",
  Collectibles: "bg-purple-500",
  Art: "bg-pink-500",
};

function fmtBid(n) {
  return n.toLocaleString("en-IN");
}

// ─── New Auction Modal ────────────────────────────────────────────────────────
function NewAuctionModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    category: "Electronics",
    startingBid: "",
    days: "3",
  });
  const set = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = () => {
    if (!form.title || !form.startingBid) return;
    onSubmit({
      id: Date.now(),
      title: form.title,
      subtitle: form.subtitle,
      category: form.category,
      currentBid: Number(form.startingBid),
      bids: 0,
      timeLeft: `${form.days}d left`,
      seller: "You",
      image: `https://placehold.co/400x220/e0e7ff/4f46e5?text=${encodeURIComponent(form.title)}`,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl p-6">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-lg font-bold text-gray-900">
            Create New Auction
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none font-light"
          >
            &times;
          </button>
        </div>
        <div className="space-y-3">
          {[
            { label: "Title *", name: "title", placeholder: "Item name" },
            {
              label: "Description",
              name: "subtitle",
              placeholder: "Short description",
            },
            {
              label: "Starting Bid (Rs) *",
              name: "startingBid",
              placeholder: "0",
              type: "number",
            },
          ].map(({ label, name, placeholder, type = "text" }) => (
            <div key={name}>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {label}
              </label>
              <input
                type={type}
                name={name}
                value={form[name]}
                onChange={set}
                placeholder={placeholder}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Category
              </label>
              <select
                name="category"
                value={form.category}
                onChange={set}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                {Object.keys(CATEGORY_COLORS).map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Duration (days)
              </label>
              <select
                name="days"
                value={form.days}
                onChange={set}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                {["1", "2", "3", "5", "7", "14"].map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <button
          onClick={submit}
          className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
        >
          Create Auction
        </button>
      </div>
    </div>
  );
}

// ─── Auction Card — matches screenshot exactly ────────────────────────────────
function AuctionCard({ auction }) {
  const catBg = CATEGORY_COLORS[auction.category] || "bg-gray-500";
  const isUrgent = auction.timeLeft.includes("h");

  return (
    <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Image area */}
      <div className="relative">
        <img
          src={auction.image}
          alt={auction.title}
          className="w-full h-44 object-cover"
          onError={(e) => {
            e.target.src = `https://placehold.co/400x176/f3f4f6/9ca3af?text=${encodeURIComponent(auction.title)}`;
          }}
        />
        {/* Category — top left */}
        <span
          className={`absolute top-2 left-2 ${catBg} text-white text-[11px] font-semibold px-2 py-0.5 rounded-full`}
        >
          {auction.category}
        </span>
        {/* Time — top right */}
        <span
          className={`absolute top-2 right-2 text-[11px] font-semibold px-2 py-0.5 rounded-full ${isUrgent ? "bg-red-500 text-white" : "bg-teal-500 text-white"}`}
        >
          {auction.timeLeft}
        </span>
      </div>

      {/* Card body */}
      <div className="px-3 pt-2.5 pb-3">
        <h3 className="text-sm font-semibold text-gray-800 leading-snug">
          {auction.title}
        </h3>
        <p className="text-xs text-gray-400 mt-0.5 truncate">
          {auction.subtitle}
        </p>

        {/* Bid row */}
        <div className="mt-2.5">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
            Current Bid
          </p>
          <div className="flex items-center justify-between mt-0.5">
            <span className="text-[15px] font-bold text-gray-900">
              Rs {fmtBid(auction.currentBid)}
            </span>
            <span className="flex items-center gap-0.5 text-[11px] text-gray-400">
              {/* up arrow */}
              <svg
                className="w-3 h-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
              {auction.bids} bids
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs text-gray-400">by {auction.seller}</span>
          <button className="text-xs text-indigo-500 hover:text-indigo-700 font-medium transition-colors">
            View →
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
export default function AuctionDashboard() {
  const [auctions, setAuctions] = useState(LATEST_AUCTIONS);
  const [myAuctions, setMyAuctions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showAllLatest, setShowAllLatest] = useState(false);
  const [showAllMine, setShowAllMine] = useState(false);

  const handleCreate = (data) => {
    setAuctions((p) => [data, ...p]);
    setMyAuctions((p) => [data, ...p]);
  };

  const latestVisible = showAllLatest ? auctions : auctions.slice(0, 3);
  const mineVisible = showAllMine ? myAuctions : myAuctions.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {showModal && (
        <NewAuctionModal
          onClose={() => setShowModal(false)}
          onSubmit={handleCreate}
        />
      )}

      {/* Page wrapper */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* ── Header ── */}
        <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-400 mt-0.5">
              Overview of marketplace activity
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all self-start xs:self-auto whitespace-nowrap"
          >
            + New Auction
          </button>
        </div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          {/* Total */}
          <div className="bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
              🏷️
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                Total Auctions
              </p>
              <p className="text-3xl font-bold text-gray-900 leading-none mt-0.5">
                {auctions.length}
              </p>
            </div>
          </div>
          {/* Active */}
          <div className="bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
              <svg
                className="w-5 h-5 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                Active Now
              </p>
              <p className="text-3xl font-bold text-gray-900 leading-none mt-0.5">
                {auctions.length}
              </p>
            </div>
          </div>
          {/* Your listings */}
          <div className="bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                Your Listings
              </p>
              <p className="text-3xl font-bold text-gray-900 leading-none mt-0.5">
                {myAuctions.length}
              </p>
            </div>
          </div>
        </div>

        {/* ── Latest Auctions ── */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-gray-900">
              Latest Auctions
            </h2>
            <button
              onClick={() => setShowAllLatest((p) => !p)}
              className="text-sm text-indigo-500 hover:text-indigo-700 font-medium transition-colors"
            >
              {showAllLatest ? "Show less ←" : "View all →"}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {latestVisible.map((a) => (
              <AuctionCard key={a.id} auction={a} />
            ))}
          </div>
        </section>

        {/* ── Your Auctions ── */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-gray-900">Your Auctions</h2>
            {myAuctions.length > 3 && (
              <button
                onClick={() => setShowAllMine((p) => !p)}
                className="text-sm text-indigo-500 hover:text-indigo-700 font-medium transition-colors"
              >
                {showAllMine ? "Show less ←" : "View all →"}
              </button>
            )}
          </div>

          {myAuctions.length === 0 ? (
            <div className="bg-white border border-gray-100 rounded-xl shadow-sm py-16 flex flex-col items-center gap-4">
              <p className="text-sm text-gray-400">
                You haven't listed anything yet.
              </p>
              <button
                onClick={() => setShowModal(true)}
                className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all"
              >
                Create your first auction
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {mineVisible.map((a) => (
                <AuctionCard key={a.id} auction={a} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
