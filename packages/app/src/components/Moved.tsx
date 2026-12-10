import { useState } from 'react';

/** Die neue App; sie liest die Daten mit „Daten importieren“. */
const NEW_APP = 'https://karlo2026.github.io/spieltisch/';
const PREFIX = 'spieltisch1:';

/** Alle Einträge dieses Spiels (`GAME.<name>.v1`) als ein Text zum Kopieren. */
function exportCode(game: string): string {
  const items: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const value = key === null ? null : localStorage.getItem(key);
    if (
      key !== null &&
      value !== null &&
      key.startsWith(`${game}.`) &&
      /^[a-z]+\.[a-z0-9-]+\.v1$/.test(key)
    ) {
      items[key] = value;
    }
  }
  const bytes = new TextEncoder().encode(JSON.stringify({ v: 1, items }));
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return PREFIX + btoa(binary);
}

/** Hinweis „Umgezogen“ mit Link zur neuen App und dem Code für den Datenumzug. */
export function Moved({ game }: { readonly game: 'blanko' | 'kniffel' }) {
  const [code, setCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const run = (): void => {
    const next = exportCode(game);
    setCode(next);
    navigator.clipboard.writeText(next).then(
      () => {
        setCopied(true);
      },
      () => {
        setCopied(false);
      },
    );
  };
  return (
    <div className="moved">
      <p className="moved-title">Umgezogen</p>
      <p>
        Diese App gibt es jetzt als <a href={NEW_APP}>Spieltisch</a>, zusammen mit dem anderen
        Spiel. Deine Daten nimmst du so mit: hier exportieren, dort unter „Daten importieren“
        einfügen.
      </p>
      <button type="button" className="text-button" onClick={run}>
        Daten exportieren
      </button>
      {code === null ? null : (
        <>
          <p>{copied ? 'Der Code ist kopiert.' : 'Den Code bitte selbst kopieren:'}</p>
          <textarea
            className="moved-code"
            readOnly
            rows={3}
            value={code}
            onFocus={(e) => {
              e.target.select();
            }}
          />
        </>
      )}
    </div>
  );
}
