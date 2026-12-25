// Paste your Firebase Realtime Database URL here (no trailing slash)
export const DB_URL = 'https://budget-tracker-62dd8-default-rtdb.firebaseio.com';
export const CATEGORIES = ['Food', 'Transport', 'Bills', 'Shopping', 'Health', 'Other'];
export const sum = (l: any[]) => l.reduce((t, x) => t + Number(x.amount), 0);
