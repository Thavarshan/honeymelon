import { afterEach, describe, expect, it } from 'vitest';

import { isTauriRuntime } from '../runtime';

const tauriWindow = window as unknown as { __TAURI_INTERNALS__?: unknown };

afterEach(() => {
  delete tauriWindow.__TAURI_INTERNALS__;
});

describe('isTauriRuntime', () => {
  it('returns false when Tauri internals are absent', () => {
    delete tauriWindow.__TAURI_INTERNALS__;
    expect(isTauriRuntime()).toBe(false);
  });

  it('returns true when Tauri internals are present', () => {
    tauriWindow.__TAURI_INTERNALS__ = {};
    expect(isTauriRuntime()).toBe(true);
  });
});
