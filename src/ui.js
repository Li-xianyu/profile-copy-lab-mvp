import { getRoleSuffix } from './state.js';
import { escapeHtml, profileCategoryToCN, setButtonState, syncInputValue } from './utils.js';

const LENGTH_LEVEL_LABELS = {
  short: '短',
  medium: '中',
  long: '长'
};

export function createUIManager(doc) {
  const mobileMediaQuery = window.matchMedia('(max-width: 720px)');
  const el = {
    builderView: doc.getElementById('builderView'),
    stepTabsWrap: doc.getElementById('stepTabs'),
    stepTabIndicator: doc.getElementById('stepTabIndicator'),
    stepTabs: Array.from(doc.querySelectorAll('.step-tab')),
    stepPanels: Array.from(doc.querySelectorAll('[data-step-panel]')),
    resultPanel: doc.querySelector('[data-step-panel="2"]'),
    fields: {
      circleName: doc.getElementById('circleName'),
      age: doc.getElementById('age'),
      location: doc.getElementById('location'),
      selfRole: doc.getElementById('selfRole'),
      targetRole: doc.getElementById('targetRole'),
      contactInfo: doc.getElementById('contactInfo'),
      freeInput: doc.getElementById('freeInput'),
      lengthLevel: doc.getElementById('lengthLevel')
    },
    customSelects: {
      selfRole: doc.querySelector('[data-custom-select="selfRole"]'),
      targetRole: doc.querySelector('[data-custom-select="targetRole"]'),
      lengthLevel: doc.querySelector('[data-custom-select="lengthLevel"]')
    },
    step1Errors: doc.getElementById('step1Errors'),
    step1NextBtn: doc.getElementById('step1NextBtn'),
    roleModeBadge: doc.getElementById('roleModeBadge'),
    selectedCount: doc.getElementById('selectedCount'),
    selectedSummary: doc.getElementById('selectedSummary'),
    tagGroups: doc.getElementById('tagGroups'),
    generateBtn: doc.getElementById('generateBtn'),
    mobileResultDrawer: doc.getElementById('mobileResultDrawer'),
    mobileResultDrawerToggle: doc.getElementById('mobileResultDrawerToggle'),
    resultView: doc.getElementById('resultView'),
    mobileResultToolbar: doc.getElementById('mobileResultToolbar'),
    mobileRegenBtn: doc.getElementById('mobileRegenBtn'),
    mobileResultCopyBtn: doc.getElementById('mobileResultCopyBtn'),
    lengthCycleBtn: doc.getElementById('lengthCycleBtn'),
    mobileEditBtn: doc.getElementById('mobileEditBtn'),
    mobileOpenContentBtn: doc.getElementById('mobileOpenContentBtn'),
    mobileSaveImageBtn: doc.getElementById('mobileSaveImageBtn'),
    toastStack: doc.getElementById('toastStack'),
    floatingTagBubble: doc.getElementById('floatingTagBubble'),
    mobileInspectorBackdrop: doc.getElementById('mobileInspectorBackdrop'),
    mobileInspectorSheet: doc.getElementById('mobileInspectorSheet'),
    mobileInspectorText: doc.getElementById('mobileInspectorText'),
    mobileInspectorTags: doc.getElementById('mobileInspectorTags')
  };

  let tagSchemaKey = '';
  let summaryScrollSignature = '';
  let summaryScrollTimer = 0;

  if (el.stepTabsWrap && el.stepTabIndicator) {
    window.addEventListener('resize', syncStepTabIndicator);
  }

  function render(state, viewModel) {
    renderView(viewModel);
    renderStepTabs(state, viewModel);
    renderPanels(state, viewModel);
    renderForm(state, viewModel);
    renderSelection(state, viewModel);
    renderResult(state, viewModel);
    renderButtons(state, viewModel);
    renderInspector(state, viewModel);
    renderToasts(state);
  }

  function renderView(viewModel) {
    el.builderView.hidden = false;
    el.builderView.dataset.mobileLayout = viewModel.isMobileLayout ? 'true' : 'false';
  }

  function renderStepTabs(state, viewModel) {
    el.stepTabs.forEach((button, index) => {
      button.classList.toggle('is-active', index === state.step);
      button.disabled = !viewModel.canOpenSteps[index] && index !== state.step;
    });
    syncStepTabIndicator();
  }

  function renderPanels(state, viewModel) {
    if (viewModel.isMobileLayout) {
      el.stepPanels.forEach((panel, index) => {
        panel.hidden = index === 2 ? !state.draft && state.step !== 2 : false;
      });
      return;
    }

    el.stepPanels.forEach((panel, index) => {
      panel.hidden = index !== state.step;
    });
  }

  function renderForm(state, viewModel) {
    syncInputValue(el.fields.circleName, state.base.circleName);
    syncInputValue(el.fields.age, state.base.age);
    syncInputValue(el.fields.location, state.base.location);
    syncInputValue(el.fields.selfRole, state.base.selfRole);
    syncTargetRoleOptions(viewModel.targetDisabledSuffix);
    syncInputValue(el.fields.targetRole, state.base.targetRole);
    syncInputValue(el.fields.contactInfo, state.base.contactInfo);
    syncInputValue(el.fields.freeInput, state.base.freeInput);
    syncInputValue(el.fields.lengthLevel, state.base.lengthLevel);
    renderCustomSelect('selfRole', state.base.selfRole, state.ui.customSelectOpen === 'selfRole');
    renderCustomSelect('targetRole', state.base.targetRole, state.ui.customSelectOpen === 'targetRole');
    renderCustomSelect('lengthLevel', state.base.lengthLevel, state.ui.customSelectOpen === 'lengthLevel');

    el.step1Errors.innerHTML = viewModel.validation.errors
      .map((message) => `<li>${escapeHtml(message)}</li>`)
      .join('');
  }

  function syncTargetRoleOptions(disabledSuffix) {
    Array.from(el.fields.targetRole?.options || []).forEach((option) => {
      const shouldHide = getRoleSuffix(option.value) === disabledSuffix;
      option.hidden = shouldHide;
      option.disabled = shouldHide;
    });
  }

  function renderCustomSelect(field, value, isOpen) {
    const select = el.fields[field];
    const root = el.customSelects[field];
    if (!select || !root) return;

    const trigger = root.querySelector('.custom-select-trigger');
    const valueEl = root.querySelector('.custom-select-value');
    const menu = root.querySelector('.custom-select-menu');
    const visibleOptions = Array.from(select.options).filter((option) => !option.hidden && !option.disabled);
    const selectedOption = visibleOptions.find((option) => option.value === value) || Array.from(select.options).find((option) => option.value === value);
    const selectedLabel = selectedOption?.textContent?.trim() || '';

    root.classList.toggle('is-open', !!isOpen);
    if (trigger) {
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
    if (menu) {
      menu.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      menu.innerHTML = visibleOptions.map((option) => {
        const selected = option.value === value;
        return `
          <button
            type="button"
            class="custom-select-option${selected ? ' is-selected' : ''}"
            data-action="select-custom-option"
            data-field="${escapeHtml(field)}"
            data-value="${escapeHtml(option.value)}"
            role="option"
            aria-selected="${selected ? 'true' : 'false'}"
          >
            <span class="custom-select-option-label">${escapeHtml(option.textContent.trim())}</span>
            <span class="custom-select-option-mark" aria-hidden="true">${selected ? '当前' : ''}</span>
          </button>
        `;
      }).join('');
    }
    if (valueEl) {
      valueEl.textContent = selectedLabel;
    }
  }

  function renderSelection(state, viewModel) {
    el.roleModeBadge.textContent = viewModel.roleModeLabel;
    el.selectedCount.textContent = `已选 ${viewModel.selectedCount} 项`;

    if (!viewModel.selectedLabels.length) {
      el.selectedSummary.className = 'selected-summary';
      el.selectedSummary.innerHTML = '<div class="selected-summary-track">尚未选择标签。</div>';
    } else {
      el.selectedSummary.className = 'selected-summary is-filled';
      el.selectedSummary.innerHTML = `<div class="selected-summary-track">${viewModel.selectedLabels
        .map((label) => `<span class="summary-tag">${escapeHtml(label)}</span>`)
        .join('')}</div>`;
    }

    syncSelectedSummaryOverflow(viewModel.selectedLabels, viewModel.isMobileLayout);

    const nextSchemaKey = buildTagSchemaKey(state.taxonomy);
    if (tagSchemaKey !== nextSchemaKey || !el.tagGroups.children.length) {
      tagSchemaKey = nextSchemaKey;
      el.tagGroups.innerHTML = renderTagGroupStructure(state.taxonomy);
    }

    syncTagSelectionState(state.selected);
  }

  function buildTagSchemaKey(taxonomy) {
    return Object.entries(taxonomy)
      .map(([category, items]) => `${category}:${items.map((item) => `${item.key}:${item.label}`).join(',')}`)
      .join('|');
  }

  function renderTagGroupStructure(taxonomy) {
    return Object.entries(taxonomy).map(([category, items]) => `
      <section class="tag-group" data-category="${escapeHtml(category)}" data-total="${items.length}">
        <div class="tag-group-head">
          <h3 class="tag-group-title">${escapeHtml(profileCategoryToCN(category))}</h3>
          <span class="tag-group-count">0 / ${items.length}</span>
        </div>
        <div class="tag-list">
          ${items.map((item) => `
            <button
              type="button"
              class="tag-chip"
              data-action="toggle-tag"
              data-category="${escapeHtml(category)}"
              data-key="${escapeHtml(item.key)}"
              aria-pressed="false"
            >
              ${escapeHtml(item.label)}
            </button>
          `).join('')}
        </div>
      </section>
    `).join('');
  }

  function syncStepTabIndicator() {
    if (!el.stepTabsWrap || !el.stepTabIndicator || isMobileLayout()) return;
    const activeTab = el.stepTabsWrap.querySelector('.step-tab.is-active');
    if (!activeTab) return;
    el.stepTabIndicator.style.width = `${activeTab.offsetWidth}px`;
    el.stepTabIndicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
  }

  function syncSelectedSummaryOverflow(selectedLabels, isMobileLayoutView) {
    const root = el.selectedSummary;
    if (!root) return;

    const nextSignature = selectedLabels.join('|');
    const isOverflowing = !!isMobileLayoutView && root.scrollHeight > root.clientHeight + 2;
    root.classList.toggle('is-overflowing', isOverflowing);

    if (!isOverflowing) {
      summaryScrollSignature = nextSignature;
      root.scrollTop = 0;
      clearTimeout(summaryScrollTimer);
      return;
    }

    if (nextSignature === summaryScrollSignature) return;
    summaryScrollSignature = nextSignature;
    clearTimeout(summaryScrollTimer);

    summaryScrollTimer = window.setTimeout(() => {
      window.requestAnimationFrame(() => {
        const maxScrollTop = Math.max(0, root.scrollHeight - root.clientHeight);
        root.scrollTo({ top: maxScrollTop, behavior: 'smooth' });
      });
    }, 40);
  }

  function syncTagSelectionState(selected) {
    const selectedMap = Object.entries(selected || {}).reduce((acc, [category, values]) => {
      acc[category] = new Set(values || []);
      return acc;
    }, {});

    el.tagGroups.querySelectorAll('.tag-group').forEach((group) => {
      const category = group.dataset.category || '';
      const selectedSet = selectedMap[category] || new Set();
      let selectedCount = 0;

      group.querySelectorAll('.tag-chip').forEach((chip) => {
        const isSelected = selectedSet.has(chip.dataset.key);
        chip.classList.toggle('is-selected', isSelected);
        chip.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        if (isSelected) selectedCount += 1;
      });

      const countEl = group.querySelector('.tag-group-count');
      const totalCount = Number(group.dataset.total || group.querySelectorAll('.tag-chip').length);
      if (countEl) {
        countEl.textContent = `${selectedCount} / ${totalCount}`;
      }
    });
  }

  function renderResult(state, viewModel) {
    if (!viewModel.isMobileLayout && state.step !== 2) {
      return;
    }

    syncMobileResultDrawer(state, viewModel);

    if (!state.draft) {
      el.resultView.className = 'result-view empty';
      el.resultView.textContent = '生成后在这里查看结果。';
      return;
    }

    const renderSentence = (entry) => {
      const tags = Array.isArray(entry.tags) && entry.tags.length
        ? entry.tags
        : fallbackTags(entry.slot);
      return `<span role="button" tabindex="0" class="result-sentence" data-action="open-inspector" data-tags="${escapeHtml(JSON.stringify(tags))}">${escapeHtml(entry.text)}</span>`;
    };

    const resultBase = state.draftState?.base || state.base || {};
    const bodyTyping = state.ui.bodyTyping || { active: false, text: '' };
    const renderLine = (entries) => `<div class="result-line">${entries.map((entry) => renderSentence(entry)).join('')}</div>`;
    const basicInfoRows = [
      { label: '圈名', value: resultBase.circleName?.trim() || '' },
      { label: '年龄', value: resultBase.age ? `${resultBase.age} 岁` : '' },
      { label: '属性', value: resultBase.selfRole || '' },
      { label: '坐标', value: resultBase.location?.trim() || '' }
    ].filter((item) => item.value);
    const targetLine = resultBase.targetRole
      ? `
        <div class="result-meta-focus">
          <span class="result-meta-key">想找：</span>
          <span class="result-meta-target">${escapeHtml(resultBase.targetRole)}</span>
        </div>
      `
      : '';

    const headerSection = (basicInfoRows.length || targetLine) ? `
      <section class="result-section">
        <div class="result-section-label">基本信息</div>
        <div class="result-meta">
          <div class="result-meta-grid">
            ${basicInfoRows.map((item) => `
              <div class="result-meta-item">
                <span class="result-meta-key">${escapeHtml(item.label)}：</span>
                <span class="result-meta-value">${escapeHtml(item.value)}</span>
              </div>
            `).join('')}
          </div>
          ${targetLine}
        </div>
      </section>
    ` : '';

    const bodySection = (state.draft.openingLine || state.draft.bodySentences.length || state.draft.closingLine) ? `
      <section class="result-section">
        <div class="result-section-label">简介正文</div>
        <div class="result-block">
          ${bodyTyping.active
            ? `<div class="result-typewriter">${escapeHtml(bodyTyping.text)}<span class="result-typewriter-cursor">_</span></div>`
            : `
              ${state.draft.openingLine ? renderLine([state.draft.openingLine]) : ''}
              ${state.draft.bodySentences.length ? `<div class="result-flow">${state.draft.bodySentences.map((entry) => renderSentence(entry)).join('')}</div>` : ''}
              ${state.draft.closingLine ? renderLine([state.draft.closingLine]) : ''}
            `}
        </div>
      </section>
    ` : '';

    const contactSection = state.draft.contactLine ? `
      <section class="result-section">
        <div class="result-section-label">联系方式</div>
        <div class="result-block">
          ${renderLine([state.draft.contactLine])}
        </div>
      </section>
    ` : '';

    el.resultView.className = 'result-view';
    el.resultView.innerHTML = `${headerSection}${bodySection}${contactSection}`;
  }

  function fallbackTags(slot) {
    const map = {
      opening: ['开场白'],
      closing: ['结尾'],
      contact: ['联系方式'],
      free: ['补充描述']
    };
    return map[slot] || ['开场白'];
  }

  function renderButtons(state, viewModel) {
    const lengthLabel = LENGTH_LEVEL_LABELS[state.base.lengthLevel] || LENGTH_LEVEL_LABELS.medium;
    const regenerateLocked = !!state.ui.actionLocks?.regenerate;
    const copyLocked = !!state.ui.actionLocks?.copy;
    const regenerateChecked = !!state.ui.actionChecks?.regenerate;
    const copyChecked = !!state.ui.actionChecks?.copy;

    setButtonState(el.step1NextBtn, {
      disabled: !viewModel.validation.complete || viewModel.isBusy,
      loading: false
    });

    setButtonState(el.generateBtn, {
      disabled: !viewModel.canGenerate,
      loading: state.ui.loadingAction === 'generate'
    });

    setButtonState(el.mobileRegenBtn, {
      disabled: !viewModel.canRegenerate || regenerateLocked,
      loading: state.ui.loadingAction === 'regenerate'
    });
    syncIconButton(el.mobileRegenBtn, regenerateChecked ? '#icon-check2' : '#icon-arrow-clockwise', regenerateChecked);

    setButtonState(el.mobileResultCopyBtn, {
      disabled: !viewModel.canCopy || copyLocked,
      loading: state.ui.loadingAction === 'copy'
    });
    syncIconButton(el.mobileResultCopyBtn, copyChecked ? '#icon-check2' : '#icon-clipboard2', copyChecked);

    setButtonState(el.lengthCycleBtn, {
      disabled: !viewModel.canRegenerate,
      loading: state.ui.loadingAction === 'cycle-length'
    });
    if (el.lengthCycleBtn) {
      el.lengthCycleBtn.textContent = lengthLabel;
      el.lengthCycleBtn.setAttribute('aria-label', `切换简介长度，当前${lengthLabel}`);
      el.lengthCycleBtn.title = `切换简介长度，当前${lengthLabel}`;
    }

    setButtonState(el.mobileEditBtn, {
      disabled: !state.draft,
      loading: false
    });

    setButtonState(el.mobileOpenContentBtn, {
      disabled: !state.draft || viewModel.isTyping,
      loading: false
    });

    setButtonState(el.mobileSaveImageBtn, {
      disabled: !viewModel.canCopy || viewModel.isTyping,
      loading: state.ui.loadingAction === 'save-image'
    });
  }

  function syncMobileResultDrawer(state, viewModel) {
    if (!el.mobileResultDrawer || !el.mobileResultToolbar) return;

    const hasDraft = !!state.draft;
    const isMobile = viewModel.isMobileLayout;
    const isVisible = isMobile && hasDraft && !!state.ui.mobileResultDrawerVisible;
    const isOpen = !!state.ui.mobileResultDrawerOpen;

    el.mobileResultDrawer.hidden = !hasDraft;
    el.mobileResultDrawer.classList.toggle('is-mobile', isMobile);
    el.mobileResultDrawer.classList.toggle('is-visible', isVisible);
    el.mobileResultDrawer.classList.toggle('is-open', isOpen);
    el.mobileResultDrawer.setAttribute('aria-hidden', isMobile ? (isVisible ? 'false' : 'true') : 'false');
    el.mobileResultToolbar.hidden = false;

    if (el.mobileResultDrawerToggle) {
      el.mobileResultDrawerToggle.hidden = !isMobile;
      el.mobileResultDrawerToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      el.mobileResultDrawerToggle.setAttribute('aria-label', isOpen ? '收起结果工具' : '展开结果工具');
      el.mobileResultDrawerToggle.title = isOpen ? '收起结果工具' : '展开结果工具';
      const useEl = el.mobileResultDrawerToggle.querySelector('use');
      if (useEl) {
        useEl.setAttribute('href', isOpen ? '#icon-chevron-right' : '#icon-chevron-left');
      }
    }
  }

  function syncIconButton(button, iconRef, confirmed) {
    if (button) {
      button.dataset.confirmed = confirmed ? 'true' : 'false';
    }
    const useEl = button?.querySelector('use');
    if (!useEl || !iconRef) return;
    useEl.setAttribute('href', iconRef);
  }

  function renderInspector(state, viewModel) {
    const isOpen = viewModel.isMobileLayout && state.ui.inspector.open;
    const inspectorText = state.ui.inspector.text || '点按结果里的句子，这里会显示原句。';
    const tags = Array.isArray(state.ui.inspector.tags) ? state.ui.inspector.tags : [];

    el.mobileInspectorBackdrop.classList.toggle('is-open', isOpen);
    el.mobileInspectorSheet.classList.toggle('is-open', isOpen);
    el.mobileInspectorBackdrop.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    el.mobileInspectorSheet.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    doc.body.classList.toggle('has-mobile-inspector', isOpen);

    el.mobileInspectorText.textContent = inspectorText;
    el.mobileInspectorTags.innerHTML = tags.length
      ? tags.map((tag) => `<span class="mobile-inspector-tag">${escapeHtml(tag)}</span>`).join('')
      : '<span class="mobile-inspector-empty">暂无标签来源。</span>';
  }

  function renderToasts(state) {
    el.toastStack.innerHTML = state.ui.toasts.map((toast) => `
      <div class="toast" data-tone="${escapeHtml(toast.tone)}">${escapeHtml(toast.message)}</div>
    `).join('');
  }

  function isMobileLayout() {
    return mobileMediaQuery.matches;
  }

  return {
    el,
    render,
    isMobileLayout
  };
}
