import { QRHistoryItem } from '../types/qr';

const HISTORY_KEY = 'qrHistory';

export function getQRHistory(): QRHistoryItem[] {
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addQRToHistory(value: string): void {
  const history = getQRHistory();
  const newItem: QRHistoryItem = {
    id: Date.now().toString(),
    value,
    createdAt: new Date().toISOString(),
  };
  const updatedHistory = [newItem, ...history];
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
}

export function deleteQRFromHistory(id: string): void {
  const history = getQRHistory();
  const filtered = history.filter(item => item.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
}

export function clearQRHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}
