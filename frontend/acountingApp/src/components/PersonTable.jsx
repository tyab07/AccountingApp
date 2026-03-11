import { Edit2, Save, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/Button";

function PersonRow({ person, onUpdateAmount, onDelete }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editAmount, setEditAmount] = useState(person.amount);
    const [addAmountStr, setAddAmountStr] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = async () => {
        setIsLoading(true);
        // Determine the final updated amount based on if they typed in set edit or add amount
        let finalAmount = Number(editAmount);
        if (addAmountStr) {
            finalAmount += Number(addAmountStr);
        }

        await onUpdateAmount(person._id, finalAmount);
        setAddAmountStr("");
        setIsEditing(false);
        setIsLoading(false);
    };

    const handleCancel = () => {
        setEditAmount(person.amount);
        setAddAmountStr("");
        setIsEditing(false);
    };

    return (
        <tr className="border-b border-white/5 hover:bg-white/5 transition-colors group">
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-primary font-bold shadow-inner">
                        {person.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="ml-4">
                        <div className="text-sm font-medium text-white group-hover:text-primary transition-colors">{person.name}</div>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-textMuted">{person.number}</div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                {isEditing ? (
                    <div className="flex items-center gap-2 max-w-xs animate-fade-in">
                        <div className="flex-1 space-y-2 relative">
                            {/* Labeling helps UX */}
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-textMuted w-12">Set:</span>
                                <input
                                    type="number"
                                    className="input-field py-1 text-sm bg-surface"
                                    value={editAmount}
                                    onChange={(e) => setEditAmount(e.target.value)}
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-primary w-12">Add (+):</span>
                                <input
                                    type="number"
                                    className="input-field py-1 text-sm bg-primary/10 border-primary/20 text-primary placeholder:text-primary/50"
                                    placeholder="0.00"
                                    value={addAmountStr}
                                    onChange={(e) => setAddAmountStr(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1 ml-2">
                            <Button size="sm" onClick={handleSave} isLoading={isLoading} className="p-1 px-2 h-auto text-xs">
                                <Save className="w-3 h-3" /> Save
                            </Button>
                            <Button size="sm" variant="secondary" onClick={handleCancel} className="p-1 px-2 h-auto text-xs">
                                <X className="w-3 h-3" /> Cancel
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center gap-4">
                        <span className={`text-sm font-semibold ${person.amount >= 0 ? 'text-emerald-400' : 'text-danger'}`}>
                            ${Number(person.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                    </div>
                )}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {!isEditing && (
                    <>
                        <button
                            onClick={() => setIsEditing(true)}
                            className="text-textMuted hover:text-primary p-2 rounded-lg hover:bg-primary/10 transition-colors"
                            title="Edit Amount"
                        >
                            <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => onDelete(person._id)}
                            className="text-textMuted hover:text-danger p-2 rounded-lg hover:bg-danger/10 transition-colors"
                            title="Delete Record"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </>
                )}
            </td>
        </tr>
    );
}

export function PersonTable({ persons, onUpdateAmount, onDelete }) {
    if (!persons || persons.length === 0) {
        return (
            <div className="py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-surfaceHover flex items-center justify-center mx-auto mb-4">
                    <Trash2 className="w-8 h-8 text-textMuted" />
                </div>
                <h3 className="text-lg font-medium text-white mb-1">No records found</h3>
                <p className="text-textMuted">Try adding a new client record, or clear your search.</p>
            </div>
        );
    }

    return (
        <table className="min-w-full divide-y divide-white/10">
            <thead className="bg-surface/50">
                <tr>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textMuted uppercase tracking-wider">
                        Client Name
                    </th>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textMuted uppercase tracking-wider">
                        Phone Number
                    </th>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textMuted uppercase tracking-wider">
                        Balance Amount
                    </th>
                    <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-textMuted uppercase tracking-wider">
                        Actions
                    </th>
                </tr>
            </thead>
            <tbody className="divide-y divide-white/10 bg-transparent">
                {persons.map((person) => (
                    <PersonRow
                        key={person._id}
                        person={person}
                        onUpdateAmount={onUpdateAmount}
                        onDelete={onDelete}
                    />
                ))}
            </tbody>
        </table>
    );
}
