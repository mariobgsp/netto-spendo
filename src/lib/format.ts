const idr = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
});

/** Rupiah with no fraction digits, e.g. `Rp 12.500`. */
export function formatIDR(amount: number): string {
    return idr.format(amount);
}
