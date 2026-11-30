'use client';
import React, { useState } from 'react';
import type { Expense, TransactionType, Label } from '../types';
import { parseExpenseInput, toLocalInputValue } from '../lib/expense-input';

interface ExpenseFormProps {
    onAdd: (expense: Omit<Expense, 'id'>) => void | Promise<void>;
    labels: Label[];
}

export const ExpenseForm: React.FC<ExpenseFormProps> = ({ onAdd, labels }) => {
    const [type, setType] = useState<TransactionType>('expense');
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [labelId, setLabelId] = useState('');
    const [date, setDate] = useState(() => toLocalInputValue(new Date()));
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const parsed = parseExpenseInput({ amount, description, date, type, labelId });
        if (!parsed) return;

        setIsSubmitting(true);
        await onAdd(parsed);

        setAmount('');
        setDescription('');
        setLabelId('');
        setDate(toLocalInputValue(new Date()));

        setTimeout(() => setIsSubmitting(false), 300);
    };

    const selectedLabel = labels.find(l => l.id === labelId);

    return (
        <form className={`expense-form ${isSubmitting ? 'submitted' : ''}`} onSubmit={handleSubmit}>
            <h2 className="form-title">
                <span className="form-icon">💸</span>
                Transaksi Baru
            </h2>

            <div className="type-toggle-container">
                <div className="type-toggle">
                    <button
                        type="button"
                        className={`toggle-option ${type === 'expense' ? 'active expense' : ''}`}
                        onClick={() => setType('expense')}
                    >
                        Pengeluaran
                    </button>
                    <button
                        type="button"
                        className={`toggle-option ${type === 'income' ? 'active income' : ''}`}
                        onClick={() => setType('income')}
                    >
                        Pemasukan
                    </button>
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="amount">Jumlah (Rp)</label>
                <div className="input-wrapper">
                    <span className={`input-prefix ${type === 'income' ? 'income-text' : ''}`}>Rp</span>
                    <input
                        id="amount"
                        type="number"
                        min="0"
                        step="0.001"
                        placeholder="50000"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        required
                    />
                </div>
            </div>
            <div className="form-group">
                <label htmlFor="description">Keterangan</label>
                <input
                    id="description"
                    type="text"
                    placeholder="Makan siang, Gaji, dll."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />
            </div>
            <div className="form-group">
                <label htmlFor="label">Label</label>
                <div className="label-select-wrapper">
                    {selectedLabel && (
                        <span className="label-dot" style={{ background: selectedLabel.color }} />
                    )}
                    <select
                        id="label"
                        value={labelId}
                        onChange={e => setLabelId(e.target.value)}
                        className="label-select"
                    >
                        <option value="">— Tanpa Label —</option>
                        {labels.map(l => (
                            <option key={l.id} value={l.id}>{l.name}</option>
                        ))}
                    </select>
                </div>
            </div>
            <div className="form-group">
                <label htmlFor="date">Waktu</label>
                <input
                    id="date"
                    type="datetime-local"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                />
            </div>
            <button type="submit" className="btn-submit">
                <span>+ Tambah</span>
            </button>
        </form>
    );
};

