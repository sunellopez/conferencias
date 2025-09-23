import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoaderService {
  loading = signal(false); // estado global

  show() {
    this.loading.set(true);
  }

  hide() {
    this.loading.set(false);
  }

  toggle() {
    this.loading.update((v) => !v);
  }
}
