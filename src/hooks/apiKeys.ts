export type KeyName = 'gemini' | 'gnews' | 'newsapi';

const HEADERS: Record<KeyName, string> = {
  gemini: 'x-gemini-key',
  gnews: 'x-gnews-key',
  newsapi: 'x-newsapi-key',
};

export function getKey(name: KeyName): string {
  try {
    return localStorage.getItem(`briefing-key-${name}`) ?? '';
  } catch {
    return '';
  }
}

export function setKey(name: KeyName, value: string): void {
  try {
    if (value.trim()) localStorage.setItem(`briefing-key-${name}`, value.trim());
    else localStorage.removeItem(`briefing-key-${name}`);
  } catch {
    // Storage blocked: the key simply is not remembered
  }
}

export function keyHeaders(...names: KeyName[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const n of names) {
    const v = getKey(n);
    if (v) out[HEADERS[n]] = v;
  }
  return out;
}
