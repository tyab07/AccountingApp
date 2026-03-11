import { Plus, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/Button";

export function AddPersonModal({ onClose, onAdd }) {
    const [formData, setFormData] = useState({ name: '', number: '', amount: '' });
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.number || !formData.amount) return;

        setIsLoading(true);
        await onAdd(formData);
        setIsLoading(false);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in">
            <div className="glass-panel w-full max-w-md p-6 animate-slide-up relative">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 text-textMuted hover:text-white transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                <h2 className="text-2xl font-bold mb-6 text-white">Add New Record</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-textMuted mb-1">Name</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="e.g. John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-textMuted mb-1">Phone Number</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="+1 234 567 890"
                            value={formData.number}
                            onChange={(e) => setFormData(p => ({ ...p, number: e.target.value }))}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-textMuted mb-1">Initial Amount</label>
                        <input
                            type="number"
                            className="input-field"
                            placeholder="0.00"
                            value={formData.amount}
                            onChange={(e) => setFormData(p => ({ ...p, amount: e.target.value }))}
                            required
                        />
                    </div>

                    <div className="pt-4 flex gap-3">
                        <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
                            Cancel
                        </Button>
                        <Button type="submit" isLoading={isLoading} className="flex-1">
                            <Plus className="w-4 h-4" /> Add Record
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
