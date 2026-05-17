"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PackageSearch, Clock, CheckCircle2, Truck, CheckCheck, Trash2, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import api from "@/lib/api";

type OrderStatus = "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED";

interface Order {
  id: number;
  pickupAddress: string;
  deliveryAddress: string;
  packageType: string;
  weight: number;
  status: OrderStatus;
  estimatedDeliveryDate: string;
  packageImage?: string | null;
  createdAt: string;
}

const statusColors = {
  PENDING: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  CONFIRMED: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  SHIPPED: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  DELIVERED: "bg-green-500/10 text-green-400 border-green-500/20",
};

const statusIcons = {
  PENDING: <Clock className="w-4 h-4" />,
  CONFIRMED: <CheckCircle2 className="w-4 h-4" />,
  SHIPPED: <Truck className="w-4 h-4" />,
  DELIVERED: <CheckCheck className="w-4 h-4" />,
};

export default function DashboardPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<string | null>(null);
  const [filter, setFilter] = useState<OrderStatus | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const getImageUrl = (path: string | null | undefined) => {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    return apiUrl.replace('/api', '') + path;
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    const currentRole = localStorage.getItem("role");
    setRole(currentRole);
    fetchOrders(currentRole, "", 1);
  }, []);

  const fetchOrders = async (currentRole: string | null, search: string = "", page: number = 1) => {
    try {
      setLoading(true);
      let endpoint = currentRole === "Admin" 
        ? `/orders?page=${page}&limit=9` 
        : "/orders/my-orders";

      if (currentRole === "Admin" && search) {
         endpoint += `&search=${search}`;
      }

      const res = await api.get(endpoint);
      if (currentRole === "Admin") {
        setOrders(res.data.orders || []);
        setTotalPages(res.data.pagination?.totalPages || 1);
        setCurrentPage(res.data.pagination?.page || 1);
      } else {
        setOrders(res.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch orders", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchOrders(role, searchQuery, 1);
  };

  const handleUpdateStatus = async (id: number, newStatus: OrderStatus) => {
    try {
      await api.patch(`/orders/${id}/status`, { status: newStatus });
      fetchOrders(role, searchQuery, currentPage);
    } catch (error) {
      alert("Failed to update status");
    }
  };

  const handleCancel = async (id: number) => {
    if (!confirm("Are you sure you want to cancel this order?")) return;
    try {
      await api.delete(`/orders/${id}/cancel`);
      fetchOrders(role, searchQuery, currentPage);
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to cancel order");
    }
  };

  const filteredOrders = orders.filter((o) => filter === "ALL" || o.status === filter);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold gradient-text tracking-tight pb-1">Orders Dashboard</h1>
            <p className="text-muted-foreground mt-1">Manage and track your logistics</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full lg:w-auto">
            {role === "Admin" && (
              <form onSubmit={handleSearch} className="relative flex items-center w-full sm:w-auto">
                <Search className="w-4 h-4 text-muted-foreground absolute left-3" />
                <input
                  type="text"
                  placeholder="Search order ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-white/70 backdrop-blur-md border border-slate-200/60 text-slate-900 text-sm rounded-xl pl-9 pr-3 py-2.5 w-full sm:w-64 focus:outline-none focus:border-primary/50 transition-all shadow-sm focus:bg-white"
                />
              </form>
            )}
            <div className="flex bg-white/60 backdrop-blur-md border border-slate-200/60 rounded-xl p-1.5 w-full sm:w-auto overflow-x-auto shadow-sm">
              {(["ALL", "PENDING", "CONFIRMED", "SHIPPED", "DELIVERED"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                    filter === s ? "bg-white text-primary shadow-sm ring-1 ring-slate-200/50" : "text-slate-500 hover:text-slate-900 hover:bg-white/40"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <span className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></span>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="glass-card p-12 flex flex-col items-center justify-center text-center border-dashed">
            <PackageSearch className="w-12 h-12 text-muted-foreground mb-4" />
            <h3 className="text-2xl font-bold text-slate-800 mb-2">No orders found</h3>
            <p className="text-muted-foreground text-sm">
              {filter === "ALL" ? "You haven't created any orders yet." : `No orders with status ${filter}.`}
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredOrders.map((order) => (
              <div key={order.id} className="glass-card p-6 flex flex-col hover:border-primary/30 transition-colors group">
                <div className="flex justify-between items-start mb-2">
                  <div className={`px-2.5 py-1 rounded-full border text-xs font-semibold flex items-center gap-1.5 ${statusColors[order.status]}`}>
                    {statusIcons[order.status]}
                    {order.status}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-1 rounded-md border border-primary/20">
                    {order.packageType}
                  </span>
                </div>
                
                <div className="mb-4">
                  <p className="text-[10px] text-muted-foreground/70 font-mono tracking-wider">ID: {order.id}</p>
                </div>
                
                <div className="space-y-3 mb-6 flex-1">
                  {order.packageImage && (
                    <div className="w-full h-36 mb-5 overflow-hidden rounded-xl border border-slate-200/50 shadow-inner">
                      <img 
                        src={getImageUrl(order.packageImage)} 
                        alt="Package" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">From</p>
                    <p className="text-sm text-slate-900 font-medium truncate" title={order.pickupAddress}>{order.pickupAddress}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">To</p>
                    <p className="text-sm text-slate-900 font-medium truncate" title={order.deliveryAddress}>{order.deliveryAddress}</p>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">ETA</p>
                      <p className="text-sm text-slate-900 font-medium">{new Date(order.estimatedDeliveryDate).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Weight</p>
                      <p className="text-sm text-slate-900 font-medium">{order.weight} kg</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex gap-2">
                  {role === "Admin" ? (
                    <select
                      value={order.status}
                      onChange={(e) => handleUpdateStatus(order.id, e.target.value as OrderStatus)}
                      className="flex-1 bg-white/70 border border-slate-200/60 text-xs py-2 px-3 rounded-xl text-slate-900 font-semibold focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="CONFIRMED">CONFIRMED</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="DELIVERED">DELIVERED</option>
                    </select>
                  ) : (
                    <button
                      onClick={() => handleCancel(order.id)}
                      disabled={order.status === "SHIPPED" || order.status === "DELIVERED"}
                      className="flex-1 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 border border-red-100 text-red-600 text-xs font-bold py-2.5 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
                    >
                      <Trash2 className="w-3 h-3" /> Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination UI for Admin */}
        {role === "Admin" && totalPages > 1 && !loading && filteredOrders.length > 0 && (
          <div className="flex justify-center items-center mt-8 gap-4">
            <button
              onClick={() => fetchOrders(role, searchQuery, currentPage - 1)}
              disabled={currentPage === 1}
              className="px-5 py-2.5 bg-white border border-slate-200/80 text-slate-800 shadow-sm text-sm rounded-xl hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold"
            >
              Previous
            </button>
            <span className="text-sm font-semibold text-slate-600 px-2">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => fetchOrders(role, searchQuery, currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-5 py-2.5 bg-white border border-slate-200/80 text-slate-800 shadow-sm text-sm rounded-xl hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
