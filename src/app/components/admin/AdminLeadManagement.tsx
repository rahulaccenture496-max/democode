import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";
import {
  LogOut, Mail, Phone, Calendar, Search,
  Filter, X, ChevronDown, Download, Eye,
  ArrowUpDown, MessageSquarePlus, Clock
} from "lucide-react";
import {
  subscribeToLeads,
  updateLeadStatus,
  addFollowUpToLead,
  useLocalStorageFallback,
  type Lead,
  type FollowUp
} from "@/lib/firebaseService";

const YELLOW = "#ffe95a";
const DARK = "#080808";

export function AdminLeadManagement() {
  const navigate = useNavigate();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'date' | 'name'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [followUpNote, setFollowUpNote] = useState("");
  const [isAddingFollowUp, setIsAddingFollowUp] = useState(false);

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
      console.log("Lead Management: Using localStorage fallback");
      const storedLeads = localStorage.getItem("leads");
      if (storedLeads) {
        const parsedLeads = JSON.parse(storedLeads);
        setLeads(parsedLeads);
        setFilteredLeads(parsedLeads);
      } else {
        // Demo data
        const demoLeads: Lead[] = [
          {
            id: "1",
            name: "Rajesh Kumar",
            email: "rajesh@example.com",
            phone: "+91 98765 43210",
            company: "Tech Startup Inc",
            service: "Landing Page Design",
            message: "Need a landing page for our SaaS product launch",
            date: new Date(2026, 5, 7).toISOString(),
            status: "new",
            source: "Website Form"
          },
          {
            id: "2",
            name: "Priya Sharma",
            email: "priya@example.com",
            phone: "+91 87654 32109",
            company: "E-commerce Store",
            service: "Full Website",
            message: "Looking for a complete e-commerce website",
            date: new Date(2026, 5, 6).toISOString(),
            status: "contacted",
            source: "WhatsApp"
          },
          {
            id: "3",
            name: "Amit Patel",
            email: "amit@example.com",
            phone: "+91 76543 21098",
            service: "Landing Page Design",
            message: "Want to redesign our current landing page",
            date: new Date(2026, 5, 5).toISOString(),
            status: "converted",
            source: "Website Form"
          },
        ];
        setLeads(demoLeads);
        setFilteredLeads(demoLeads);
        localStorage.setItem("leads", JSON.stringify(demoLeads));
      }

      // Poll localStorage for updates
      const interval = setInterval(() => {
        const storedLeads = localStorage.getItem("leads");
        if (storedLeads) {
          const parsedLeads = JSON.parse(storedLeads);
          setLeads(parsedLeads);
        }
      }, 2000);

      return () => clearInterval(interval);
    } else {
      // Use Firebase with real-time updates
      const unsubscribe = subscribeToLeads((firebaseLeads) => {
        setLeads(firebaseLeads);
        setFilteredLeads(firebaseLeads);
      });

      return () => unsubscribe();
    }
  }, [navigate]);

  useEffect(() => {
    // Apply filters and search
    let result = [...leads];

    // Search
    if (searchQuery) {
      result = result.filter(lead =>
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.company?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== "all") {
      result = result.filter(lead => lead.status === statusFilter);
    }

    // Service filter
    if (serviceFilter !== "all") {
      result = result.filter(lead => lead.service === serviceFilter);
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'date') {
        const comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
        return sortOrder === 'asc' ? comparison : -comparison;
      } else {
        const comparison = a.name.localeCompare(b.name);
        return sortOrder === 'asc' ? comparison : -comparison;
      }
    });

    setFilteredLeads(result);
  }, [leads, searchQuery, statusFilter, serviceFilter, sortBy, sortOrder]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  const handleStatusChange = async (leadId: string, newStatus: Lead['status']) => {
    const useLocalStorage = useLocalStorageFallback();

    if (useLocalStorage) {
      // localStorage fallback
      const updatedLeads = leads.map(lead =>
        lead.id === leadId ? { ...lead, status: newStatus } : lead
      );
      setLeads(updatedLeads);
      localStorage.setItem("leads", JSON.stringify(updatedLeads));
      if (selectedLead?.id === leadId) {
        setSelectedLead({ ...selectedLead, status: newStatus });
      }
    } else {
      // Firebase
      await updateLeadStatus(leadId, newStatus);
      // Real-time listener will update the UI automatically
      if (selectedLead?.id === leadId) {
        setSelectedLead({ ...selectedLead, status: newStatus });
      }
    }
  };

  const handleAddFollowUp = async () => {
    if (!selectedLead || !followUpNote.trim()) return;

    const newFollowUp: FollowUp = {
      id: Date.now().toString(),
      note: followUpNote.trim(),
      date: new Date().toISOString(),
      author: "Admin"
    };

    const useLocalStorage = useLocalStorageFallback();

    if (useLocalStorage) {
      // localStorage fallback
      const updatedLeads = leads.map(lead => {
        if (lead.id === selectedLead.id) {
          const existingFollowUps = lead.followUps || [];
          return { ...lead, followUps: [...existingFollowUps, newFollowUp] };
        }
        return lead;
      });

      setLeads(updatedLeads);
      localStorage.setItem("leads", JSON.stringify(updatedLeads));

      // Update selected lead
      const updatedLead = updatedLeads.find(l => l.id === selectedLead.id);
      if (updatedLead) {
        setSelectedLead(updatedLead);
      }
    } else {
      // Firebase
      await addFollowUpToLead(selectedLead.id, newFollowUp);
      // Real-time listener will update the UI automatically
      const existingFollowUps = selectedLead.followUps || [];
      setSelectedLead({
        ...selectedLead,
        followUps: [...existingFollowUps, newFollowUp]
      });
    }

    // Reset form
    setFollowUpNote("");
    setIsAddingFollowUp(false);
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Company', 'Service', 'Status', 'Date', 'Source'];
    const rows = filteredLeads.map(lead => [
      lead.name,
      lead.email,
      lead.phone || '',
      lead.company || '',
      lead.service,
      lead.status,
      new Date(lead.date).toLocaleDateString(),
      lead.source
    ]);

    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leads-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const services = [...new Set(leads.map(l => l.service))];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="font-display text-[1.6rem] font-black leading-none" style={{ letterSpacing: 0 }}>
              We<span style={{ color: YELLOW, marginLeft: '4px' }}>Think</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm font-bold">
              <Link to="/admin/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link>
              <Link to="/admin/leads" className="text-foreground">Leads</Link>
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
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display font-black text-[2.5rem] uppercase tracking-tight mb-2">Lead Management</h1>
          <p className="text-muted-foreground">Manage and track all your client inquiries</p>
        </div>

        {/* Toolbar */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-3 flex-1 w-full sm:w-auto">
            {/* Search */}
            <div className="relative flex-1 min-w-[280px]">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name, email, or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-2.5 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:border-[#ffe95a] transition-colors text-sm"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-card hover:bg-muted transition-colors font-bold text-sm">
              <Filter size={16} />
              Filters
              {(statusFilter !== 'all' || serviceFilter !== 'all') && (
                <span className="w-2 h-2 rounded-full bg-[#ffe95a]" />
              )}
            </button>

            {/* Sort */}
            <button
              onClick={() => {
                if (sortBy === 'date') {
                  setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                } else {
                  setSortBy('date');
                  setSortOrder('desc');
                }
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-card hover:bg-muted transition-colors font-bold text-sm">
              <ArrowUpDown size={16} />
              Sort: {sortBy === 'date' ? 'Date' : 'Name'}
            </button>
          </div>

          {/* Export */}
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-bold text-sm transition-all hover:scale-105"
            style={{ backgroundColor: YELLOW, color: DARK }}>
            <Download size={16} />
            Export CSV
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="mb-6 p-5 rounded-lg border border-border bg-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm uppercase tracking-wider">Filter Leads</h3>
              <button
                onClick={() => {
                  setStatusFilter('all');
                  setServiceFilter('all');
                }}
                className="text-xs font-bold text-muted-foreground hover:text-foreground transition-colors">
                Clear All
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Status Filter */}
              <div>
                <label className="block text-xs font-bold mb-2 uppercase tracking-wider text-muted-foreground">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-[#ffe95a] transition-colors text-sm">
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="converted">Converted</option>
                  <option value="lost">Lost</option>
                </select>
              </div>

              {/* Service Filter */}
              <div>
                <label className="block text-xs font-bold mb-2 uppercase tracking-wider text-muted-foreground">Service</label>
                <select
                  value={serviceFilter}
                  onChange={(e) => setServiceFilter(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-[#ffe95a] transition-colors text-sm">
                  <option value="all">All Services</option>
                  {services.map(service => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Stats Summary */}
        <div className="mb-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total', count: filteredLeads.length, color: '#a3e635' },
            { label: 'New', count: filteredLeads.filter(l => l.status === 'new').length, color: '#60a5fa' },
            { label: 'Contacted', count: filteredLeads.filter(l => l.status === 'contacted').length, color: '#fb923c' },
            { label: 'Converted', count: filteredLeads.filter(l => l.status === 'converted').length, color: YELLOW },
          ].map(({ label, count, color }) => (
            <div key={label} className="px-4 py-3 rounded-lg border border-border bg-card">
              <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">{label}</p>
              <p className="font-display font-black text-2xl" style={{ color }}>{count}</p>
            </div>
          ))}
        </div>

        {/* Leads Table */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-3 text-left">Name</th>
                  <th className="px-6 py-3 text-left">Contact</th>
                  <th className="px-6 py-3 text-left">Service</th>
                  <th className="px-6 py-3 text-left">Date</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredLeads.length > 0 ? (
                  filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-bold">{lead.name}</p>
                          {lead.company && (
                            <p className="text-xs text-muted-foreground">{lead.company}</p>
                          )}
                        </div>
                      </td>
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
                        <select
                          value={lead.status}
                          onChange={(e) => handleStatusChange(lead.id, e.target.value as Lead['status'])}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border-0 cursor-pointer ${
                            lead.status === 'new' ? 'bg-blue-500/10 text-blue-500' :
                            lead.status === 'contacted' ? 'bg-yellow-500/10 text-yellow-500' :
                            lead.status === 'converted' ? 'bg-green-500/10 text-green-500' :
                            'bg-gray-500/10 text-gray-500'
                          }`}>
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="converted">Converted</option>
                          <option value="lost">Lost</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => setSelectedLead(lead)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-muted hover:bg-muted/70 transition-colors">
                          <Eye size={12} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                      No leads found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Lead Detail Modal */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5" onClick={() => {
          setSelectedLead(null);
          setFollowUpNote("");
          setIsAddingFollowUp(false);
        }}>
          <div className="bg-card rounded-xl border border-border max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
              <h2 className="font-display font-black text-xl uppercase tracking-tight">Lead Details</h2>
              <button
                onClick={() => {
                  setSelectedLead(null);
                  setFollowUpNote("");
                  setIsAddingFollowUp(false);
                }}
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-muted transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Basic Info */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Contact Information</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Name</p>
                    <p className="font-bold">{selectedLead.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Email</p>
                    <p className="font-bold">{selectedLead.email}</p>
                  </div>
                  {selectedLead.phone && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Phone</p>
                      <p className="font-bold">{selectedLead.phone}</p>
                    </div>
                  )}
                  {selectedLead.company && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Company</p>
                      <p className="font-bold">{selectedLead.company}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Service Details */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Service Details</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Service Requested</p>
                    <p className="font-bold">{selectedLead.service}</p>
                  </div>
                  {selectedLead.message && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Message</p>
                      <p className="text-sm leading-relaxed">{selectedLead.message}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Meta Info */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Meta Information</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Date Submitted</p>
                    <p className="font-bold">{new Date(selectedLead.date).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Source</p>
                    <p className="font-bold">{selectedLead.source}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Current Status</p>
                    <span className={`inline-flex px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      selectedLead.status === 'new' ? 'bg-blue-500/10 text-blue-500' :
                      selectedLead.status === 'contacted' ? 'bg-yellow-500/10 text-yellow-500' :
                      selectedLead.status === 'converted' ? 'bg-green-500/10 text-green-500' :
                      'bg-gray-500/10 text-gray-500'
                    }`}>
                      {selectedLead.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Follow-up Timeline */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Follow-up History</h3>
                  <button
                    onClick={() => setIsAddingFollowUp(!isAddingFollowUp)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                    style={{ backgroundColor: YELLOW, color: DARK }}>
                    <MessageSquarePlus size={14} />
                    Add Note
                  </button>
                </div>

                {/* Add Follow-up Form */}
                {isAddingFollowUp && (
                  <div className="mb-4 p-4 rounded-lg border border-border bg-muted/30">
                    <textarea
                      value={followUpNote}
                      onChange={(e) => setFollowUpNote(e.target.value)}
                      placeholder="Add a follow-up note..."
                      rows={3}
                      className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-[#ffe95a] transition-colors resize-none text-sm mb-3"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={handleAddFollowUp}
                        disabled={!followUpNote.trim()}
                        className="flex-1 px-4 py-2 rounded-lg font-bold text-sm transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{ backgroundColor: YELLOW, color: DARK }}>
                        Save Note
                      </button>
                      <button
                        onClick={() => {
                          setIsAddingFollowUp(false);
                          setFollowUpNote("");
                        }}
                        className="px-4 py-2 rounded-lg font-bold text-sm border border-border bg-background hover:bg-muted transition-colors">
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* Follow-up Timeline */}
                <div className="space-y-3">
                  {selectedLead.followUps && selectedLead.followUps.length > 0 ? (
                    <div className="space-y-3">
                      {[...selectedLead.followUps].reverse().map((followUp, index) => (
                        <div key={followUp.id} className="relative pl-6 pb-3 border-l-2 border-border last:border-transparent last:pb-0">
                          <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full" style={{ backgroundColor: YELLOW }} />
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <p className="text-xs font-bold">{followUp.author}</p>
                            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                              <Clock size={10} />
                              {new Date(followUp.date).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-sm text-foreground/80 leading-relaxed">{followUp.note}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-sm text-muted-foreground">
                      No follow-up notes yet. Add one to track your progress.
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-border flex gap-3">
                <a
                  href={`mailto:${selectedLead.email}`}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-bold text-sm transition-all hover:scale-105"
                  style={{ backgroundColor: YELLOW, color: DARK }}>
                  <Mail size={16} />
                  Send Email
                </a>
                {selectedLead.phone && (
                  <a
                    href={`tel:${selectedLead.phone}`}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-bold text-sm border border-border bg-muted hover:bg-muted/70 transition-colors">
                    <Phone size={16} />
                    Call
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
