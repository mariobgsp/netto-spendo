import type { Expense, TransactionType } from '../types';

/** `Date` -> `datetime-local` input value, e.g. `2026-11-30T19:24`. */
export function toLocalInputValue(date: Date): string {
    const offset = date.getTimezoneOffset();
    const local = new Date(date.getTime() - offset * 60000);
    return local.toISOString().slice(0, 16);
}

export interface ExpenseInput {
    amount: string;
    description: string;
    date: string;
    type: TransactionType;
    labelId: string;
}

/** Validate raw form strings; null when amount/description are unusable. */
export function parseExpenseInput(input: ExpenseInput): Omit<Expense, 'id'> | null {
    const amount = parseFloat(input.amount);
    if (isNaN(amount) || amount <= 0 || !input.description.trim()) return null;
    return {
        amount,
        description: input.description.trim(),
        date: new Date(input.date).toISOString(),
        type: input.type,
        label_id: input.labelId || undefined,
    };
}
