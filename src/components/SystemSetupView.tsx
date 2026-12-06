import { Check, Copy, Download, Send, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { SupabaseDiagnostics } from '../services/supabaseService';
import type { TranslationPack } from '../i18n/translations';
import firmwareCode from '../../firmware/master_kissan_esp32/master_kissan_esp32.ino?raw';
import schemaSql from '../../supabase/schema.sql?raw';

interface SystemSetupViewProps {
  diagnostics: SupabaseDiagnostics;
  realCountInWindow: number;
  simulatedCountInWindow: number;
  onSendTestReading: (
    soilRaw: number,
    lightLux: number | null,
  ) => Promise<{ ok: boolean; via: 'supabase' | 'local_demo'; error?: string }>;
  onResetLocalDemo: () => Promise<void>;
  t: TranslationPack;
}

export function SystemSetupView({
  diagnostics,
  realCountInWindow,
  simulatedCountInWindow,
  onSendTestReading,
  onResetLocalDemo,
  t,
}: SystemSetupViewProps) {
  const configuredUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const configuredKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
  const resolvedFirmwareCode =
    configuredUrl &&
    configuredKey &&
    !configuredUrl.includes('YOUR_PROJECT_REF')
      ? firmwareCode
          .replace('https://YOUR_PROJECT_REF.supabase.co', configuredUrl)
          .replace('YOUR_SUPABASE_PUBLISHABLE_ANON_KEY', configuredKey)
          .replace('esp32-field-01', diagnostics.deviceId || 'esp32-field-01')
      : firmwareCode;

  const [soilRawInput, setSoilRawInput] = useState('2400');
  const [luxInput, setLuxInput] = useState('14500');
  const [omitBh1750, setOmitBh1750] = useState(true);
  const [sending, setSending] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);
  const [copiedTarget, setCopiedTarget] = useState<'ino' | 'sql' | null>(null);

  const handleTestSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const rawNum = Number(soilRawInput);
    if (!Number.isFinite(rawNum) || rawNum < 0 || rawNum > 4095) {
      setSubmitMessage('Raw ADC must be between 0 and 4095.');
      return;
    }
    const luxNum = omitBh1750 ? null : Number(luxInput);
    if (!omitBh1750 && (!Number.isFinite(luxNum) || (luxNum ?? 0) < 0)) {
      setSubmitMessage('Lux reading must be 0 or greater.');
      return;
    }

    setSending(true);
    setSubmitMessage(null);
    const res = await onSendTestReading(rawNum, luxNum);
    setSending(false);

    if (res.ok) {
      setSubmitMessage(
        `Reading saved via ${res.via === 'supabase' ? 'Supabase RLS' : 'local exhibition store'} (Raw ${rawNum}, ${
          omitBh1750 ? 'Open-Meteo fallback' : `${luxNum} lx BH1750`
        }).`,
      );
    } else {
      setSubmitMessage(`Error: ${res.error || 'Insert rejected by policy'}`);
    }
  };

  const downloadFile = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyText = async (target: 'ino' | 'sql', content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedTarget(target);
      window.setTimeout(() => setCopiedTarget(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold tracking-tight text-[var(--mk-text)]">
          {t.systemPage.title}
        </h2>
        <p className="mt-1 max-w-3xl text-sm text-[var(--mk-text-muted)]">
          {t.systemPage.subtitle}
        </p>
      </div>

      {/* Diagnostics + Payload Tester */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="mk-glass rounded-3xl p-6">
          <h3 className="font-display text-base font-semibold text-[var(--mk-text)]">
            {t.systemPage.diagnosticsTitle}
          </h3>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-[var(--mk-glass-divider)] pb-2.5">
              <dt className="text-[var(--mk-text-muted)]">{t.systemPage.supabaseStatus}</dt>
              <dd
                className={`font-semibold ${
                  diagnostics.status === 'connected'
                    ? 'text-[var(--mk-accent-text)]'
                    : diagnostics.status === 'error'
                      ? 'text-red-400'
                      : 'text-amber-300'
                }`}
              >
                {diagnostics.status === 'connected'
                  ? t.systemPage.connected
                  : diagnostics.status === 'error'
                    ? t.systemPage.connIssue
                    : t.systemPage.localDemo}
              </dd>
            </div>
            <div className="flex items-center justify-between border-b border-[var(--mk-glass-divider)] pb-2.5">
              <dt className="text-[var(--mk-text-muted)]">{t.systemPage.deviceLabel}</dt>
              <dd className="font-mono text-xs font-semibold text-[var(--mk-text)]">
                {diagnostics.deviceId}
              </dd>
            </div>
            <div className="flex items-center justify-between border-b border-[var(--mk-glass-divider)] pb-2.5">
              <dt className="text-[var(--mk-text-muted)]">{t.systemPage.realRows}</dt>
              <dd className="font-mono tabular-nums font-semibold text-[var(--mk-accent-text)]">
                {realCountInWindow}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[var(--mk-text-muted)]">{t.systemPage.simRows}</dt>
              <dd className="font-mono tabular-nums font-semibold text-[var(--mk-text-muted)]">
                {simulatedCountInWindow}
              </dd>
            </div>
          </dl>

          {diagnostics.lastError && (
            <div className="mt-4 rounded-2xl border border-red-400/35 bg-red-500/20 p-3 font-mono text-xs text-red-100">
              {diagnostics.lastError}
            </div>
          )}

          {/* Wiring Table */}
          <div className="mt-6 border-t border-[var(--mk-glass-divider)] pt-5">
            <h4 className="font-display text-sm font-semibold text-[var(--mk-text)]">
              {t.systemPage.wiringTitle}
            </h4>
            <table className="mt-3 w-full border-collapse text-left text-xs">
              <tbody className="divide-y divide-[var(--mk-glass-divider)]">
                <tr>
                  <td className="py-2 font-semibold text-[var(--mk-text)]">Capacitive Soil (AOUT)</td>
                  <td className="py-2 font-mono text-[var(--mk-accent-text)]">GPIO 34 (ADC1)</td>
                </tr>
                <tr>
                  <td className="py-2 font-semibold text-[var(--mk-text)]">BH1750 SDA / SCL</td>
                  <td className="py-2 font-mono text-[var(--mk-accent-text)]">GPIO 21 / GPIO 22 (0x23 or 0x5C)</td>
                </tr>
                <tr>
                  <td className="py-2 font-semibold text-[var(--mk-text)]">Sensor Power (VCC / GND)</td>
                  <td className="py-2 font-mono text-[var(--mk-text-muted)]">3.3V / GND</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Test ESP32 Payload Sender */}
        <section className="mk-glass rounded-3xl p-6">
          <h3 className="font-display text-base font-semibold text-[var(--mk-text)]">
            {t.systemPage.testPayloadTitle}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--mk-text-muted)]">
            {t.systemPage.testPayloadDesc}
          </p>

          <form onSubmit={handleTestSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="test-soil-raw"
                className="block text-xs font-semibold text-[var(--mk-text)]"
              >
                {t.systemPage.rawAdcInput}
              </label>
              <input
                id="test-soil-raw"
                type="number"
                min={0}
                max={4095}
                value={soilRawInput}
                onChange={(e) => setSoilRawInput(e.target.value)}
                className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[var(--mk-glass-border)] bg-[var(--mk-input-bg)] px-3 font-mono text-sm text-[var(--mk-text)] focus:border-[var(--mk-accent)] focus:outline-none"
              />
              <div className="mt-2 flex flex-wrap gap-2">
                {[
                  { label: 'Air (4095)', val: '4095' },
                  { label: 'Very dry (4075)', val: '4075' },
                  { label: 'Tulsi wet (2400)', val: '2400' },
                  { label: 'Wheat wet (2000)', val: '2000' },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => setSoilRawInput(preset.val)}
                    className="rounded-xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--mk-text-muted)] hover:text-[var(--mk-text)]"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-medium text-[var(--mk-text)]">
                <input
                  type="checkbox"
                  checked={omitBh1750}
                  onChange={(e) => setOmitBh1750(e.target.checked)}
                  className="h-4 w-4 accent-[var(--mk-accent)]"
                />
                <span>{t.systemPage.omitBh1750}</span>
              </label>

              {!omitBh1750 && (
                <div className="mt-3">
                  <label
                    htmlFor="test-lux-input"
                    className="block text-xs font-semibold text-[var(--mk-text)]"
                  >
                    {t.systemPage.luxInput}
                  </label>
                  <input
                    id="test-lux-input"
                    type="number"
                    min={0}
                    max={120000}
                    value={luxInput}
                    onChange={(e) => setLuxInput(e.target.value)}
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[var(--mk-glass-border)] bg-[var(--mk-input-bg)] px-3 font-mono text-sm text-[var(--mk-text)] focus:border-[var(--mk-accent)] focus:outline-none"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={sending}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--mk-accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--mk-accent-strong)] disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{t.systemPage.sendTestReading}</span>
              </button>

              {!diagnostics.configured && (
                <button
                  type="button"
                  onClick={() => void onResetLocalDemo()}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--mk-text-muted)] hover:text-[var(--mk-text)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{t.systemPage.clearDemoReadings}</span>
                </button>
              )}
            </div>

            {submitMessage && (
              <p className="rounded-xl bg-black/20 px-3.5 py-2.5 text-xs text-[var(--mk-text)]">
                {submitMessage}
              </p>
            )}
          </form>
        </section>
      </div>

      {/* ESP32 Arduino Sketch Deliverable */}
      <section className="mk-glass rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--mk-glass-divider)] pb-4">
          <h3 className="font-display text-base font-semibold text-[var(--mk-text)]">
            {t.systemPage.firmwareTitle}
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void copyText('ino', resolvedFirmwareCode)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)]"
            >
              {copiedTarget === 'ino' ? (
                <Check className="h-3.5 w-3.5 text-[var(--mk-accent-text)]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copiedTarget === 'ino' ? t.systemPage.copied : t.systemPage.copyCode}</span>
            </button>
            <button
              type="button"
              onClick={() => downloadFile('master_kissan_esp32.ino', resolvedFirmwareCode)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[var(--mk-accent)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--mk-accent-strong)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.systemPage.downloadIno}</span>
            </button>
          </div>
        </div>
        <pre className="mt-4 max-h-80 overflow-auto rounded-2xl bg-[#07150e] p-4 font-mono text-xs leading-relaxed text-[#e7ece4]">
          <code>{resolvedFirmwareCode}</code>
        </pre>
      </section>

      {/* Supabase SQL Schema Deliverable */}
      <section className="mk-glass rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--mk-glass-divider)] pb-4">
          <h3 className="font-display text-base font-semibold text-[var(--mk-text)]">
            {t.systemPage.schemaTitle}
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void copyText('sql', schemaSql)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)]"
            >
              {copiedTarget === 'sql' ? (
                <Check className="h-3.5 w-3.5 text-[var(--mk-accent-text)]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copiedTarget === 'sql' ? t.systemPage.copied : t.systemPage.copyCode}</span>
            </button>
            <button
              type="button"
              onClick={() => downloadFile('schema.sql', schemaSql)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[var(--mk-accent)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--mk-accent-strong)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.systemPage.downloadSql}</span>
            </button>
          </div>
        </div>
        <pre className="mt-4 max-h-80 overflow-auto rounded-2xl bg-[#07150e] p-4 font-mono text-xs leading-relaxed text-[#e7ece4]">
          <code>{schemaSql}</code>
        </pre>
      </section>
    </div>
  );
}
