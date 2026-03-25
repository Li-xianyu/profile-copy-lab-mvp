export const BUILDER_STATE_KEY = 'profile-copy-lab.builder-state';
export const PREVIEW_PAYLOAD_KEY = 'profile-copy-lab.preview-payload';

function getStorage() {
  try {
    return window.sessionStorage;
  } catch (error) {
    return null;
  }
}

export function saveBuilderState(state) {
  const storage = getStorage();
  if (!storage) return;
  const snapshot = {
    step: Number.isFinite(state?.step) ? state.step : 0,
    base: state?.base || null,
    selected: state?.selected || null,
    draft: state?.draft || null,
    draftState: state?.draftState || null,
    draftStatus: state?.draftStatus || 'idle'
  };
  storage.setItem(BUILDER_STATE_KEY, JSON.stringify(snapshot));
}

export function loadBuilderState() {
  const storage = getStorage();
  if (!storage) return null;
  const raw = storage.getItem(BUILDER_STATE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
}

export function savePreviewPayload(payload) {
  const storage = getStorage();
  if (!storage) return;
  if (!payload) {
    storage.removeItem(PREVIEW_PAYLOAD_KEY);
    return;
  }
  storage.setItem(PREVIEW_PAYLOAD_KEY, JSON.stringify(payload));
}

export function loadPreviewPayload() {
  const storage = getStorage();
  if (!storage) return null;
  const raw = storage.getItem(PREVIEW_PAYLOAD_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
}
