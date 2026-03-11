import { useEffect, useState } from "react";
import { Plus, Search, DollarSign, Users, Activity } from "lucide-react";
import * as api from "../api";
import { AddPersonModal } from "./AddPersonModal";
import { PersonTable } from "./PersonTable";
import { Button } from "./ui/Button";

function Dashboard() {
  const [persons, setPersons] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const data = await api.getPersons();
      setPersons(data);
    } catch (err) {
      console.error("Failed to fetch persons:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddPerson = async (formData) => {
    try {
      await api.createPerson(formData);
      await fetchData();
      setIsAddModalOpen(false);
    } catch (error) {
      console.error("Failed to add person:", error);
    }
  };

  const handleUpdateAmount = async (id, newAmount) => {
    try {
      await api.updatePerson(id, { amount: newAmount });
      await fetchData();
    } catch (error) {
      console.error("Failed to update amount:", error);
    }
  };

  const handleDeletePerson = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      await api.deletePerson(id);
      await fetchData();
    } catch (error) {
      console.error("Failed to delete person:", error);
    }
  };

  const totalAmount = persons.reduce((sum, p) => sum + (p.amount || 0), 0);
  const filteredPersons = persons.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.number.includes(searchQuery)
  );

  return (
    <div className="min-h-screen p-6 md:p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Header section with Stats */}
      <header className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Accounting Dashboard</h1>
            <p className="text-textMuted mt-1">Manage your clients and their balances efficiently.</p>
          </div>
          <Button onClick={() => setIsAddModalOpen(true)} className="w-full md:w-auto">
            <Plus className="w-5 h-5" /> New Record
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 flex items-center gap-4 hover:border-primary/50 transition-colors">
            <div className="p-4 bg-primary/20 text-primary rounded-xl">
              <DollarSign className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-textMuted mb-1">Total Balance</p>
              <h3 className="text-2xl font-bold text-white">${totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h3>
            </div>
          </div>
          <div className="glass-panel p-6 flex items-center gap-4 hover:border-blue-500/50 transition-colors">
            <div className="p-4 bg-blue-500/20 text-blue-400 rounded-xl">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-textMuted mb-1">Total Clients</p>
              <h3 className="text-2xl font-bold text-white">{persons.length}</h3>
            </div>
          </div>
          <div className="glass-panel p-6 flex items-center gap-4 hover:border-purple-500/50 transition-colors">
            <div className="p-4 bg-purple-500/20 text-purple-400 rounded-xl">
              <Activity className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-textMuted mb-1">Active Entries</p>
              <h3 className="text-2xl font-bold text-white">{persons.length > 0 ? 'Active' : 'Empty'}</h3>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="glass-panel overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h2 className="text-xl font-semibold text-white">Client Records</h2>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
            <input
              type="text"
              placeholder="Search by name or number..."
              className="input-field pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Data Table */}
        <div className="p-0 overflow-x-auto">
          {isLoading ? (
            <div className="flex justify-center items-center h-64 text-textMuted">
              <Activity className="w-8 h-8 animate-pulse-subtle" />
            </div>
          ) : (
            <PersonTable
              persons={filteredPersons}
              onUpdateAmount={handleUpdateAmount}
              onDelete={handleDeletePerson}
            />
          )}
        </div>
      </main>

      {isAddModalOpen && (
        <AddPersonModal
          onClose={() => setIsAddModalOpen(false)}
          onAdd={handleAddPerson}
        />
      )}
    </div>
  );
}

export default Dashboard;