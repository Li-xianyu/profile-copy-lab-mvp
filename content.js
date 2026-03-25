import { createProfileGenerator } from './src/generator.js';
import { buildPreviewPayload, downloadPreviewImage, renderPreviewMarkup } from './src/preview.js';
import { loadBuilderState, loadPreviewPayload, saveBuilderState, savePreviewPayload } from './src/session.js';
import { setButtonState } from './src/utils.js';

const corpus = window.PROFILE_CORPUS;
const view = document.getElementById('contentOnlyView');

if (!corpus || !view) {
  if (!corpus) {
    alert('语料加载失败，未找到可用 taxonomy 数据。');
  }
} else {
  const generator = createProfileGenerator(corpus);
  const renderHost = document.getElementById('contentSheetRender');
  const toastStack = document.getElementById('contentToastStack');
  const buttons = {
    regenerate: document.getElementById('contentRegenBtn'),
    copy: document.getElementById('contentCopyBtn'),
    edit: document.getElementById('contentEditBtn'),
    open: document.getElementById('contentOpenBtn'),
    save: document.getElementById('contentSaveBtn')
  };

  let builderState = loadBuilderState();
  let previewPayload = loadPreviewPayload() || buildPreviewPayload(builderState);
  let loadingAction = '';
  let toasts = [];

  document.addEventListener('click', (event) => {
    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.action;
    if (action === 'copy-result') return copyResult();
    if (action === 'regenerate') return regenerate();
    if (action === 'edit-builder') return openBuilder();
    if (action === 'save-preview-image') return saveImage();
    if (action === 'open-content-page') return null;
  });

  render();

  function render() {
    renderHost.innerHTML = renderPreviewMarkup(previewPayload);

    setButtonState(buttons.regenerate, {
      disabled: !canRegenerate(),
      loading: loadingAction === 'regenerate'
    });
    setButtonState(buttons.copy, {
      disabled: !canCopy(),
      loading: loadingAction === 'copy'
    });
    setButtonState(buttons.edit, {
      disabled: false,
      loading: false
    });
    setButtonState(buttons.open, {
      disabled: true,
      loading: false
    });
    setButtonState(buttons.save, {
      disabled: !previewPayload?.draft,
      loading: loadingAction === 'save'
    });

    toastStack.innerHTML = toasts.map((toast) => `
      <div class="toast" data-tone="${toast.tone}">${toast.message}</div>
    `).join('');
  }

  function canCopy() {
    return !!previewPayload?.draft?.plainText;
  }

  function canRegenerate() {
    return !!builderState?.base && !!builderState?.selected && !!previewPayload?.draft;
  }

  async function copyResult() {
    if (!canCopy()) return;
    loadingAction = 'copy';
    render();
    try {
      await navigator.clipboard.writeText(previewPayload.draft.plainText.trim());
      pushToast('已复制到剪贴板。', 'success');
    } catch (error) {
      pushToast('复制失败，请手动复制。', 'warning');
    } finally {
      loadingAction = '';
      render();
    }
  }

  function regenerate() {
    if (!canRegenerate()) return;
    loadingAction = 'regenerate';
    render();

    window.setTimeout(() => {
      const roleMode = generator.getRoleMode(builderState.base.selfRole);
      const taxonomy = generator.getTaxonomyByRole(roleMode);
      const draft = generator.generateProfile({
        base: {
          ...builderState.base,
          roleMode
        },
        selected: builderState.selected,
        taxonomy
      }, false);

      builderState = {
        ...builderState,
        roleMode,
        taxonomy,
        draft,
        draftStatus: 'ready',
        step: 2
      };
      previewPayload = buildPreviewPayload(builderState);
      saveBuilderState(builderState);
      savePreviewPayload(previewPayload);
      loadingAction = '';
      pushToast('已生成新版本。', 'success');
      render();
    }, 220);
  }

  function openBuilder() {
    window.location.href = './builder.html';
  }

  async function saveImage() {
    if (!previewPayload?.draft) return;
    const shouldDownload = window.confirm('下载这张长图吗？');
    if (!shouldDownload) return;
    loadingAction = 'save';
    render();
    try {
      const done = await downloadPreviewImage(previewPayload);
      if (done) {
        pushToast('已开始下载长图。', 'success');
      } else {
        pushToast('长图生成失败。', 'warning');
      }
    } catch (error) {
      pushToast('长图生成失败。', 'warning');
    } finally {
      loadingAction = '';
      render();
    }
  }

  function pushToast(message, tone) {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    toasts = [...toasts, { id, message, tone: tone || 'default' }];
    render();
    window.setTimeout(() => {
      toasts = toasts.filter((toast) => toast.id !== id);
      render();
    }, 2200);
  }
}
