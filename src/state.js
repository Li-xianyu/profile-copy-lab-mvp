export function createStore(initialState) {
  let state = initialState;
  const listeners = new Set();

  function getState() {
    return state;
  }

  function set(updater) {
    state = typeof updater === 'function' ? updater(state) : updater;
    listeners.forEach((listener) => listener(state));
  }

  function subscribe(listener) {
    listeners.add(listener);
    listener(state);
    return () => listeners.delete(listener);
  }

  return {
    getState,
    set,
    subscribe
  };
}

export function createEmptySelected(taxonomy) {
  return Object.keys(taxonomy).reduce((acc, key) => {
    acc[key] = [];
    return acc;
  }, {});
}

export function cloneSelected(selected) {
  return Object.entries(selected).reduce((acc, [key, values]) => {
    acc[key] = [...values];
    return acc;
  }, {});
}

export function snapshotDraftState(input) {
  return {
    base: { ...input.base },
    selected: cloneSelected(input.selected)
  };
}

export function getCompatibleTargetRole(selfRole, currentTargetRole, roles) {
  const selfSuffix = getRoleSuffix(selfRole);
  if (currentTargetRole && getRoleSuffix(currentTargetRole) !== selfSuffix) {
    return currentTargetRole;
  }
  return roles.find((role) => getRoleSuffix(role) !== selfSuffix) || roles[0];
}

export function getRoleSuffix(role) {
  return (role || '').slice(-1);
}

export function flattenSelected(selected) {
  return Object.values(selected || {}).flat();
}