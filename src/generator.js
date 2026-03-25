import { createEmptySelected, flattenSelected } from './state.js';

export function createProfileGenerator(corpusData) {
  const slotToCategory = {
    personality: 'personality',
    habit: 'habits',
    hobby: 'hobbies',
    interaction: 'interaction_style',
    state: 'state'
  };

  const defaultCategoryOrder = ['personality', 'habits', 'hobbies', 'interaction_style', 'state'];

  function getRoleMode(role) {
    if (!role) return 'passive';
    if (role.endsWith('z')) return 'active';
    if (role.endsWith('b')) return 'passive';
    return 'dual';
  }

  function roleModeToCN(mode) {
    const map = {
      active: '主动模式',
      passive: '被动模式',
      dual: '双属性模式'
    };
    return map[mode] || mode;
  }

  function getTaxonomyByRole(mode) {
    if (corpusData.taxonomy_sets) {
      const passive = corpusData.taxonomy_sets.passive || {};
      const active = corpusData.taxonomy_sets.active || {};
      if (mode === 'active') return active;
      if (mode === 'passive') return passive;
      return mergeTaxonomy(passive, active);
    }
    return corpusData.taxonomy || {};
  }

  function mergeTaxonomy(passive, active) {
    const categories = ['personality', 'habits', 'hobbies', 'interaction_style', 'state'];
    const merged = {};
    categories.forEach((category) => {
      merged[category] = [...(passive[category] || []), ...(active[category] || [])];
    });
    return merged;
  }

  function buildKeyIndex(taxonomy) {
    const map = new Map();
    Object.entries(taxonomy).forEach(([category, items]) => {
      items.forEach((item) => {
        map.set(item.key, { ...item, category });
      });
    });
    return map;
  }

  function pruneSelected(selected, taxonomy) {
    const byKey = buildKeyIndex(taxonomy);
    const nextSelected = createEmptySelected(taxonomy);
    Object.keys(nextSelected).forEach((category) => {
      nextSelected[category] = (selected[category] || []).filter((key) => byKey.has(key));
    });
    return nextSelected;
  }

  function validateStepOne(base) {
    const errors = [];
    const minAge = corpusData.safety_rules?.min_age || 18;
    const maxAge = corpusData.safety_rules?.max_age || 60;
    const ageValue = Number(base.age);

    if (!base.circleName.trim()) {
      errors.push('请填写圈名。');
    }
    if (!base.age) {
      errors.push(`请填写年龄，范围 ${minAge}-${maxAge} 岁。`);
    } else if (!Number.isFinite(ageValue) || ageValue < minAge || ageValue > maxAge) {
      errors.push(`年龄需在 ${minAge}-${maxAge} 岁之间。`);
    }
    if (!base.location.trim()) {
      errors.push('请填写所在地。');
    }

    return {
      complete: errors.length === 0,
      errors
    };
  }

  function generateProfile(runtimeState, deterministic) {
    const taxonomy = runtimeState.taxonomy || getTaxonomyByRole(runtimeState.base.roleMode);
    const byKey = buildKeyIndex(taxonomy);
    const safeAge = clampAge(runtimeState.base.age);
    const categoryPriority = buildCategoryPriority(byKey);
    const selectedKeys = sortSelectedKeys(flattenSelected(runtimeState.selected).filter(Boolean), byKey, categoryPriority);
    const headerLines = buildHeaderLines(runtimeState.base, safeAge);
    const openingLine = createStructuralLine('opening', runtimeState.base.lengthLevel, runtimeState.base.roleMode, deterministic);
    const closingLine = createStructuralLine('closing', runtimeState.base.lengthLevel, runtimeState.base.roleMode, deterministic);
    const usedTexts = new Set();
    const bodyContext = {
      lengthLevel: runtimeState.base.lengthLevel,
      deterministic,
      bodySize: selectedKeys.length,
      position: 0,
      previousLeadKind: '',
      previousLeadSignature: '',
      previousLeadHead: '',
      previousSlot: ''
    };

    const bodyParts = [];
    selectedKeys.forEach((key) => {
      const entry = pickSentenceForKey(
        key,
        runtimeState.base.roleMode,
        runtimeState.base.lengthLevel,
        deterministic,
        taxonomy,
        byKey,
        usedTexts,
        bodyContext
      );
      if (!entry) return;
      bodyParts.push(entry);
      usedTexts.add(normalizeSentenceText(entry.text));
      const lead = classifyLead(entry.text);
      bodyContext.previousLeadKind = lead.kind;
      bodyContext.previousLeadSignature = lead.signature;
      bodyContext.previousLeadHead = lead.head;
      bodyContext.previousSlot = normalizeComposeSlot(entry.slot || '');
      bodyContext.position += 1;
    });

    if (runtimeState.base.freeInput) {
      bodyParts.push({
        text: `补充描述：${sanitizeFreeInput(runtimeState.base.freeInput)}`,
        tags: ['补充描述'],
        slot: 'free'
      });
    }

    const contactLine = runtimeState.base.contactInfo ? {
      text: `联系方式：${sanitizeContact(runtimeState.base.contactInfo)}`,
      tags: ['联系方式'],
      slot: 'contact'
    } : null;

    const bodySentences = polishBodySentences(finalizeBody(bodyParts), runtimeState.base.lengthLevel, deterministic);
    const plainText = buildPlainText(headerLines, openingLine, bodySentences, closingLine, contactLine);

    return {
      headerLines,
      openingLine,
      bodySentences,
      closingLine,
      contactLine,
      plainText
    };
  }

  function buildCategoryPriority(byKey) {
    const priority = new Map();
    const order = Array.isArray(corpusData.compose_rules?.slot_order) && corpusData.compose_rules.slot_order.length
      ? corpusData.compose_rules.slot_order
      : ['opening', 'personality', 'habit', 'hobby', 'interaction', 'state', 'closing'];
    let index = 0;

    order.forEach((slot) => {
      const category = slotToCategory[slot];
      if (!category || priority.has(category)) return;
      priority.set(category, index++);
    });

    Array.from(byKey.values()).forEach((item) => {
      if (!priority.has(item.category)) {
        priority.set(item.category, index++);
      }
    });

    defaultCategoryOrder.forEach((category) => {
      if (!priority.has(category)) {
        priority.set(category, index++);
      }
    });

    return priority;
  }

  function sortSelectedKeys(keys, byKey, categoryPriority) {
    return Array.from(new Set(keys)).sort((left, right) => {
      const leftMeta = byKey.get(left);
      const rightMeta = byKey.get(right);
      const leftRank = categoryPriority.get(leftMeta?.category || '') ?? 999;
      const rightRank = categoryPriority.get(rightMeta?.category || '') ?? 999;
      if (leftRank !== rightRank) return leftRank - rightRank;
      const weightDiff = (rightMeta?.weight || 0) - (leftMeta?.weight || 0);
      if (Math.abs(weightDiff) > 0.0001) return weightDiff;
      return (leftMeta?.label || left).localeCompare(rightMeta?.label || right, 'zh-CN');
    });
  }

  function createStructuralLine(slot, lengthLevel, roleMode, deterministic) {
    const structuralPool = (corpusData.snippet_pool || []).filter((snippet) => {
      return snippet.enabled && snippet.slot === slot && matchRoleScope(snippet, roleMode);
    });

    let pool = structuralPool.filter((snippet) => snippet.length === lengthLevel);
    if (!pool.length) pool = structuralPool;

    if (pool.length) {
      const candidates = pool
        .map((item) => ({
          item,
          score: item.quality_score || 0
        }))
        .sort((left, right) => right.score - left.score);

      const chosen = chooseCandidate(candidates, false, new Set());
      if (chosen) {
        return {
          text: normalizeSentenceText(applyReplacement(chosen.item.text)),
          tags: [getSlotDisplayTag(slot)],
          slot
        };
      }
    }

    const defaults = {
      opening: { text: '这段简介会尽量把我本人讲明白。', tags: ['开场白'], slot: 'opening' },
      closing: { text: '如果这些内容和你的期待接近，可以继续认识。', tags: ['结尾'], slot: 'closing' }
    };
    return defaults[slot] || null;
  }

  function pickSentenceForKey(tagKey, roleMode, lengthLevel, deterministic, taxonomy, byKey, usedTexts, bodyContext) {
    const source = byKey.get(tagKey);
    if (!source) return null;

    let pool = (corpusData.snippet_pool || []).filter((snippet) => {
      return snippet.enabled && snippet.slot && matchRoleScope(snippet, roleMode) && (snippet.trait_tags || []).includes(tagKey);
    });

    const lengthMatched = pool.filter((snippet) => snippet.length === lengthLevel);
    if (lengthMatched.length) pool = lengthMatched;

    const candidates = pool
      .map((item) => ({
        item,
        score: scoreCandidate(item, tagKey, bodyContext)
      }))
      .sort((left, right) => right.score - left.score);

    const chosen = chooseCandidate(candidates, deterministic, usedTexts);
    if (chosen) {
      return toSentenceEntry(chosen.item, [tagKey], source.label || tagKey, byKey);
    }

    const example = taxonomy[source.category || '']?.find((item) => item.key === tagKey)?.example_phrases?.[0];
    if (example) {
      return {
        text: normalizeSentenceText(applyReplacement(example)),
        tags: [source.label || tagKey],
        slot: source.category || tagKey,
        traitKeys: [tagKey]
      };
    }

    return {
      text: source.label || tagKey,
      tags: [source.label || tagKey],
      slot: source.category || tagKey,
      traitKeys: [tagKey]
    };
  }

  function scoreCandidate(item, tagKey, bodyContext) {
    const lead = classifyLead(item.text);
    const overlap = (item.trait_tags || []).includes(tagKey) ? 1 : 0;
    let score = (item.quality_score || 0) + overlap * 0.35 + scoreLeadNaturalness(item.text, bodyContext);

    if (bodyContext.position === 0) {
      if (lead.kind === 'self') score -= bodyContext.bodySize > 1 ? 0.18 : 0.04;
      if (lead.kind === 'transition') score -= 0.12;
      if (lead.kind === 'context') score += 0.08;
    } else {
      if (lead.kind === 'self') score -= bodyContext.lengthLevel === 'short' ? 0.22 : 0.14;
      if (lead.kind === 'transition') score += 0.08;
      if (lead.kind === 'context') score += 0.14;
      if (bodyContext.previousLeadKind && lead.kind === bodyContext.previousLeadKind) score -= 0.12;
      if (bodyContext.previousLeadHead && lead.head === bodyContext.previousLeadHead) score -= 0.08;
      if (bodyContext.previousSlot && bodyContext.previousSlot === normalizeComposeSlot(item.slot)) score -= 0.02;
    }

    if (bodyContext.lengthLevel === 'short' && item.text.length > 24) score -= 0.05;
    if (bodyContext.lengthLevel === 'medium' && item.text.length > 42) score -= 0.03;
    return score;
  }

  function scoreLeadNaturalness(text, bodyContext) {
    const value = normalizeSentenceText(text);
    if (!value) return 0;

    let score = 0;
    if (bodyContext.position > 0 && hasStableLead(value)) score += 0.08;
    if (bodyContext.position > 0 && startsWithSelfLead(value)) score -= 0.06;
    if (bodyContext.position > 1 && /^(我会|我比较|我很|我不|我属于|我平时|我日常)/.test(value)) score -= 0.05;
    if (bodyContext.lengthLevel === 'long' && value.includes('；')) score += 0.02;
    return score;
  }

  function chooseCandidate(candidates, deterministic, usedTexts) {
    if (!candidates.length) return null;
    const available = candidates.filter((candidate) => !usedTexts.has(normalizeSentenceText(candidate.item.text)));
    const pool = available.length ? available : candidates;
    if (deterministic) return pool[0] || null;
    const top = pool.slice(0, Math.min(5, pool.length));
    if (top.length === 1) return top[0] || null;

    const floorScore = top[top.length - 1]?.score || 0;
    const weights = top.map((candidate, index) => {
      const normalized = Math.max(0.04, candidate.score - floorScore + 0.18);
      return normalized * (1 - index * 0.04);
    });
    const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
    let cursor = Math.random() * totalWeight;

    for (let i = 0; i < top.length; i++) {
      cursor -= weights[i];
      if (cursor <= 0) {
        return top[i] || pool[0] || null;
      }
    }

    return top[top.length - 1] || pool[0] || null;
  }

  function matchRoleScope(item, roleMode) {
    const scope = item.role_scope || 'all';
    if (scope === 'all') return true;
    if (roleMode === 'dual') return scope === 'active' || scope === 'passive';
    return scope === roleMode;
  }

  function toSentenceEntry(item, preferredKeys, fallbackLabel, byKey) {
    const keys = preferredKeys?.length ? preferredKeys : (item.trait_tags || []);
    const tags = keys.length
      ? keys.map((key) => byKey.get(key)?.label || key)
      : (fallbackLabel ? [fallbackLabel] : []);
    return {
      text: item.text,
      tags,
      slot: item.slot || '',
      traitKeys: keys
    };
  }

  function buildHeaderLines(base, age) {
    const lines = [];
    if (base.circleName) {
      lines.push({ text: base.circleName.trim(), tags: ['圈名'] });
    }

    const second = [];
    if (age) second.push(`${age}岁`);
    if (base.location) second.push(sanitizeLocation(base.location));
    if (base.selfRole) second.push(base.selfRole);
    if (second.length) {
      lines.push({ text: `${second.join('，')}，`, tags: ['基础信息'] });
    }
    if (base.targetRole) {
      lines.push({ text: `想找${base.targetRole}。`, tags: ['目标对象'] });
    }
    return lines;
  }

  function createFallbackSentence(tagKey, taxonomy, byKey) {
    const meta = byKey.get(tagKey);
    const categoryItems = taxonomy[meta?.category || ''] || [];
    const example = categoryItems.find((item) => item.key === tagKey)?.example_phrases?.[0];
    if (example) {
      return {
        text: normalizeSentenceText(applyReplacement(example)),
        tags: [meta?.label || tagKey],
        slot: meta?.category || tagKey,
        traitKeys: [tagKey]
      };
    }
    return {
      text: meta?.label || tagKey,
      tags: [meta?.label || tagKey],
      slot: meta?.category || tagKey,
      traitKeys: [tagKey]
    };
  }

  function resolveConflicts(keys, byKey) {
    const selected = new Set(keys);
    keys.forEach((key) => {
      const item = byKey.get(key);
      if (!item?.conflicts) return;
      item.conflicts.forEach((conflictKey) => {
        if (!selected.has(conflictKey)) return;
        const conflictItem = byKey.get(conflictKey);
        if ((item.weight || 0) >= (conflictItem?.weight || 0)) {
          selected.delete(conflictKey);
        } else {
          selected.delete(key);
        }
      });
    });
    return Array.from(selected);
  }

  function getSlotDisplayTag(slot) {
    const map = {
      opening: '开场白',
      closing: '结尾',
      free: '补充描述',
      contact: '联系方式'
    };
    return map[slot] || '';
  }

  function finalizeBody(parts) {
    return parts.map((part) => ({
      text: normalizeSentenceText(applyReplacement(part?.text || '')),
      tags: dedupeTags(part?.tags || []),
      slot: part?.slot || '',
      traitKeys: dedupeTags(part?.traitKeys || [])
    }));
  }

  function polishBodySentences(sentences, lengthLevel, deterministic) {
    const polished = [];
    const context = {
      lengthLevel: lengthLevel || 'medium',
      deterministic: deterministic !== false,
      total: sentences.length,
      position: 0,
      previousLeadKind: '',
      previousLeadSignature: '',
      previousLeadHead: '',
      previousSlot: ''
    };

    sentences.forEach((entry) => {
      const normalizedSlot = normalizeComposeSlot(entry.slot || '');
      const sourceText = normalizeSentenceText(entry.text);
      const polishedText = shouldRewriteSentenceLead(sourceText, normalizedSlot, context)
        ? rewriteSentenceLead(sourceText, normalizedSlot, context)
        : sourceText;
      const normalized = normalizeSentenceText(polishSentenceSurface(polishedText, normalizedSlot));
      polished.push({
        ...entry,
        text: normalized
      });

      const lead = classifyLead(normalized);
      context.previousLeadKind = lead.kind;
      context.previousLeadSignature = lead.signature;
      context.previousLeadHead = lead.head;
      context.previousSlot = normalizedSlot;
      context.position += 1;
    });

    return applyCategoryEndingPunctuation(polished);
  }

  function shouldRewriteSentenceLead(text, slot, context) {
    const value = normalizeSentenceText(text);
    if (!value) return false;

    const lead = classifyLead(value);
    const normalizedSlot = normalizeComposeSlot(slot);
    const directSelf = startsWithSelfLead(value);
    const repeatedKind = !!context.previousLeadKind && lead.kind === context.previousLeadKind;
    const repeatedHead = !!context.previousLeadHead && lead.head === context.previousLeadHead;
    const repeatedSlot = !!context.previousSlot && normalizedSlot === context.previousSlot;
    const genericSelfLead = /^我(?:平时|日常|有时候|有时|偶尔|也会|也|还会|会|比较|属于|其实是|本身是|整体是|性格偏|有点|很|不太|不是|不算|不|喜欢)/.test(value);

    if (context.position === 0) {
      return /^我(?:平时|日常)/.test(value);
    }

    if (hasStableLead(value)) {
      return false;
    }

    if (genericSelfLead) {
      return true;
    }

    if (directSelf && (repeatedKind || repeatedHead || repeatedSlot)) {
      return true;
    }

    return false;
  }

  function rewriteSentenceLead(text, slot, context) {
    const normalizedSlot = normalizeComposeSlot(slot);
    let next = normalizeSentenceText(text);
    const rules = [
      { pattern: /^我平时还算挺/, variants: ['平时还算挺', '日常里还算挺'] },
      { pattern: /^我平时比较/, variants: ['平时比较', '日常里比较'] },
      { pattern: /^我平时会比较/, variants: ['平时会比较', '日常里会比较'] },
      { pattern: /^我平时会/, variants: ['平时会', '日常里会'] },
      { pattern: /^我平时/, variants: ['平时', '日常里'] },
      { pattern: /^我日常/, variants: ['日常里', '平时'] },
      { pattern: /^我有时候/, variants: ['有时候', '偶尔', '时不时'] },
      { pattern: /^我有时/, variants: ['有时', '偶尔', '时不时'] },
      { pattern: /^我偶尔/, variants: ['偶尔', '有时', '时不时'] },
      { pattern: /^我也会/, variants: context.position >= 2 ? ['另外也会', '也会'] : ['也会'] },
      { pattern: /^我也/, variants: context.position >= 2 ? ['另外也', '也'] : ['也'] },
      { pattern: /^我还会/, variants: context.position >= 2 ? ['另外还会', '还会'] : ['还会'] },
      { pattern: /^我会比较看重/, variants: normalizedSlot === 'state' ? ['比较看重', '更看重'] : ['会比较看重', '比较看重'] },
      { pattern: /^我会比较需要/, variants: ['比较需要', '会比较需要'] },
      { pattern: /^我会比较/, variants: ['会比较', '比较', '通常比较'] },
      { pattern: /^我会更偏向/, variants: ['更偏向', '会更偏向'] },
      { pattern: /^我会有点/, variants: ['会有点', '有点'] },
      { pattern: /^我会/, variants: ['会', '通常会', '很多时候会'] },
      { pattern: /^我比较/, variants: ['比较', '通常比较'] },
      { pattern: /^我属于/, variants: ['属于', '算是'] },
      { pattern: /^我其实是/, variants: ['其实是', '本身是', '整体上是'] },
      { pattern: /^我本身是/, variants: ['本身是', '整体上是'] },
      { pattern: /^我整体是/, variants: ['整体是', '整体上是', '算是'] },
      { pattern: /^我性格偏/, variants: ['性格偏', '整体偏', '大致偏'] },
      { pattern: /^我有点/, variants: ['有点', '稍微有点', '会有点'] },
      { pattern: /^我很/, variants: ['很', '也很'] },
      { pattern: /^我不太/, variants: ['不太', '也不太'] },
      { pattern: /^我不是特别/, variants: ['不太', '并不太', '其实不太'] },
      { pattern: /^我不是那种/, variants: ['并不是那种', '不属于那种', '不是那种'] },
      { pattern: /^我不是完全/, variants: ['并不是完全', '不算完全', '其实也不是完全'] },
      { pattern: /^我不是/, variants: ['并不是', '不是', '其实不是'] },
      { pattern: /^我不算/, variants: ['不算', '倒不算', '其实不算'] },
      { pattern: /^我不/, variants: ['不', '通常不', '也不'] },
      { pattern: /^我喜欢/, variants: normalizedSlot === 'hobbies' ? ['喜欢', '平时喜欢'] : ['喜欢', '比较喜欢', '更喜欢'] },
      { pattern: /^我的/, variants: [''] },
      { pattern: /^我/, variants: [''] }
    ];

    for (const rule of rules) {
      if (!rule.pattern.test(next)) continue;
      const replacement = chooseVariant(rule.variants, context, `${normalizedSlot}|${rule.pattern}|${next}`);
      next = next.replace(rule.pattern, replacement);
      break;
    }

    return normalizeSentenceText(repairCrossSlotLead(next, normalizedSlot));
  }

  function polishSentenceSurface(text, slot) {
    const normalizedSlot = normalizeComposeSlot(slot);
    let next = normalizeSentenceText(text);

    const replacements = [
      [/^(平时|日常里|日常中|空闲时|空闲的时候|空下来时|私下里)也会/, '$1会'],
      [/^(平时|日常里|日常中|空闲时|空闲的时候|空下来时|私下里)也/, '$1'],
      [/^也会/, '会'],
      [/^也比较/, '比较'],
      [/^也很/, '很'],
      [/^也不/, '不'],
      [/^还会/, '会'],
      [/^做事会比较讲/, '做事比较讲']
    ];

    replacements.forEach(([pattern, replacement]) => {
      next = next.replace(pattern, replacement);
    });

    if (normalizedSlot === 'hobbies') {
      next = next.replace(/^(平时|日常里|日常中)有(健身或运动习惯|一些运动或健身习惯|一点运动习惯|运动习惯)/, '$1会保持$2');
    }

    return normalizeSentenceText(next);
  }

  function applyCategoryEndingPunctuation(sentences) {
    return sentences.map((entry, index) => {
      const currentSlot = normalizeComposeSlot(entry.slot || '');
      const nextSlot = normalizeComposeSlot(sentences[index + 1]?.slot || '');
      const punctuation = currentSlot && currentSlot === nextSlot ? '，' : '。';
      return {
        ...entry,
        text: setSentenceTerminalPunctuation(entry.text, punctuation)
      };
    });
  }

  function setSentenceTerminalPunctuation(text, punctuation) {
    const value = normalizeSentenceText(text);
    if (!value) return '';
    if (/[，。！？；;、]$/.test(value)) {
      return value.replace(/[，。！？；;、]+$/, punctuation);
    }
    return `${value}${punctuation}`;
  }

  function startsWithSelfLead(text) {
    return normalizeSentenceText(text).startsWith('我');
  }

  function hasStableLead(text) {
    const value = normalizeSentenceText(text);
    if (!value) return false;
    const prefixes = [
      '平时', '日常里', '日常中', '空下来时', '空闲时', '空闲的时候', '私下里',
      '相处里', '在互动上', '聊天时', '状态上', '现阶段', '目前',
      '有时候', '有时', '偶尔', '作息', '习惯', '做事', '消息',
      '熟悉之后', '刚认识的时候', '另外', '同时', '此外'
    ];
    return prefixes.some((prefix) => value.startsWith(prefix));
  }

  function buildSlotLeadVariants(slot, suffix, extra = []) {
    const prefixes = getSlotPrefixes(slot);
    return [
      ...prefixes.map((prefix) => `${prefix}${suffix}`),
      ...extra
    ];
  }

  function buildSlotPrefixVariants(slot, extra = []) {
    return [
      ...getSlotPrefixes(slot),
      ...extra
    ];
  }

  function normalizeComposeSlot(slot) {
    const map = {
      personality: 'personality',
      habit: 'habits',
      habits: 'habits',
      hobby: 'hobbies',
      hobbies: 'hobbies',
      interaction: 'interaction_style',
      interaction_style: 'interaction_style',
      state: 'state'
    };
    return map[slot] || slot || '';
  }

  function getSlotPrefixes(slot) {
    const normalizedSlot = normalizeComposeSlot(slot);
    const map = {
      personality: ['整体上', '性格上', '从性格上看'],
      habits: ['平时', '日常里', '日常中'],
      hobbies: ['平时', '空下来时', '私下里'],
      interaction_style: ['相处里', '在互动上', '聊天时'],
      state: ['状态上', '整体上', '现阶段']
    };
    return map[normalizedSlot] || ['整体上'];
  }

  function repairCrossSlotLead(text, slot) {
    const normalizedSlot = normalizeComposeSlot(slot);
    const value = normalizeSentenceText(text);
    if (!value || normalizedSlot === 'habits' || !value.startsWith('作息上')) {
      return value;
    }

    const prefix = getSafeLeadPrefix(normalizedSlot);
    const replacements = [
      ['作息上会比较', `${prefix}会比较`],
      ['作息上会更偏向', `${prefix}会更偏向`],
      ['作息上会有点', `${prefix}会有点`],
      ['作息上会', `${prefix}会`],
      ['作息上比较', `${prefix}比较`],
      ['作息上不太', `${prefix}不太`],
      ['作息上不算', `${prefix}不算`],
      ['作息上不是', `${prefix}不是`],
      ['作息上不', `${prefix}不`],
      ['作息上很', `${prefix}很`],
      ['作息上有点', `${prefix}有点`],
      ['作息上喜欢', `${prefix}喜欢`],
      ['作息上属于', `${prefix}属于`],
      ['作息上', prefix]
    ];

    for (const [source, target] of replacements) {
      if (value.startsWith(source)) {
        return normalizeSentenceText(value.replace(source, target));
      }
    }

    return value;
  }

  function getSafeLeadPrefix(slot) {
    const map = {
      personality: '整体上',
      hobbies: '平时',
      interaction_style: '相处里',
      state: '状态上'
    };
    return map[normalizeComposeSlot(slot)] || '平时';
  }

  function chooseVariant(options, context, seedText) {
    const unique = Array.from(new Set((options || []).filter(Boolean)));
    if (!unique.length) return '';
    const ordered = context.deterministic ? rotateBySeed(unique, seedText) : shuffleList(unique);
    const preferred = ordered.find((variant) => !sameLeadSignature(variant, context.previousLeadSignature) && !sameLeadHead(variant, context.previousLeadHead));
    return preferred || ordered[0] || '';
  }

  function sameLeadSignature(left, right) {
    if (!left || !right) return false;
    return left.startsWith(right) || right.startsWith(left);
  }

  function sameLeadHead(left, right) {
    if (!left || !right) return false;
    return leadHead(left) === right || leadHead(right) === left || leadHead(left) === leadHead(right);
  }

  function rotateBySeed(list, seedText) {
    const next = [...list];
    if (next.length <= 1) return next;
    const offset = hashString(seedText) % next.length;
    return next.slice(offset).concat(next.slice(0, offset));
  }

  function classifyLead(text) {
    const value = normalizeSentenceText(text);
    const groups = [
      { kind: 'transition', prefixes: ['另外也会', '另外也', '另外还会', '另外', '同时也会', '同时也', '同时还会', '同时', '此外', '补充一点', '再补充一点', '换句话说', '顺带', '也会', '也比较', '也不', '也很', '还会', '还挺'] },
      { kind: 'habit', prefixes: ['平时还算挺', '平时会比较', '平时比较', '平时会', '平时', '日常里', '日常中'] },
      { kind: 'hobby', prefixes: ['空下来时', '私下里', '兴趣上'] },
      { kind: 'interaction', prefixes: ['相处里', '在互动上', '聊天时'] },
      { kind: 'personality', prefixes: ['性格上', '整体上', '从性格上看'] },
      { kind: 'state', prefixes: ['状态上', '现阶段', '目前', '整体状态上'] },
      { kind: 'self', prefixes: ['我'] }
    ];

    for (const group of groups) {
      for (const prefix of group.prefixes) {
        if (value.startsWith(prefix)) {
          return { kind: group.kind, signature: prefix, head: leadHead(prefix) };
        }
      }
    }

    return { kind: 'other', signature: value.slice(0, 4), head: leadHead(value) };
  }

  function leadHead(text) {
    const value = normalizeSentenceText(text);
    if (!value) return '';
    const prefixes = [
      '另外也会', '另外也', '另外还会', '另外', '同时也会', '同时也', '同时还会', '同时',
      '此外', '补充一点', '再补充一点', '换句话说', '顺带', '也会', '也比较', '也不', '也很', '还会', '还挺',
      '平时还算挺', '平时会比较', '平时比较', '平时会', '平时', '日常里', '日常中',
      '空下来时', '私下里', '兴趣上', '相处里', '在互动上', '聊天时',
      '性格上', '整体上', '从性格上看', '状态上', '现阶段', '目前', '整体状态上',
      '我'
    ];

    for (const prefix of prefixes) {
      if (value.startsWith(prefix)) {
        return prefix.slice(0, 2);
      }
    }

    return value.slice(0, 2);
  }

  function dedupeTags(tags) {
    return Array.from(new Set((tags || []).filter(Boolean)));
  }

  function clampAge(age) {
    if (!age) return 0;
    const min = corpusData.safety_rules?.min_age || 18;
    const max = corpusData.safety_rules?.max_age || 60;
    return Math.max(min, Math.min(max, Number(age)));
  }

  function normalizeSentenceText(text) {
    return (text || '')
      .replace(/[\r\n]+/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/\s+([，。！？；：、])/g, '$1')
      .trim();
  }

  function sanitizeFreeInput(input) {
    let text = (input || '').trim();
    if (!text) return '';
    const blockWords = corpusData.safety_rules?.block_keywords || [];
    blockWords.forEach((word) => {
      const re = new RegExp(word, 'gi');
      text = text.replace(re, '');
    });
    text = text.replace(/[0-9]{5,}/g, '');
    text = text.replace(/\s+/g, ' ').trim();
    return text;
  }

  function sanitizeContact(input) {
    return (input || '').replace(/\s+/g, ' ').trim();
  }

  function sanitizeLocation(input) {
    return (input || '').replace(/\s+/g, ' ').trim();
  }

  function applyReplacement(text) {
    let next = text;
    const map = corpusData.safety_rules?.replace_keywords || {};
    Object.entries(map).forEach(([from, to]) => {
      const re = new RegExp(from, 'g');
      next = next.replace(re, to);
    });
    return next;
  }

  function shuffleList(list) {
    const next = [...list];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    return next;
  }

  function hashString(text) {
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = ((hash << 5) - hash + text.charCodeAt(i)) | 0;
    }
    return Math.abs(hash);
  }

  function buildPlainText(headerLines, openingLine, bodySentences, closingLine, contactLine) {
    const headerText = headerLines.map((line) => line.text).join('\n');
    const openingText = openingLine?.text || '';
    const bodyText = bodySentences.map((line) => line.text).join('');
    const closingText = closingLine?.text || '';
    const contactText = contactLine?.text || '';
    const content = [openingText, bodyText, closingText].filter(Boolean).join('\n');
    const headerBlock = headerText ? `${headerText}\n\n` : '';
    const contactBlock = contactText ? `\n\n${contactText}` : '';
    return `${headerBlock}${content}${contactBlock}`.trim();
  }

  function guessSentenceTag(text) {
    const value = normalizeSentenceText(text);
    if (value.startsWith('联系方式：')) return '联系方式';
    if (value.startsWith('补充描述：')) return '补充描述';
    if (value.startsWith('想找')) return '目标对象';
    return '开场白';
  }

  return {
    getRoleMode,
    roleModeToCN,
    getTaxonomyByRole,
    buildKeyIndex,
    pruneSelected,
    validateStepOne,
    generateProfile,
    resolveConflicts,
    getSlotDisplayTag,
    guessSentenceTag,
    createFallbackSentence,
    flattenDraftEntries(draft) {
      if (!draft) return [];
      return [
        ...draft.headerLines,
        ...(draft.openingLine ? [draft.openingLine] : []),
        ...draft.bodySentences,
        ...(draft.closingLine ? [draft.closingLine] : []),
        ...(draft.contactLine ? [draft.contactLine] : [])
      ];
    }
  };
}
