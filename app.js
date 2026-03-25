import { createController } from './src/controller.js';
import { createProfileGenerator } from './src/generator.js';
import { buildPreviewPayload } from './src/preview.js';
import { loadBuilderState, saveBuilderState, savePreviewPayload } from './src/session.js';
import { createStore, createEmptySelected, getCompatibleTargetRole } from './src/state.js';
import { createUIManager } from './src/ui.js';

const corpus = window.PROFILE_CORPUS;

if (!corpus || (!corpus.taxonomy_sets && !corpus.taxonomy)) {
  alert('语料加载失败，未找到可用 taxonomy 数据。');
} else if (document.getElementById('builderView')) {
  const roleOptions = ['男z', '男b', '男双', '女z', '女b', '女双'];
  const initialBase = {
    circleName: '',
    age: '',
    location: '',
    selfRole: '男z',
    targetRole: '女z',
    contactInfo: '',
    freeInput: '',
    lengthLevel: 'medium'
  };

  const generator = createProfileGenerator(corpus);
  const initialState = createInitialState({ generator, roleOptions, initialBase });
  const store = createStore(initialState);
  const ui = createUIManager(document);
  const controller = createController({
    store,
    ui,
    generator,
    roleOptions
  });

  store.subscribe((state) => {
    saveBuilderState(state);
    savePreviewPayload(buildPreviewPayload(state));
  });

  controller.init();
}

function createInitialState({ generator, roleOptions, initialBase }) {
  const snapshot = loadBuilderState();
  const baseSource = snapshot?.base || initialBase;
  const roleMode = generator.getRoleMode(baseSource.selfRole || initialBase.selfRole);
  const taxonomy = generator.getTaxonomyByRole(roleMode);
  const selected = generator.pruneSelected(snapshot?.selected || createEmptySelected(taxonomy), taxonomy);
  const base = {
    ...initialBase,
    ...baseSource,
    targetRole: getCompatibleTargetRole(baseSource.selfRole || initialBase.selfRole, baseSource.targetRole || initialBase.targetRole, roleOptions),
    roleMode
  };

  return {
    view: 'builder',
    step: snapshot?.draft ? 2 : Math.max(0, Math.min(2, Number(snapshot?.step || 0))),
    base,
    roleMode,
    taxonomy,
    selected,
    draft: snapshot?.draft || null,
    draftState: snapshot?.draftState || null,
    draftStatus: snapshot?.draft ? snapshot?.draftStatus || 'ready' : 'idle',
    ui: {
      loadingAction: '',
      customSelectOpen: '',
      actionLocks: {
        regenerate: false,
        copy: false
      },
      actionChecks: {
        regenerate: false,
        copy: false
      },
      bodyTyping: {
        active: false,
        text: ''
      },
      mobileResultDrawerOpen: false,
      mobileResultDrawerVisible: false,
      toasts: [],
      inspector: {
        open: false,
        text: '',
        tags: []
      }
    }
  };
}
