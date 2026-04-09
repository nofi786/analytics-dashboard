import { useState } from "react";

const INITIAL_USERS = [
  { id: 1, name: "Sarah Johnson", email: "sarah@acmecorp.com", role: "Admin", status: "Active", joined: "Jan 12, 2024", avatar: "SJ", revenue: "$48,200", ac: "#6EE7B7" },
  { id: 2, name: "Marcus Chen", email: "m.chen@novasys.io", role: "Analyst", status: "Active", joined: "Feb 03, 2024", avatar: "MC", revenue: "$31,500", ac: "#60A5FA" },
  { id: 3, name: "Priya Patel", email: "priya@orbitlabs.com", role: "Manager", status: "Inactive", joined: "Mar 18, 2024", avatar: "PP", revenue: "$22,800", ac: "#A78BFA" },
  { id: 4, name: "James Wilson", email: "j.wilson@stellar.co", role: "Developer", status: "Active", joined: "Apr 07, 2024", avatar: "JW", revenue: "$67,100", ac: "#F472B6" },
  { id: 5, name: "Elena Rodriguez", email: "elena@fluxtech.net", role: "Analyst", status: "Pending", joined: "May 22, 2024", avatar: "ER", revenue: "$15,400", ac: "#FBBF24" },
  { id: 6, name: "David Kim", email: "d.kim@apexdigital.io", role: "Admin", status: "Active", joined: "Jun 14, 2024", avatar: "DK", revenue: "$89,300", ac: "#34D399" },
  { id: 7, name: "Aisha Okonkwo", email: "aisha@nexgen.co", role: "Manager", status: "Active", joined: "Jul 01, 2024", avatar: "AO", revenue: "$43,700", ac: "#F87171" },
  { id: 8, name: "Liam O'Brien", email: "liam@cloudpeak.io", role: "Developer", status: "Inactive", joined: "Aug 19, 2024", avatar: "LO", revenue: "$28,900", ac: "#818CF8" },
];

const STATUS_STYLE = {
  Active: { color: "#6EE7B7", bg: "rgba(110,231,183,0.1)", border: "rgba(110,231,183,0.2)" },
  Inactive: { color: "#8892a4", bg: "rgba(136,146,164,0.1)", border: "rgba(136,146,164,0.2)" },
  Pending: { color: "#FBBF24", bg: "rgba(251,191,36,0.1)", border: "rgba(251,191,36,0.2)" },
};

const ROLES = ["All", "Admin", "Analyst", "Manager", "Developer"];

export default function Users() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modal, setModal] = useState(null); // null | 'add' | {user}
  const [form, setForm] = useState({ name: "", email: "", role: "Analyst", status: "Active" });
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [toast, setToast] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = role === "All" || u.role === role;
    const matchStatus = statusFilter === "All" || u.status === statusFilter;
    return matchSearch && matchRole && matchStatus;
  });

  const openAdd = () => { setForm({ name: "", email: "", role: "Analyst", status: "Active" }); setModal("add"); };
  const openEdit = (u) => { setForm({ name: u.name, email: u.email, role: u.role, status: u.status }); setModal(u); };

  const handleSave = () => {
    if (!form.name.trim() || !form.email.trim()) return;
    if (modal === "add") {
      const newUser = { id: Date.now(), ...form, joined: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }), avatar: form.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2), revenue: "$0", ac: "#6EE7B7" };
      setUsers(prev => [newUser, ...prev]);
      showToast("User added successfully!");
    } else {
      setUsers(prev => prev.map(u => u.id === modal.id ? { ...u, ...form } : u));
      showToast("User updated!");
    }
    setModal(null);
  };

  const handleDelete = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    setDeleteConfirm(null);
    showToast("User deleted.", "error");
  };

  const toggleSelect = (id) => setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const selectAll = () => setSelectedIds(selectedIds.length === filtered.length ? [] : filtered.map(u => u.id));

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div style={{ position: "fixed", top: 80, right: 24, zIndex: 1000, background: toast.type === "error" ? "rgba(248,113,113,0.15)" : "rgba(110,231,183,0.15)", border: `1px solid ${toast.type === "error" ? "rgba(248,113,113,0.3)" : "rgba(110,231,183,0.3)"}`, borderRadius: 12, padding: "12px 20px", color: toast.type === "error" ? "#F87171" : "#6EE7B7", fontSize: 14, fontWeight: 600, boxShadow: "0 8px 30px rgba(0,0,0,0.4)", backdropFilter: "blur(10px)", animation: "fadeIn 0.3s ease" }}>
          {toast.type === "error" ? "🗑️" : "✅"} {toast.msg}
        </div>
      )}

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "#E8EDF5", marginBottom: 4 }}>User Management</h1>
          <p style={{ fontSize: 13, color: "#8892a4" }}>{users.length} total users · {users.filter(u => u.status === "Active").length} active</p>
        </div>
        <button onClick={openAdd} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 18px", background: "linear-gradient(135deg,#6EE7B7,#34D399)", border: "none", borderRadius: 11, color: "#0A0E17", fontSize: 14, fontWeight: 800, cursor: "pointer", transition: "all 0.2s", fontFamily: "inherit", boxShadow: "0 4px 15px rgba(110,231,183,0.25)" }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 8px 25px rgba(110,231,183,0.35)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 15px rgba(110,231,183,0.25)"; }}>
          <span style={{ fontSize: 18, lineHeight: 1 }}>+</span> Add User
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "8px 14px", flex: 1, minWidth: 200 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8892a4" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..." style={{ background: "none", border: "none", outline: "none", color: "#E8EDF5", fontSize: 13, fontFamily: "inherit", width: "100%" }} />
        </div>
        <select value={role} onChange={e => setRole(e.target.value)} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "9px 14px", color: "#E8EDF5", fontSize: 13, cursor: "pointer", fontFamily: "inherit", outline: "none" }}>
          {ROLES.map(r => <option key={r} value={r} style={{ background: "#0D1117" }}>{r === "All" ? "All Roles" : r}</option>)}
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "9px 14px", color: "#E8EDF5", fontSize: 13, cursor: "pointer", fontFamily: "inherit", outline: "none" }}>
          {["All","Active","Inactive","Pending"].map(s => <option key={s} value={s} style={{ background: "#0D1117" }}>{s === "All" ? "All Status" : s}</option>)}
        </select>
        {selectedIds.length > 0 && (
          <button onClick={() => { setUsers(prev => prev.filter(u => !selectedIds.includes(u.id))); setSelectedIds([]); showToast(`${selectedIds.length} users deleted.`, "error"); }}
            style={{ padding: "9px 14px", background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.2)", borderRadius: 10, color: "#F87171", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
            Delete ({selectedIds.length})
          </button>
        )}
      </div>

      {/* Table */}
      <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <th style={th}><input type="checkbox" checked={selectedIds.length === filtered.length && filtered.length > 0} onChange={selectAll} style={{ accentColor: "#6EE7B7" }} /></th>
                {["User","Role","Status","Joined","Revenue","Actions"].map(h => <th key={h} style={th}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7} style={{ padding: "48px", textAlign: "center", color: "#4B5563", fontSize: 14 }}>No users found matching your filters</td></tr>
              ) : filtered.map((u) => (
                <tr key={u.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", transition: "background 0.15s", cursor: "pointer" }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.02)"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <td style={{ padding: "13px 16px" }}><input type="checkbox" checked={selectedIds.includes(u.id)} onChange={() => toggleSelect(u.id)} style={{ accentColor: "#6EE7B7" }} /></td>
                  <td style={{ padding: "13px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: `${u.ac}15`, border: `1px solid ${u.ac}25`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: u.ac, flexShrink: 0 }}>{u.avatar}</div>
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 600, color: "#E8EDF5", margin: 0 }}>{u.name}</p>
                        <p style={{ fontSize: 11, color: "#8892a4", margin: 0 }}>{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "13px 16px" }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#A78BFA", background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.2)", padding: "3px 10px", borderRadius: 20 }}>{u.role}</span>
                  </td>
                  <td style={{ padding: "13px 16px" }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: STATUS_STYLE[u.status]?.color, background: STATUS_STYLE[u.status]?.bg, border: `1px solid ${STATUS_STYLE[u.status]?.border}`, padding: "3px 10px", borderRadius: 20 }}>{u.status}</span>
                  </td>
                  <td style={{ padding: "13px 16px", fontSize: 13, color: "#8892a4" }}>{u.joined}</td>
                  <td style={{ padding: "13px 16px", fontSize: 13, fontWeight: 700, color: "#6EE7B7" }}>{u.revenue}</td>
                  <td style={{ padding: "13px 16px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button onClick={() => openEdit(u)} style={{ padding: "5px 12px", background: "rgba(96,165,250,0.1)", border: "1px solid rgba(96,165,250,0.2)", borderRadius: 7, color: "#60A5FA", fontSize: 12, cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s" }}
                        onMouseEnter={e => e.currentTarget.style.background = "rgba(96,165,250,0.18)"}
                        onMouseLeave={e => e.currentTarget.style.background = "rgba(96,165,250,0.1)"}>Edit</button>
                      <button onClick={() => setDeleteConfirm(u.id)} style={{ padding: "5px 12px", background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.15)", borderRadius: 7, color: "#F87171", fontSize: 12, cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s" }}
                        onMouseEnter={e => e.currentTarget.style.background = "rgba(248,113,113,0.15)"}
                        onMouseLeave={e => e.currentTarget.style.background = "rgba(248,113,113,0.08)"}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: "14px 20px", borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, color: "#8892a4" }}>Showing {filtered.length} of {users.length} users</span>
          <div style={{ display: "flex", gap: 6 }}>
            {[1,2,3].map(p => (
              <button key={p} style={{ width: 30, height: 30, borderRadius: 7, border: p === 1 ? "1px solid rgba(110,231,183,0.3)" : "1px solid rgba(255,255,255,0.08)", background: p === 1 ? "rgba(110,231,183,0.1)" : "rgba(255,255,255,0.04)", color: p === 1 ? "#6EE7B7" : "#8892a4", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>{p}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, backdropFilter: "blur(8px)" }} onClick={e => e.target === e.currentTarget && setModal(null)}>
          <div style={{ background: "#0D1117", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 18, padding: "32px", width: "100%", maxWidth: 440, boxShadow: "0 30px 80px rgba(0,0,0,0.6)", animation: "fadeIn 0.25s ease" }}>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: "#E8EDF5", marginBottom: 6 }}>{modal === "add" ? "Add New User" : "Edit User"}</h2>
            <p style={{ fontSize: 13, color: "#8892a4", marginBottom: 24 }}>{modal === "add" ? "Fill in the details to create a new user" : "Update user information"}</p>
            {[{ label: "Full Name", key: "name", type: "text", placeholder: "John Doe" }, { label: "Email", key: "email", type: "email", placeholder: "john@example.com" }].map(f => (
              <div key={f.key} style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#C8D0DC", marginBottom: 8 }}>{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "11px 14px", color: "#E8EDF5", fontSize: 14, outline: "none", fontFamily: "inherit", transition: "border-color 0.2s" }}
                  onFocus={e => e.target.style.borderColor = "rgba(110,231,183,0.4)"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
              </div>
            ))}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 28 }}>
              {[{ label: "Role", key: "role", opts: ["Admin","Analyst","Manager","Developer"] }, { label: "Status", key: "status", opts: ["Active","Inactive","Pending"] }].map(s => (
                <div key={s.key}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#C8D0DC", marginBottom: 8 }}>{s.label}</label>
                  <select value={form[s.key]} onChange={e => setForm(p => ({ ...p, [s.key]: e.target.value }))}
                    style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "11px 14px", color: "#E8EDF5", fontSize: 14, cursor: "pointer", fontFamily: "inherit", outline: "none" }}>
                    {s.opts.map(o => <option key={o} value={o} style={{ background: "#0D1117" }}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setModal(null)} style={{ flex: 1, padding: "12px", borderRadius: 10, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#8892a4", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Cancel</button>
              <button onClick={handleSave} style={{ flex: 2, padding: "12px", borderRadius: 10, background: "linear-gradient(135deg,#6EE7B7,#34D399)", border: "none", color: "#0A0E17", fontSize: 14, fontWeight: 800, cursor: "pointer", fontFamily: "inherit" }}>{modal === "add" ? "Add User" : "Save Changes"}</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, backdropFilter: "blur(8px)" }}>
          <div style={{ background: "#0D1117", border: "1px solid rgba(248,113,113,0.2)", borderRadius: 18, padding: "32px", width: "100%", maxWidth: 380, boxShadow: "0 30px 80px rgba(0,0,0,0.6)", textAlign: "center", animation: "fadeIn 0.25s ease" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: "#E8EDF5", marginBottom: 8 }}>Delete User?</h2>
            <p style={{ fontSize: 14, color: "#8892a4", marginBottom: 28 }}>This action cannot be undone.</p>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setDeleteConfirm(null)} style={{ flex: 1, padding: "12px", borderRadius: 10, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#8892a4", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} style={{ flex: 1, padding: "12px", borderRadius: 10, background: "linear-gradient(135deg,#F87171,#EF4444)", border: "none", color: "white", fontSize: 14, fontWeight: 800, cursor: "pointer", fontFamily: "inherit" }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const th = { padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 700, letterSpacing: "0.07em", color: "#4B5563" };