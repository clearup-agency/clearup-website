'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { normalizeCertificateCode } from '@/lib/certificate-code';

/* The two interactive bits of /verify: copy the code, and type another one by hand. */

export function CopyCode({ code }: { code: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="vf-copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch { /* clipboard blocked: the code is on screen to copy by hand */ }
      }}
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
      </svg>
      {done ? 'تم النسخ' : 'نسخ'}
    </button>
  );
}

export function VerifyForm({ initial = '' }: { initial?: string }) {
  const router = useRouter();
  const [value, setValue] = useState(initial);
  const [error, setError] = useState('');
  return (
    <form
      className="vf-form"
      onSubmit={(e) => {
        e.preventDefault();
        const code = normalizeCertificateCode(value);
        if (!code) {
          setError('هذا لا يبدو رقم شهادة. الرقم على الشكل CLR-2026-XXXX-XXXX.');
          return;
        }
        router.push(`/verify/${code}/`);
      }}
    >
      <div className="vf-form__row">
        <label className="sr-only" htmlFor="vf-code">رقم الشهادة</label>
        <input
          id="vf-code"
          className="vf-input"
          dir="ltr"
          inputMode="text"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="CLR-2026-XXXX-XXXX"
          value={value}
          onChange={(e) => { setValue(e.target.value); setError(''); }}
        />
        <button type="submit" className="btn vf-form__btn">
          تحقّق
          <span className="btn__ic">
            <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3 11 L11 3 M5 3 H11 V9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
            </svg>
          </span>
        </button>
      </div>
      {error && <p className="vf-form__err" role="alert">{error}</p>}
    </form>
  );
}
