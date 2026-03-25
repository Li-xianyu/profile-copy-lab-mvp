import { buildPreviewPayload, downloadPreviewImage } from './preview.js';
import { cloneSelected, flattenSelected, getCompatibleTargetRole, getRoleSuffix, snapshotDraftState } from './state.js';
import { savePreviewPayload } from './session.js';

const LENGTH_LEVEL_ORDER = ['short', 'medium', 'long'];
const ACTION_FEEDBACK_MS = 3000;
const ACTION_LOCK_MS = 3000;
const TYPEWRITER_DURATION_MS = 3000;

export function createController(deps) {
  const { store: appStore, ui: uiManager, generator: profileGenerator, roleOptions: allRoles } = deps;
  const hoverMediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  const mobileMediaQuery = window.matchMedia('(max-width: 720px)');
  const hoverOpenDelay = 70;
  const hoverCloseDelay = 120;
  let pinnedSentence = null;
  let hoveredSentence = null;
  let hoverOpenTimer = 0;
  let hoverCloseTimer = 0;
  let lastPointerPoint = null;
  let lastPinnedPoint = null;
  let regenerateFeedbackTimer = 0;
  let regenerateLockTimer = 0;
  let copyFeedbackTimer = 0;
  let copyLockTimer = 0;
  let bodyTypingFrame = 0;
  let mobileResultDrawerFrame = 0;

  function init() {
    bindEvents();
    appStore.subscribe((state) => {
      uiManager.render(state, buildViewModel(state));
      scheduleMobileResultDrawerVisibilityCheck();
    });
  }

  function bindEvents() {
    document.addEventListener('click', (event) => {
      const actionEl = event.target.closest('[data-action]');
      if (actionEl) {
        const action = actionEl.dataset.action;
        if (action === 'goto-step') return navigateToStep(Number(actionEl.dataset.step || 0));
        if (action === 'next-step') return navigateToStep(appStore.getState().step + 1);
        if (action === 'prev-step') return navigateToStep(appStore.getState().step - 1);
        if (action === 'toggle-tag') return toggleTag(actionEl.dataset.category, actionEl.dataset.key);
        if (action === 'generate') return runGeneration(true, 'generate');
        if (action === 'regenerate') return runGeneration(false, 'regenerate');
        if (action === 'copy-result') return copyResult();
        if (action === 'toggle-mobile-result-drawer') return toggleMobileResultDrawer();
        if (action === 'toggle-custom-select') return toggleCustomSelect(actionEl.dataset.select);
        if (action === 'select-custom-option') return selectCustomOption(actionEl.dataset.field, actionEl.dataset.value);
        if (action === 'cycle-length-level') return cycleLengthLevel();
        if (action === 'open-inspector') return handleSentenceClick(actionEl, event);
        if (action === 'close-inspector') return closeInspector();
        if (action === 'enter-edit-mode') return enterEditMode();
        if (action === 'open-content-page') return openContentPage();
        if (action === 'save-preview-image') return savePreviewImage();
      }

      if (!event.target.closest('.result-sentence') && !event.target.closest('.floating-tag-bubble')) {
        pinnedSentence = null;
        lastPinnedPoint = null;
        closeBubble();
      }

      if (!event.target.closest('.custom-select')) {
        closeCustomSelect();
      }
    });

    document.addEventListener('input', (event) => {
      const field = event.target.dataset.field;
      if (!field) return;
      handleFieldChange(field, event.target.value, event.target);
    });

    document.addEventListener('change', (event) => {
      const field = event.target.dataset.field;
      if (!field) return;
      handleFieldChange(field, event.target.value, event.target);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (appStore.getState().ui.customSelectOpen) {
        closeCustomSelect();
        return;
      }
      if (isMobileLayout() && appStore.getState().ui.inspector.open) {
        closeInspector();
        return;
      }
      if (pinnedSentence || uiManager.el.resultView.querySelector('.result-sentence.is-active')) {
        pinnedSentence = null;
        lastPinnedPoint = null;
        closeBubble();
      }
    });

    uiManager.el.resultView.addEventListener('mouseover', (event) => {
      if (!supportsDesktopHover()) return;
      const sentence = event.target.closest('.result-sentence');
      if (!sentence) return;
      lastPointerPoint = getEventPoint(event);
      scheduleHoverOpen(sentence, lastPointerPoint);
    });

    uiManager.el.resultView.addEventListener('mousemove', (event) => {
      if (!supportsDesktopHover()) return;
      const sentence = event.target.closest('.result-sentence');
      if (!sentence) return;
      lastPointerPoint = getEventPoint(event);
      if (!pinnedSentence && sentence.classList.contains('is-active')) {
        positionBubble(sentence, lastPointerPoint);
      }
    });

    uiManager.el.resultView.addEventListener('keydown', (event) => {
      const sentence = event.target.closest('.result-sentence');
      if (!sentence) return;
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      sentence.click();
    });

    uiManager.el.resultView.addEventListener('mouseout', (event) => {
      if (!supportsDesktopHover()) return;
      const sentence = event.target.closest('.result-sentence');
      if (!sentence) return;
      const related = event.relatedTarget;
      if (related && (sentence.contains(related) || uiManager.el.floatingTagBubble.contains(related))) return;
      scheduleHoverClose(sentence);
    });

    uiManager.el.floatingTagBubble.addEventListener('mouseenter', () => {
      if (!supportsDesktopHover()) return;
      clearTimeout(hoverCloseTimer);
    });

    uiManager.el.floatingTagBubble.addEventListener('mouseleave', () => {
      if (!supportsDesktopHover() || pinnedSentence) return;
      scheduleHoverClose(hoveredSentence);
    });

    const handleLayoutChange = () => {
      closeTransientUi();
      cancelBodyTyping();
      appStore.set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          customSelectOpen: '',
          inspector: createClosedInspectorState(state.ui.inspector)
        }
      }));
    };

    addMediaListener(hoverMediaQuery, handleLayoutChange);
    addMediaListener(mobileMediaQuery, handleLayoutChange);
    window.addEventListener('resize', repositionActiveBubble);
    window.addEventListener('scroll', repositionActiveBubble, true);
    window.addEventListener('resize', scheduleMobileResultDrawerVisibilityCheck);
    window.addEventListener('scroll', scheduleMobileResultDrawerVisibilityCheck, true);
    scheduleMobileResultDrawerVisibilityCheck();
  }

  function buildViewModel(state) {
    const validation = profileGenerator.validateStepOne(state.base);
    const selectedKeys = flattenSelected(state.selected);
    const byKey = profileGenerator.buildKeyIndex(state.taxonomy);
    const selectedLabels = selectedKeys.map((key) => byKey.get(key)?.label || key);
    const isBusy = !!state.ui.loadingAction;
    const isTyping = !!state.ui.bodyTyping?.active;
    const isMobile = isMobileLayout();
    const canGenerate = validation.complete && selectedLabels.length > 0 && !isBusy && !isTyping;
    const canRegenerate = validation.complete && selectedLabels.length > 0 && !isBusy && !isTyping;
    const canCopy = !!state.draft && state.draftStatus === 'ready' && !isBusy && !isTyping;

    return {
      validation,
      selectedLabels,
      selectedCount: selectedLabels.length,
      roleModeLabel: profileGenerator.roleModeToCN(state.roleMode),
      canOpenSteps: [true, validation.complete, !!state.draft],
      isBusy,
      isTyping,
      canGenerate,
      canCopy,
      canRegenerate,
      targetDisabledSuffix: getRoleSuffix(state.base.selfRole),
      isMobileLayout: isMobile
    };
  }

  function navigateToStep(targetStep) {
    const state = appStore.getState();
    const viewModel = buildViewModel(state);
    const step = Math.max(0, Math.min(2, targetStep));

    if (!viewModel.canOpenSteps[step]) {
      if (step === 1) {
        pushToast('请先完成基础信息。', 'warning');
      } else if (step === 2) {
        pushToast('请先生成结果。', 'warning');
      }
      return;
    }

    cancelBodyTyping();
    closeTransientUi();
    appStore.set((current) => ({
      ...current,
      step,
      ui: {
        ...current.ui,
        customSelectOpen: '',
        inspector: createClosedInspectorState(current.ui.inspector)
      }
    }));

    if (!isMobileLayout()) {
      scrollToTop();
    }
  }

  function handleFieldChange(field, value, sourceElement) {
    cancelBodyTyping();
    closeTransientUi();

    appStore.set((state) => {
      const nextBase = {
        ...state.base,
        [field]: field === 'age' ? String(value).trim() : value
      };

      let nextRoleMode = state.roleMode;
      let nextTaxonomy = state.taxonomy;
      let nextSelected = state.selected;

      if (field === 'selfRole') {
        nextRoleMode = profileGenerator.getRoleMode(value);
        nextTaxonomy = profileGenerator.getTaxonomyByRole(nextRoleMode);
        nextSelected = profileGenerator.pruneSelected(state.selected, nextTaxonomy);
        nextBase.targetRole = getCompatibleTargetRole(value, state.base.targetRole, allRoles);
      }

      if (field === 'targetRole') {
        nextBase.targetRole = getCompatibleTargetRole(nextBase.selfRole, value, allRoles);
      }

      nextBase.roleMode = nextRoleMode;

      return {
        ...state,
        base: nextBase,
        roleMode: nextRoleMode,
        taxonomy: nextTaxonomy,
        selected: nextSelected,
        draftStatus: markDraftStatus(state.draft),
        ui: {
          ...state.ui,
          customSelectOpen: '',
          inspector: createClosedInspectorState(state.ui.inspector)
        }
      };
    });

    if (sourceElement.dataset.autoRegenerate === 'true' && appStore.getState().draft) {
      runGeneration(false, 'regenerate');
    }
  }

  function toggleTag(category, key) {
    if (!category || !key) return;
    cancelBodyTyping();
    closeTransientUi();

    appStore.set((state) => {
      const current = state.selected[category] || [];
      const exists = current.includes(key);
      return {
        ...state,
        selected: {
          ...state.selected,
          [category]: exists ? current.filter((item) => item !== key) : [...current, key]
        },
        draftStatus: markDraftStatus(state.draft),
        ui: {
          ...state.ui,
          customSelectOpen: '',
          inspector: createClosedInspectorState(state.ui.inspector)
        }
      };
    });
  }

  function runGeneration(deterministic, loadingAction) {
    const state = appStore.getState();
    const viewModel = buildViewModel(state);
    if (loadingAction === 'regenerate' && state.ui.actionLocks?.regenerate) {
      return;
    }

    if (!viewModel.validation.complete) {
      pushToast('请先完成基础信息。', 'warning');
      navigateToStep(0);
      return;
    }

    if (!viewModel.selectedCount) {
      pushToast('请至少选择 1 个标签。', 'warning');
      navigateToStep(1);
      return;
    }

    cancelBodyTyping();
    closeTransientUi();
    appStore.set((current) => ({
      ...current,
      ui: {
        ...current.ui,
        customSelectOpen: '',
        loadingAction,
        inspector: createClosedInspectorState(current.ui.inspector)
      }
    }));

    window.setTimeout(() => {
      const current = appStore.getState();
      const draftInput = {
        base: { ...current.base },
        selected: cloneSelected(current.selected),
        taxonomy: current.taxonomy
      };
      const draft = profileGenerator.generateProfile(draftInput, deterministic);

      appStore.set((latest) => ({
        ...latest,
        step: 2,
        draft,
        draftState: snapshotDraftState(draftInput),
        draftStatus: 'ready',
        ui: {
          ...latest.ui,
          customSelectOpen: '',
          loadingAction: '',
          inspector: createClosedInspectorState(latest.ui.inspector)
        }
      }));

      if (loadingAction === 'regenerate') {
        triggerActionFeedback('regenerate');
        startBodyTyping(draft);
      } else if (loadingAction === 'cycle-length') {
        startBodyTyping(draft);
      }

      if (!isMobileLayout() && loadingAction === 'generate') {
        scrollToTop();
      }
    }, 260);
  }

  async function copyResult() {
    const state = appStore.getState();
    if (state.ui.actionLocks?.copy) {
      return;
    }
    if (!state.draft || state.draftStatus !== 'ready') {
      pushToast('请先生成最新结果。', 'warning');
      return;
    }

    appStore.set((current) => ({
      ...current,
      ui: {
        ...current.ui,
        loadingAction: 'copy'
      }
    }));

    try {
      await navigator.clipboard.writeText(state.draft.plainText.trim());
      triggerActionFeedback('copy');
    } catch (error) {
      pushToast('复制失败，请手动复制。', 'warning');
    } finally {
      appStore.set((current) => ({
        ...current,
        ui: {
          ...current.ui,
          loadingAction: ''
        }
      }));
    }
  }

  function triggerActionFeedback(action) {
    if (action === 'regenerate') {
      clearTimeout(regenerateFeedbackTimer);
      clearTimeout(regenerateLockTimer);
    }
    if (action === 'copy') {
      clearTimeout(copyFeedbackTimer);
      clearTimeout(copyLockTimer);
    }

    appStore.set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        actionLocks: {
          ...(state.ui.actionLocks || {}),
          [action]: true
        },
        actionChecks: {
          ...(state.ui.actionChecks || {}),
          [action]: true
        }
      }
    }));

    const clearCheck = () => {
      appStore.set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          actionChecks: {
            ...(state.ui.actionChecks || {}),
            [action]: false
          }
        }
      }));
    };

    const clearLock = () => {
      appStore.set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          actionLocks: {
            ...(state.ui.actionLocks || {}),
            [action]: false
          }
        }
      }));
    };

    if (action === 'regenerate') {
      regenerateFeedbackTimer = window.setTimeout(clearCheck, ACTION_FEEDBACK_MS);
      regenerateLockTimer = window.setTimeout(clearLock, ACTION_LOCK_MS);
    }

    if (action === 'copy') {
      copyFeedbackTimer = window.setTimeout(clearCheck, ACTION_FEEDBACK_MS);
      copyLockTimer = window.setTimeout(clearLock, ACTION_LOCK_MS);
    }
  }

  function toggleMobileResultDrawer() {
    const state = appStore.getState();
    if (!isMobileLayout() || !state.draft || !state.ui.mobileResultDrawerVisible) return;
    appStore.set((current) => ({
      ...current,
      ui: {
        ...current.ui,
        mobileResultDrawerOpen: !current.ui.mobileResultDrawerOpen
      }
    }));
  }

  function toggleCustomSelect(field) {
    if (!field || !uiManager.el.customSelects?.[field]) return;
    appStore.set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        customSelectOpen: state.ui.customSelectOpen === field ? '' : field
      }
    }));
  }

  function selectCustomOption(field, value) {
    const input = uiManager.el.fields[field];
    if (!field || !input) {
      closeCustomSelect();
      return;
    }

    if (input.value === value) {
      closeCustomSelect();
      return;
    }

    input.value = value;
    handleFieldChange(field, value, input);
  }

  function cycleLengthLevel() {
    const state = appStore.getState();
    if (!state.draft) {
      pushToast('请先生成结果。', 'warning');
      return;
    }

    closeTransientUi();
    appStore.set((current) => ({
      ...current,
      base: {
        ...current.base,
        lengthLevel: getNextLengthLevel(current.base.lengthLevel)
      },
      draftStatus: markDraftStatus(current.draft),
      ui: {
        ...current.ui,
        customSelectOpen: '',
        inspector: createClosedInspectorState(current.ui.inspector)
      }
    }));

    runGeneration(false, 'cycle-length');
  }

  function handleSentenceClick(sentence, event) {
    event.stopPropagation();
    clearHoverTimers();

    if (isMobileLayout()) {
      openInspector(sentence);
      return;
    }

    if (pinnedSentence === sentence) {
      pinnedSentence = null;
      lastPinnedPoint = null;
      closeBubble();
      return;
    }

    pinnedSentence = sentence;
    lastPinnedPoint = getEventPoint(event);
    openBubble(sentence, lastPinnedPoint);
  }

  function openInspector(sentence) {
    const text = sentence.textContent.trim();
    const tags = readSentenceTags(sentence);
    appStore.set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        inspector: {
          open: true,
          text,
          tags
        }
      }
    }));
  }

  function closeInspector() {
    const state = appStore.getState();
    if (!state.ui.inspector.open) return;
    appStore.set((current) => ({
      ...current,
      ui: {
        ...current.ui,
        inspector: createClosedInspectorState(current.ui.inspector)
      }
    }));
  }

  function enterEditMode() {
    const state = appStore.getState();
    if (!state.draft) return;
    cancelBodyTyping();
    if (isMobileLayout()) {
      appStore.set((current) => ({
        ...current,
        step: 1,
        ui: {
          ...current.ui,
          customSelectOpen: '',
          inspector: createClosedInspectorState(current.ui.inspector)
        }
      }));
      pushToast('上方信息和标签可继续编辑。', 'default');
      return;
    }
    navigateToStep(1);
  }

  function openContentPage() {
    const state = appStore.getState();
    const payload = buildPreviewPayload(state);
    if (!payload) {
      pushToast('请先生成结果。', 'warning');
      return;
    }
    savePreviewPayload(payload);
    window.location.href = './content.html';
  }

  async function savePreviewImage() {
    const state = appStore.getState();
    const payload = buildPreviewPayload(state);
    if (!payload) {
      pushToast('请先生成结果。', 'warning');
      return;
    }

    const shouldDownload = window.confirm('下载这张长图吗？');
    if (!shouldDownload) return;

    appStore.set((current) => ({
      ...current,
      ui: {
        ...current.ui,
        loadingAction: 'save-image'
      }
    }));

    try {
      savePreviewPayload(payload);
      const done = await downloadPreviewImage(payload);
      pushToast(done ? '已开始下载长图。' : '长图生成失败。', done ? 'success' : 'warning');
    } catch (error) {
      pushToast('长图生成失败。', 'warning');
    } finally {
      appStore.set((current) => ({
        ...current,
        ui: {
          ...current.ui,
          loadingAction: ''
        }
      }));
    }
  }

  function pushToast(message, tone) {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    appStore.set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        toasts: [...state.ui.toasts, { id, message, tone: tone || 'default' }]
      }
    }));

    window.setTimeout(() => {
      appStore.set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          toasts: state.ui.toasts.filter((toast) => toast.id !== id)
        }
      }));
    }, 2200);
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startBodyTyping(draft) {
    const fullText = buildBodyTypingText(draft);
    cancelAnimationFrame(bodyTypingFrame);

    if (!fullText) {
      cancelBodyTyping();
      return;
    }

    const startAt = performance.now();
    setBodyTypingState(true, '');

    const tick = (now) => {
      const progress = Math.min(1, (now - startAt) / TYPEWRITER_DURATION_MS);
      const nextCount = Math.max(1, Math.floor(fullText.length * easeTypewriter(progress)));
      setBodyTypingState(progress < 1, fullText.slice(0, nextCount));

      if (progress < 1) {
        bodyTypingFrame = window.requestAnimationFrame(tick);
        return;
      }

      setBodyTypingState(false, '');
    };

    bodyTypingFrame = window.requestAnimationFrame(tick);
  }

  function cancelBodyTyping() {
    cancelAnimationFrame(bodyTypingFrame);
    bodyTypingFrame = 0;
    const state = appStore.getState();
    if (!state.ui.bodyTyping?.active && !state.ui.bodyTyping?.text) return;
    setBodyTypingState(false, '');
  }

  function setBodyTypingState(active, text) {
    appStore.set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        bodyTyping: {
          active: !!active,
          text: text || ''
        }
      }
    }));
  }

  function buildBodyTypingText(draft) {
    const openingText = draft?.openingLine?.text || '';
    const bodyText = (draft?.bodySentences || []).map((entry) => entry.text || '').filter(Boolean).join('');
    const closingText = draft?.closingLine?.text || '';
    return [openingText, bodyText, closingText].filter(Boolean).join('\n');
  }

  function easeTypewriter(progress) {
    if (progress <= 0) return 0;
    if (progress >= 1) return 1;
    if (progress < 0.36) {
      return Math.pow(progress / 0.36, 0.72) * 0.28;
    }
    if (progress < 0.78) {
      return 0.28 + Math.pow((progress - 0.36) / 0.42, 1.18) * 0.5;
    }
    return 0.78 + Math.pow((progress - 0.78) / 0.22, 0.68) * 0.22;
  }

  function closeCustomSelect() {
    const state = appStore.getState();
    if (!state.ui.customSelectOpen) return;
    appStore.set((current) => ({
      ...current,
      ui: {
        ...current.ui,
        customSelectOpen: ''
      }
    }));
  }

  function getNextLengthLevel(lengthLevel) {
    const currentIndex = LENGTH_LEVEL_ORDER.indexOf(lengthLevel);
    if (currentIndex === -1) return 'medium';
    return LENGTH_LEVEL_ORDER[(currentIndex + 1) % LENGTH_LEVEL_ORDER.length];
  }

  function markDraftStatus(draft) {
    return draft ? 'stale' : 'idle';
  }

  function supportsDesktopHover() {
    return hoverMediaQuery.matches;
  }

  function isMobileLayout() {
    return mobileMediaQuery.matches;
  }

  function clearHoverTimers() {
    clearTimeout(hoverOpenTimer);
    clearTimeout(hoverCloseTimer);
  }

  function scheduleHoverOpen(sentence, point) {
    if (pinnedSentence === sentence) return;
    hoveredSentence = sentence;
    clearTimeout(hoverCloseTimer);
    clearTimeout(hoverOpenTimer);
    hoverOpenTimer = window.setTimeout(() => {
      if (!hoveredSentence || hoveredSentence !== sentence || pinnedSentence) return;
      openBubble(sentence, point || lastPointerPoint);
    }, hoverOpenDelay);
  }

  function scheduleHoverClose(sentence) {
    if (!sentence || pinnedSentence === sentence) return;
    clearTimeout(hoverOpenTimer);
    clearTimeout(hoverCloseTimer);
    hoverCloseTimer = window.setTimeout(() => {
      const active = uiManager.el.resultView.querySelector('.result-sentence.is-active');
      if (pinnedSentence || (hoveredSentence && hoveredSentence !== sentence)) return;
      if (active === sentence) closeBubble();
    }, hoverCloseDelay);
  }

  function openBubble(sentence, point) {
    closeBubble();
    sentence.classList.add('is-active');
    const tags = readSentenceTags(sentence);
    uiManager.el.floatingTagBubble.textContent = tags.join(' / ');
    uiManager.el.floatingTagBubble.classList.add('visible');
    positionBubble(sentence, point);
  }

  function closeBubble() {
    uiManager.el.resultView.querySelectorAll('.result-sentence.is-active').forEach((node) => {
      node.classList.remove('is-active');
    });
    uiManager.el.floatingTagBubble.classList.remove('visible', 'arrow-top', 'arrow-bottom');
  }

  function positionBubble(sentence, point) {
    const bubble = uiManager.el.floatingTagBubble;
    const rect = sentence.getBoundingClientRect();
    const bubbleRect = bubble.getBoundingClientRect();
    const gap = 10;
    const anchorX = point?.x ?? (rect.left + rect.width / 2);
    let left = anchorX + window.scrollX + 10;
    let top = rect.bottom + window.scrollY + gap;
    let placement = 'bottom';

    const maxLeft = window.scrollX + document.documentElement.clientWidth - bubbleRect.width - 12;
    if (left > maxLeft) left = Math.max(window.scrollX + 12, maxLeft);

    const maxTop = window.scrollY + document.documentElement.clientHeight - bubbleRect.height - 12;
    if (top > maxTop) {
      top = rect.top + window.scrollY - bubbleRect.height - gap;
      placement = 'top';
    }
    if (top < window.scrollY + 12) {
      top = window.scrollY + 12;
    }

    bubble.classList.remove('arrow-top', 'arrow-bottom');
    bubble.classList.add(placement === 'top' ? 'arrow-bottom' : 'arrow-top');
    bubble.style.left = `${left}px`;
    bubble.style.top = `${top}px`;
  }

  function repositionActiveBubble() {
    if (!supportsDesktopHover()) return;
    const active = uiManager.el.resultView.querySelector('.result-sentence.is-active');
    if (active) {
      positionBubble(active, pinnedSentence ? lastPinnedPoint : lastPointerPoint);
    }
  }

  function readSentenceTags(sentence) {
    try {
      const tags = JSON.parse(sentence.dataset.tags || '[]');
      return Array.isArray(tags) && tags.length ? tags : [profileGenerator.guessSentenceTag(sentence.textContent.trim())];
    } catch (error) {
      return [profileGenerator.guessSentenceTag(sentence.textContent.trim())];
    }
  }

  function getEventPoint(event) {
    if (typeof event.clientX !== 'number' || typeof event.clientY !== 'number') return null;
    return {
      x: event.clientX,
      y: event.clientY
    };
  }

  function createClosedInspectorState(inspector) {
    return {
      ...(inspector || {}),
      open: false,
      text: '',
      tags: []
    };
  }

  function closeTransientUi() {
    hoveredSentence = null;
    pinnedSentence = null;
    lastPointerPoint = null;
    lastPinnedPoint = null;
    clearHoverTimers();
    closeBubble();
  }

  function scheduleMobileResultDrawerVisibilityCheck() {
    cancelAnimationFrame(mobileResultDrawerFrame);
    mobileResultDrawerFrame = window.requestAnimationFrame(updateMobileResultDrawerVisibility);
  }

  function updateMobileResultDrawerVisibility() {
    mobileResultDrawerFrame = 0;
    const state = appStore.getState();
    const panel = uiManager.el.resultPanel;
    const shouldVisible = !!(
      isMobileLayout() &&
      state.draft &&
      panel &&
      !panel.hidden &&
      isElementInViewport(panel, 50, 28)
    );

    if (
      !!state.ui.mobileResultDrawerVisible === shouldVisible &&
      (shouldVisible || !state.ui.mobileResultDrawerOpen)
    ) {
      return;
    }

    appStore.set((current) => ({
      ...current,
      ui: {
        ...current.ui,
        mobileResultDrawerVisible: shouldVisible,
        mobileResultDrawerOpen: shouldVisible ? current.ui.mobileResultDrawerOpen : false
      }
    }));
  }

  function isElementInViewport(element, topInset = 0, bottomInset = 0) {
    if (!element) return false;
    const rect = element.getBoundingClientRect();
    const viewportTop = topInset;
    const viewportBottom = window.innerHeight - bottomInset;
    return rect.bottom > viewportTop && rect.top < viewportBottom;
  }

  function addMediaListener(query, listener) {
    if (typeof query.addEventListener === 'function') {
      query.addEventListener('change', listener);
      return;
    }
    query.addListener(listener);
  }

  return {
    init
  };
}
