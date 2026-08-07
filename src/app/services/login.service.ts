import { Inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class LoginService {
  private readonly storageKey = 'fs2_authenticated';
  private readonly authenticated = signal<boolean>(false);

  constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {
    if (isPlatformBrowser(this.platformId)) {
      this.authenticated.set(localStorage.getItem(this.storageKey) === 'true');
    }
  }

  isAuthenticated(): boolean {
    return this.authenticated();
  }

  login(username: string, password: string): boolean {
    if (username === 'admin' && password === '123456') {
      this.authenticated.set(true);
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem(this.storageKey, 'true');
      }
      return true;
    }
    return false;
  }

  logout(): void {
    this.authenticated.set(false);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.storageKey);
    }
  }
}
