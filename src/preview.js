import { escapeHtml } from './utils.js';

const EXPORT_WIDTH = 1080;
const CARD_PADDING = 72;
const CONTENT_WIDTH = EXPORT_WIDTH - CARD_PADDING * 2;

export function buildPreviewPayload(state) {
  if (!state?.draft) return null;
  return {
    base: { ...state.base },
    selected: cloneSelected(state.selected),
    draft: JSON.parse(JSON.stringify(state.draft)),
    draftStatus: state.draftStatus || 'idle',
    exportedAt: new Date().toISOString()
  };
}

export function renderPreviewMarkup(payload) {
  if (!payload?.draft) {
    return '<div class="content-empty">先回 Builder 生成内容，再来这里预览。</div>';
  }

  const headerLines = payload.draft.headerLines || [];
  const bodyText = [
    payload.draft.openingLine?.text || '',
    ...(payload.draft.bodySentences || []).map((entry) => entry.text),
    payload.draft.closingLine?.text || ''
  ].filter(Boolean).join('');

  const contactText = payload.draft.contactLine?.text || '';
  const metaBits = [payload.base?.age ? `${payload.base.age} 岁` : '', payload.base?.location || '', payload.base?.selfRole || '']
    .filter(Boolean)
    .join(' · ');

  const targetChip = payload.base?.targetRole
    ? `<span class="content-chip">想找 ${escapeHtml(payload.base.targetRole)}</span>`
    : '';

  return `
    <article class="content-sheet-inner">
      <header class="content-sheet-head">
        <div class="content-sheet-copy">
          <p class="content-sheet-kicker">Profile Copy Lab</p>
          <h1 class="content-sheet-title">${escapeHtml(headerLines[0]?.text || payload.base?.circleName || '自介内容')}</h1>
          ${metaBits ? `<p class="content-sheet-meta">${escapeHtml(metaBits)}</p>` : ''}
        </div>
        <div class="content-chip-row">${targetChip}</div>
      </header>

      <section class="content-sheet-block">
        <span class="content-sheet-label">简介正文</span>
        <div class="content-sheet-body">${bodyText ? wrapParagraphs(bodyText) : '<p>暂无正文内容。</p>'}</div>
      </section>

      ${contactText ? `
        <section class="content-sheet-block">
          <span class="content-sheet-label">联系方式</span>
          <p class="content-sheet-contact">${escapeHtml(contactText)}</p>
        </section>
      ` : ''}
    </article>
  `;
}

export async function downloadPreviewImage(payload) {
  if (!payload?.draft) return false;
  const blob = await createPreviewImageBlob(payload);
  if (!blob) return false;
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = buildFileName(payload);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1200);
  return true;
}

export async function createPreviewImageBlob(payload) {
  const model = createPreviewRenderModel(payload);
  const canvas = document.createElement('canvas');
  canvas.width = EXPORT_WIDTH;
  canvas.height = model.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  drawBackground(ctx, canvas.width, canvas.height);
  drawCard(ctx, model);

  return await new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 1);
  });
}

function createPreviewRenderModel(payload) {
  const headerTitle = payload.draft.headerLines?.[0]?.text || payload.base?.circleName || '自介内容';
  const metaText = [payload.base?.age ? `${payload.base.age} 岁` : '', payload.base?.location || '', payload.base?.selfRole || '']
    .filter(Boolean)
    .join(' · ');
  const targetText = payload.base?.targetRole ? `想找 ${payload.base.targetRole}` : '';
  const bodyText = [
    payload.draft.openingLine?.text || '',
    ...(payload.draft.bodySentences || []).map((entry) => entry.text),
    payload.draft.closingLine?.text || ''
  ].filter(Boolean).join('');
  const contactText = payload.draft.contactLine?.text || '';

  const probe = document.createElement('canvas').getContext('2d');
  probe.font = "700 52px 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif";
  const titleLines = wrapCanvasText(probe, headerTitle, CONTENT_WIDTH - 120);

  probe.font = "400 28px 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif";
  const metaLines = metaText ? wrapCanvasText(probe, metaText, CONTENT_WIDTH - 120) : [];

  probe.font = "400 34px 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif";
  const bodyLines = bodyText ? wrapCanvasText(probe, bodyText, CONTENT_WIDTH) : ['暂无正文内容。'];
  const contactLines = contactText ? wrapCanvasText(probe, contactText, CONTENT_WIDTH) : [];

  let height = 120;
  height += titleLines.length * 62;
  height += metaLines.length ? metaLines.length * 38 + 18 : 0;
  if (targetText) height += 76;
  height += 74;
  height += bodyLines.length * 46;
  height += 82;
  if (contactLines.length) {
    height += 74;
    height += contactLines.length * 42;
    height += 32;
  }
  height += 120;

  return {
    titleLines,
    metaLines,
    targetText,
    bodyLines,
    contactLines,
    height: Math.max(1440, Math.ceil(height))
  };
}

function drawBackground(ctx, width, height) {
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#fffdf9');
  gradient.addColorStop(0.45, '#f4efe6');
  gradient.addColorStop(1, '#ebe1d0');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  const glowA = ctx.createRadialGradient(160, 140, 40, 160, 140, 320);
  glowA.addColorStop(0, 'rgba(214, 154, 92, 0.28)');
  glowA.addColorStop(1, 'rgba(214, 154, 92, 0)');
  ctx.fillStyle = glowA;
  ctx.fillRect(0, 0, width, height);

  const glowB = ctx.createRadialGradient(width - 180, 220, 20, width - 180, 220, 280);
  glowB.addColorStop(0, 'rgba(92, 119, 146, 0.22)');
  glowB.addColorStop(1, 'rgba(92, 119, 146, 0)');
  ctx.fillStyle = glowB;
  ctx.fillRect(0, 0, width, height);
}

function drawCard(ctx, model) {
  const x = CARD_PADDING;
  const y = 56;
  const width = EXPORT_WIDTH - CARD_PADDING * 2;
  const height = model.height - 112;
  const radius = 42;

  ctx.save();
  ctx.shadowColor = 'rgba(57, 38, 22, 0.16)';
  ctx.shadowBlur = 48;
  ctx.shadowOffsetY = 20;
  fillRoundedRect(ctx, x, y, width, height, radius, '#fffaf2');
  ctx.restore();

  fillRoundedRect(ctx, x, y, width, height, radius, '#fffaf2');
  ctx.strokeStyle = 'rgba(120, 82, 45, 0.08)';
  ctx.lineWidth = 2;
  strokeRoundedRect(ctx, x, y, width, height, radius);

  let cursorY = y + 84;
  const contentX = x + 64;

  ctx.fillStyle = '#8e6d48';
  ctx.font = "700 20px 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif";
  ctx.fillText('PROFILE COPY LAB', contentX, cursorY);
  cursorY += 56;

  ctx.fillStyle = '#2f2317';
  ctx.font = "700 52px 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif";
  model.titleLines.forEach((line) => {
    ctx.fillText(line, contentX, cursorY);
    cursorY += 62;
  });

  if (model.metaLines.length) {
    ctx.fillStyle = '#715842';
    ctx.font = "400 28px 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif";
    model.metaLines.forEach((line) => {
      ctx.fillText(line, contentX, cursorY);
      cursorY += 38;
    });
    cursorY += 14;
  }

  if (model.targetText) {
    const chipWidth = ctx.measureText(model.targetText).width + 48;
    fillRoundedRect(ctx, contentX, cursorY - 28, chipWidth, 48, 24, '#f2e7d4');
    ctx.fillStyle = '#6f5437';
    ctx.font = "700 24px 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif";
    ctx.fillText(model.targetText, contentX + 24, cursorY + 4);
    cursorY += 74;
  }

  drawSection(ctx, '简介正文', model.bodyLines, contentX, cursorY, false);
  cursorY += 86 + model.bodyLines.length * 46;

  if (model.contactLines.length) {
    drawSection(ctx, '联系方式', model.contactLines, contentX, cursorY, true);
    cursorY += 86 + model.contactLines.length * 42;
  }

  ctx.fillStyle = 'rgba(111, 84, 55, 0.76)';
  ctx.font = "400 22px 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif";
  ctx.fillText('由 Profile Copy Lab 排版导出', contentX, model.height - 84);
}

function drawSection(ctx, label, lines, x, y, soft) {
  fillRoundedRect(ctx, x, y - 26, 8, 40, 4, soft ? '#c59a67' : '#8c6843');
  ctx.fillStyle = '#4f3922';
  ctx.font = "800 32px 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif";
  ctx.fillText(label, x + 24, y + 4);

  ctx.fillStyle = soft ? '#533e2a' : '#342618';
  ctx.font = soft
    ? "400 30px 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    : "400 34px 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif";

  let cursor = y + 66;
  const lineHeight = soft ? 42 : 46;
  lines.forEach((line) => {
    ctx.fillText(line, x, cursor);
    cursor += lineHeight;
  });
}

function fillRoundedRect(ctx, x, y, width, height, radius, fillStyle) {
  ctx.save();
  ctx.fillStyle = fillStyle;
  ctx.beginPath();
  roundedRectPath(ctx, x, y, width, height, radius);
  ctx.fill();
  ctx.restore();
}

function strokeRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  roundedRectPath(ctx, x, y, width, height, radius);
  ctx.stroke();
}

function roundedRectPath(ctx, x, y, width, height, radius) {
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function wrapCanvasText(ctx, text, maxWidth) {
  const chars = Array.from(text || '');
  const lines = [];
  let current = '';
  chars.forEach((char) => {
    const next = current + char;
    if (current && ctx.measureText(next).width > maxWidth) {
      lines.push(current);
      current = char;
    } else {
      current = next;
    }
  });
  if (current) lines.push(current);
  return lines.length ? lines : [''];
}

function wrapParagraphs(text) {
  const pieces = [];
  const chars = Array.from(text || '');
  let current = '';
  const limit = 48;
  chars.forEach((char) => {
    current += char;
    if (current.length >= limit && /[，。！？；,.!?]/.test(char)) {
      pieces.push(current);
      current = '';
    }
  });
  if (current) pieces.push(current);
  return pieces.map((line) => `<p>${escapeHtml(line)}</p>`).join('');
}

function buildFileName(payload) {
  const baseName = (payload.base?.circleName || 'profile-copy').replace(/[\\/:*?"<>|]+/g, '-');
  return `${baseName}-content.png`;
}

function cloneSelected(selected) {
  return Object.entries(selected || {}).reduce((acc, [key, values]) => {
    acc[key] = Array.isArray(values) ? [...values] : [];
    return acc;
  }, {});
}
