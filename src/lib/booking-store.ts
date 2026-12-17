'use client';

export interface BookingDraft {
  itemTitle: string;
  details: string;
  estimatedTotal: string;
  updatedAt: string;
}

export interface ConfirmedOrder {
  id: string;
  refCode: string;
  customerName: string;
  phone: string;
  date: string;
  notes: string;
  summary: string;
  totalLabel: string;
  createdAt: string;
}

function draftKey(slug: string) {
  return `sivilize_draft_${slug}`;
}

function ordersKey(slug: string) {
  return `sivilize_orders_${slug}`;
}

export function saveDraft(slug: string, draft: BookingDraft) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(draftKey(slug), JSON.stringify(draft));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export function loadDraft(slug: string): BookingDraft | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(draftKey(slug));
    if (!raw) return null;
    return JSON.parse(raw) as BookingDraft;
  } catch {
    return null;
  }
}

export function clearDraft(slug: string) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(draftKey(slug));
  } catch {
    // Ignore
  }
}

export function loadOrders(slug: string): ConfirmedOrder[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(ordersKey(slug));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ConfirmedOrder[]) : [];
  } catch {
    return [];
  }
}

export function addOrder(
  slug: string,
  prefix: string,
  input: Omit<ConfirmedOrder, 'id' | 'refCode' | 'createdAt'>
): ConfirmedOrder {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const newOrder: ConfirmedOrder = {
    ...input,
    id: `${Date.now()}-${randomDigits}`,
    refCode: `${prefix}-${randomDigits}`,
    createdAt: new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
  };

  if (typeof window !== 'undefined') {
    try {
      const existing = loadOrders(slug);
      window.localStorage.setItem(ordersKey(slug), JSON.stringify([newOrder, ...existing]));
    } catch {
      // Ignore
    }
  }
  return newOrder;
}

export function removeOrder(slug: string, id: string): ConfirmedOrder[] {
  const next = loadOrders(slug).filter((o) => o.id !== id);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(ordersKey(slug), JSON.stringify(next));
    } catch {
      // Ignore
    }
  }
  return next;
}
