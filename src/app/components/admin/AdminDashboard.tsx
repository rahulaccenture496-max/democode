import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";
import {
  Users, TrendingUp, Clock, DollarSign,
  LogOut, Mail, Phone, Calendar,
  ArrowRight, Filter, Search
} from "lucide-react";
import { subscribeToLeads, useLocalStorageFallback } from "@/lib/firebaseService";

const YELLOW = "#ffe95a";
const NAVY = "#18143b";
const DARK = "#080808";

export function AdminDashboard() {
  const navigate = useNavigate();
  const [recentLeads, setRecentLeads] = useState<any[]>([]);

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin/login");
      return;
    }

    const useLocalStorage = useLocalStorageFallback();

    if (useLocalStorage) {
      // Fallback to localStorage
      console.log("Dashboard: Using localStorage fallback");
      const storedLeads = localStorage.getItem("leads");
      if (storedLeads) {
        const leads = JSON.parse(storedLeads);
        setRecentLeads(leads.slice(0, 5));
      }

      // Poll localStorage for updates every 2 seconds
      const interval = setInterval(() => {
        const storedLeads = localStorage.getItem("leads");
        if (storedLeads) {
          const leads = JSON.parse(storedLeads);
          setRecentLeads(leads.slice(0, 5));
        }
      }, 2000);

      return () => clearInterval(interval);
    } else {
      // Use Firebase with real-time updates
      const unsubscribe = subscribeToLeads((leads) => {
        setRecentLeads(leads.slice(0, 5));
      });

      return () => unsubscribe();
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  const stats = [
    { label: "Total Leads", value: "127", icon: Users, color: "#a3e635", trend: "+12%" },
    { label: "Conversion Rate", value: "23%", icon: TrendingUp, color: "#60a5fa", trend: "+5%" },
    { label: "Avg Response Time", value: "2.4h", icon: Clock, color: "#fb923c", trend: "-0.3h" },
    { label: "Revenue (MTD)", value: "₹2.4L", icon: DollarSign, color: YELLOW, trend: "+18%" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="font-display text-[1.6rem] font-black leading-none" style={{ letterSpacing: 0 }}>
              We<span style={{ color: YELLOW, marginLeft: '4px' }}>Think</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm font-bold">
              <Link to="/admin/dashboard" className="text-foreground">Dashboard</Link>
              <Link to="/admin/leads" className="text-muted-foreground hover:text-foreground transition-colors">Leads</Link>
            </nav>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-muted-foreground hover:text-foreground hover:bg-muted transition-all">
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-5 py-10">
        {/* Welcome */}
        <div className="mb-10">
          <h1 className="font-display font-black text-[2.5rem] uppercase tracking-tight mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map(({ label, value, icon: Icon, color, trend }) => (
            <div key={label} className="p-6 rounded-xl border border-border bg-card hover:border-[#ffe95a]/40 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-lg flex items-center justify-center" style={{ backgroundColor: color + '20' }}>
                  <Icon size={20} style={{ color }} />
                </div>
                <span className="text-xs font-bold px-2 py-1 rounded-full bg-green-500/10 text-green-500">
                  {trend}
                </span>
              </div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1">{label}</p>
              <p className="font-display font-black text-[2rem] leading-none">{value}</p>
            </div>
          ))}
        </div>

        {/* Recent Leads */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="px-6 py-5 border-b border-border flex items-center justify-between">
            <div>
              <h2 className="font-display font-black text-lg uppercase tracking-tight">Recent Leads</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Latest inquiries from potential clients</p>
            </div>
            <Link
              to="/admin/leads"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all hover:scale-105"
              style={{ backgroundColor: YELLOW, color: DARK }}>
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-3 text-left">Name</th>
                  <th className="px-6 py-3 text-left">Contact</th>
                  <th className="px-6 py-3 text-left">Service</th>
                  <th className="px-6 py-3 text-left">Date</th>
                  <th className="px-6 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recentLeads.length > 0 ? (
                  recentLeads.map((lead, i) => (
                    <tr key={i} className="hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-4 font-bold">{lead.name}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        <div className="flex flex-col gap-1">
                          <span className="flex items-center gap-1.5">
                            <Mail size={12} /> {lead.email}
                          </span>
                          {lead.phone && (
                            <span className="flex items-center gap-1.5">
                              <Phone size={12} /> {lead.phone}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm">{lead.service}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={12} />
                          {new Date(lead.date).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          lead.status === 'new' ? 'bg-blue-500/10 text-blue-500' :
                          lead.status === 'contacted' ? 'bg-yellow-500/10 text-yellow-500' :
                          lead.status === 'converted' ? 'bg-green-500/10 text-green-500' :
                          'bg-gray-500/10 text-gray-500'
                        }`}>
                          {lead.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                      No leads yet. When users submit inquiries, they'll appear here.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
