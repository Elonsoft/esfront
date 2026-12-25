type WebStorageName = 'localStorage' | 'sessionStorage';

export class WebStorage {
  private readonly name: WebStorageName;
  private readonly key: string;

  constructor(name: WebStorageName, key: string) {
    this.name = name;
    this.key = key;
  }

  private getStorage(): Storage | undefined {
    if (typeof window === 'undefined') {
      return undefined;
    }

    try {
      return this.name === 'localStorage' ? window.localStorage : window.sessionStorage;
    } catch {
      return undefined;
    }
  }

  getItem(): string | null {
    try {
      return this.getStorage()?.getItem(this.key) ?? null;
    } catch {
      return null;
    }
  }

  setItem(value: string) {
    try {
      this.getStorage()?.setItem(this.key, value);
    } catch {
      // Storage is unavailable or full.
    }
  }

  removeItem() {
    try {
      this.getStorage()?.removeItem(this.key);
    } catch {
      // Storage is unavailable.
    }
  }
}
