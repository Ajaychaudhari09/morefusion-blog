// /lib/storage.ts

export interface HistoryEntry {
  id: string;
  toolSlug: string;
  input: Record<string, any>;
  output: any;
  timestamp: number;
  isBookmarked: boolean;
}

export class StorageManager {
  private static readonly HISTORY_PREFIX = 'morefusion_history_';
  private static readonly BOOKMARKS_KEY = 'morefusion_bookmarks';

  static saveHistory(toolSlug: string, entry: Omit<HistoryEntry, 'id' | 'timestamp' | 'isBookmarked'>) {
    if (typeof window === 'undefined') return null;

    const history = this.getHistory(toolSlug);
    const newEntry: HistoryEntry = {
      ...entry,
      id: Math.random().toString(36).substring(2, 11),
      timestamp: Date.now(),
      isBookmarked: false,
    };

    history.unshift(newEntry); // Add to beginning
    localStorage.setItem(
      `${this.HISTORY_PREFIX}${toolSlug}`,
      JSON.stringify(history.slice(0, 50)) // Keep last 50
    );
    return newEntry;
  }

  static getHistory(toolSlug: string): HistoryEntry[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(`${this.HISTORY_PREFIX}${toolSlug}`);
    return data ? JSON.parse(data) : [];
  }

  static toggleBookmark(toolSlug: string, id: string) {
    if (typeof window === 'undefined') return;
    const history = this.getHistory(toolSlug);
    const entry = history.find(e => e.id === id);
    if (entry) {
      entry.isBookmarked = !entry.isBookmarked;
      localStorage.setItem(`${this.HISTORY_PREFIX}${toolSlug}`, JSON.stringify(history));
    }
  }

  static clearHistory(toolSlug: string) {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(`${this.HISTORY_PREFIX}${toolSlug}`);
  }

  static saveToolBookmark(toolSlug: string) {
    if (typeof window === 'undefined') return;
    const bookmarks = this.getToolBookmarks();
    if (!bookmarks.includes(toolSlug)) {
      bookmarks.push(toolSlug);
      localStorage.setItem(this.BOOKMARKS_KEY, JSON.stringify(bookmarks));
    }
  }

  static removeToolBookmark(toolSlug: string) {
    if (typeof window === 'undefined') return;
    const bookmarks = this.getToolBookmarks();
    const index = bookmarks.indexOf(toolSlug);
    if (index > -1) {
      bookmarks.splice(index, 1);
      localStorage.setItem(this.BOOKMARKS_KEY, JSON.stringify(bookmarks));
    }
  }

  static getToolBookmarks(): string[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(this.BOOKMARKS_KEY);
    return data ? JSON.parse(data) : [];
  }

  static isToolBookmarked(toolSlug: string): boolean {
    return this.getToolBookmarks().includes(toolSlug);
  }
}
