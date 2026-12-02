/**
 * Exportação da Ficha de registro do incidente (texto e PDF).
 * Gerada 100% no aparelho; nada é enviado a servidores.
 */
import { Platform } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { FICHA_CHECKS, FICHA_FIELDS, FICHA_FIELDS_FINAL, FichaData } from '../content/ficha';
import { APP_STORE_NAME, LEGAL_NOTICE } from '../content/config';

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\n/g, '<br/>');
}

function nowBR(): string {
  return new Date().toLocaleString('pt-BR');
}

export function fichaToText(data: FichaData): string {
  const lines: string[] = ['FICHA DE REGISTRO DO INCIDENTE', `Gerada em ${nowBR()} pelo app ${APP_STORE_NAME}`, ''];
  for (const f of FICHA_FIELDS) lines.push(`${f.label}:`, data.fields[f.id]?.trim() || '—', '');
  lines.push('PROVIDÊNCIAS TOMADAS');
  for (const c of FICHA_CHECKS) lines.push(`[${data.checks[c.id] ? 'X' : ' '}] ${c.label}`);
  lines.push('');
  for (const f of FICHA_FIELDS_FINAL) lines.push(`${f.label}:`, data.fields[f.id]?.trim() || '—', '');
  lines.push(LEGAL_NOTICE);
  return lines.join('\n');
}

export function fichaToHtml(data: FichaData): string {
  const field = (id: string, label: string) => `
    <div class="field"><div class="label">${escapeHtml(label)}</div>
    <div class="value">${escapeHtml(data.fields[id]?.trim() || '')}&nbsp;</div></div>`;
  const checks = FICHA_CHECKS.map(
    (c) => `<li><span class="box">${data.checks[c.id] ? '✔' : ''}</span>${escapeHtml(c.label)}</li>`,
  ).join('');
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"/>
<title>Ficha de registro do incidente</title>
<style>
  body{font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#0B1F33;margin:32px;font-size:13px}
  header{border-bottom:3px solid #0B7A50;padding-bottom:10px;margin-bottom:18px}
  .kicker{color:#0B7A50;font-size:11px;letter-spacing:2px;font-weight:700;text-transform:uppercase}
  h1{margin:4px 0 2px;font-size:22px;color:#0B2E4F}
  .meta{color:#44566A;font-size:11px}
  .field{margin-bottom:12px}
  .label{font-weight:700;margin-bottom:4px}
  .value{border:1px solid #C9D4DE;border-radius:6px;padding:8px;min-height:18px}
  h2{font-size:15px;color:#0B2E4F;margin:18px 0 8px}
  ul{list-style:none;padding:0;columns:2;margin:0}
  li{margin-bottom:6px;break-inside:avoid}
  .box{display:inline-block;width:14px;height:14px;border:1.5px solid #0B2E4F;border-radius:3px;margin-right:8px;text-align:center;line-height:14px;font-size:11px;color:#0B7A50}
  footer{margin-top:24px;border-top:1px solid #C9D4DE;padding-top:8px;color:#44566A;font-size:10px}
</style></head><body>
<header><div class="kicker">Recupere Já · Capítulo 12</div>
<h1>Ficha de registro do incidente</h1>
<div class="meta">Gerada em ${escapeHtml(nowBR())}. Leve esta ficha à delegacia, ao banco e use nos formulários das plataformas.</div></header>
${FICHA_FIELDS.map((f) => field(f.id, f.label)).join('')}
<h2>Providências tomadas</h2><ul>${checks}</ul>
<h2>Protocolos</h2>
${FICHA_FIELDS_FINAL.map((f) => field(f.id, f.label)).join('')}
<footer>${escapeHtml(LEGAL_NOTICE)}</footer>
</body></html>`;
}

/** Gera o PDF e abre a folha de compartilhamento (ou a impressão no web). */
export async function exportFichaPdf(data: FichaData): Promise<void> {
  const html = fichaToHtml(data);
  if (Platform.OS === 'web') {
    // No navegador: imprime por um iframe oculto (o usuário pode “Salvar como PDF”).
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);
    const doc = iframe.contentWindow?.document;
    if (!doc) return;
    doc.open();
    doc.write(html);
    doc.close();
    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => iframe.remove(), 1000);
    }, 250);
    return;
  }
  const { uri } = await Print.printToFileAsync({ html });
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri, {
      mimeType: 'application/pdf',
      UTI: 'com.adobe.pdf',
      dialogTitle: 'Salvar ou enviar a ficha',
    });
  } else {
    await Print.printAsync({ uri });
  }
}
