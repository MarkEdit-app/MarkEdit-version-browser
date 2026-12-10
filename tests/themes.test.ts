import { describe, expect, test, vi } from 'vitest';

import { createTheme, themes } from '../src/pierre-themes';

describe('Pierre theme shim', () => {
  test('exports the custom theme factory required by Pierre', () => {
    const load = vi.fn(async() => ({ default: {} as never }));
    const descriptor = createTheme({ name: 'custom', load });

    expect(descriptor.name).toBe('custom');
    expect(descriptor.load).not.toBe(load);
  });

  test.each(['github-light-default', 'github-dark-default'])('loads %s from the theme catalog', async(name) => {
    const descriptor = themes.getTheme(name);
    if (descriptor === undefined) {
      throw new Error(`Missing theme: ${name}`);
    }

    const theme = await descriptor.load();
    expect(theme.name).toBe(name);
    expect(theme.settings.length).toBeGreaterThan(0);
  });
});
