window.__ModuleLoader__.load({
  id: '@local/dsh-tudou-sidebar',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'tudouSidebar';
    const TAB_KIND = 'tudou-skills';
    const TAB_ID = '@local/dsh-tudou-sidebar';
    const NODE_ID = 'tudou-skill';

    const ITEMS = [
      { n: 1, name: 'potato-router', section: 'clarity' },
      { n: 2, name: 'potato-interview', section: 'clarity' },
      { n: 3, name: 'potato-reframe', section: 'clarity' },
      { n: 4, name: 'potato-sharpen', section: 'clarity' },
      { n: 5, name: 'potato-restate', section: 'clarity' },
      { n: 6, name: 'potato-project-goals', section: 'decide' },
      { n: 7, name: 'potato-design-principles', section: 'decide' },
      { n: 8, name: 'potato-empirical-research', section: 'decide' },
      { n: 9, name: 'potato-delusional', section: 'decide' },
      { n: 10, name: 'potato-no-patch', section: 'check' },
      { n: 11, name: 'potato-simplify', section: 'check' },
      { n: 12, name: 'potato-verify', section: 'check' },
      { n: 13, name: 'potato-plain-first', section: 'automate' },
      { n: 14, name: 'potato-blindspots', section: 'automate' },
      { n: 15, name: 'potato-no-prose', section: 'automate' },
      { n: 16, name: 'potato-save-skill', section: 'automate' },
    ];
    const SECTION_ORDER = ['clarity', 'decide', 'check', 'automate'];

    const zh = {
      tab: { title: '技能' },
      guide: {
        title: '土豆姐技能',
        desc: '在右侧栏列出 16 个中文技能；点一个，再输入任务。',
      },
      hint: '点一个技能，再在输入框写任务并发送。技能会显示成中文标签，不用记英文名。',
      sections: {
        clarity: '需求没说清',
        decide: '需要做决定',
        check: '已经动手，检查结果',
        automate: '交给 AI / 复用',
      },
      skill: {
        '1': { label: '不知道该用哪个', desc: '让 router 结合你的项目，推荐一个适合当前阶段的技能。' },
        '2': { label: '想法说不清', desc: '反向采访，一次问一个问题，把需求问清楚。' },
        '3': { label: '叫不出专业名词', desc: '先补 8–12 个术语，再用术语重写需求。' },
        '4': { label: '回答总是泛泛而谈', desc: '按领域专家会做的事把要求做深。' },
        '5': { label: '交代流程怕跑偏', desc: '先复述理解，确认后再动手。' },
        '6': { label: '项目怎样算成功', desc: '明确项目目标和可观察的成功条件。' },
        '7': { label: '取舍总是纠结', desc: '从已有决策中提炼长期设计原则。' },
        '8': { label: '新需求值不值得做', desc: '用项目原则和实际证据检验。' },
        '9': { label: '方案太保守', desc: '目标放大一个数量级，配硬约束和验收标准。' },
        '10': { label: '反复加例外', desc: '找根因，拒绝创可贴式修补。' },
        '11': { label: '方案越来越复杂', desc: '主动做减法，删掉不必要的复杂度。' },
        '12': { label: '交付后要验收', desc: '对照原要求，逐条找复查证据。' },
        '13': { label: '还没跑通先试试', desc: '用现有工具先用笨办法跑通一次。' },
        '14': { label: '准备长期交给 AI', desc: '一次一问，补齐判断依据、授权和验收边界。' },
        '15': { label: '规则文档越写越长', desc: '能机械化的约束变成检查，删掉没用的文字。' },
        '16': { label: '流程跑顺想复用', desc: '把刚才的流程存成标准 SKILL.md。' },
      },
      footer: { label: '技能', title: '打开土豆姐技能侧边栏' },
    };

    const en = {
      tab: { title: 'Skills' },
      guide: {
        title: 'Tudou skills',
        desc: 'A 16-skill Chinese picker in the right sidebar; pick one, then type your task.',
      },
      hint: 'Pick a skill, then type your task in the composer and send. The chosen skill appears as a Chinese chip.',
      sections: {
        clarity: 'Clarify the request',
        decide: 'Make a decision',
        check: 'Check the result',
        automate: 'Delegate / reuse',
      },
      skill: {
        '1': { label: 'Not sure which skill', desc: 'Let the router recommend a suitable skill for the current stage.' },
        '2': { label: 'Idea still vague', desc: 'Let AI interview you one question at a time to clarify the request.' },
        '3': { label: 'Can not name the right terms', desc: 'Add 8–12 expert terms, then rewrite the request with them.' },
        '4': { label: 'Answers feel generic', desc: 'Deepen the request to what a domain expert would actually do.' },
        '5': { label: 'Worried the work will drift', desc: 'Restate the understanding, confirm it, then start.' },
        '6': { label: 'How do we measure success?', desc: 'Define project goals and observable success conditions.' },
        '7': { label: 'Trade-offs keep stalling', desc: 'Extract durable design principles from existing decisions.' },
        '8': { label: 'Is this worth doing?', desc: 'Test the idea against the project principles and evidence.' },
        '9': { label: 'The plan is too conservative', desc: 'Aim an order of magnitude higher, with hard constraints and acceptance criteria.' },
        '10': { label: 'Exceptions keep piling up', desc: 'Find the root cause instead of adding another patch.' },
        '11': { label: 'The plan keeps growing', desc: 'Cut unnecessary complexity and keep the essential value.' },
        '12': { label: 'Ready to verify the delivery', desc: 'Check every original requirement with reviewable evidence.' },
        '13': { label: 'Not proven yet', desc: 'Use the simplest available path to prove it works once.' },
        '14': { label: 'Handing it to AI long-term', desc: 'Ask one question at a time to surface missing judgment, authority and acceptance.' },
        '15': { label: 'Rules docs keep growing', desc: 'Turn enforceable constraints into checks and remove dead prose.' },
        '16': { label: 'A working flow is ready to reuse', desc: 'Save the flow as a standard SKILL.md.' },
      },
      footer: { label: 'Skills', title: 'Open the Tudou skill sidebar' },
    };

    const STYLE = `
.tudou-skills-root { height: 100%; overflow-y: auto; padding: 16px 12px 28px; box-sizing: border-box; color: var(--dsw-alias-label-primary); }
.tudou-skills-hint { margin: 0 2px 12px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.5; }
.tudou-skills-section { margin: 14px 0 6px; padding: 0 4px; color: var(--dsw-alias-label-secondary); font-size: 11px; font-weight: 600; letter-spacing: .02em; }
.tudou-skills-item { display: flex; gap: 8px; width: 100%; box-sizing: border-box; margin: 2px 0; padding: 8px 9px; border: 1px solid transparent; border-radius: 8px; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.tudou-skills-item:hover { background: var(--dsw-alias-bg-layer-1); }
.tudou-skills-item.selected { background: var(--dsw-alias-bg-layer-1); border-color: var(--dsw-alias-brand-primary); }
.tudou-skills-item:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.tudou-skills-index { flex: none; width: 18px; padding-top: 1px; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 1.45; }
.tudou-skills-copy { display: flex; flex-direction: column; min-width: 0; }
.tudou-skills-label { font-size: 13px; font-weight: 500; line-height: 1.45; }
.tudou-skills-desc { margin-top: 2px; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 1.45; }
.tudou-footer { display: inline-flex; align-items: center; gap: 8px; box-sizing: border-box; padding: 6px 10px; border: 1px solid transparent; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 13px; line-height: 20px; cursor: pointer; text-align: left; }
.tudou-footer:hover { background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); }
.tudou-footer:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.tudou-footer-label { white-space: nowrap; }
.tudou-chip { display: inline; margin: 0 2px; color: var(--dsw-alias-brand-primary); font-weight: 500; white-space: inherit; overflow-wrap: anywhere; }
`;

    const MARKER_SOURCE = String.raw`(?<!\S)\/tudou[ \t]+(1[0-6]|[1-9])(?!\S)`;

    function markerRegex() {
      return new RegExp(MARKER_SOURCE, 'g');
    }

    function lastMarkerNumber(text) {
      if (typeof text !== 'string' || text.length === 0) return undefined;
      const re = markerRegex();
      let last;
      let match;
      while ((match = re.exec(text)) !== null) last = Number(match[1]);
      return last;
    }

    function fallbackTranslate(key) {
      let current = zh;
      for (const part of String(key).split('.')) {
        if (current === null || typeof current !== 'object') return key;
        current = current[part];
      }
      return typeof current === 'string' ? current : key;
    }

    function translateFrom(props) {
      return typeof props.t === 'function' ? props.t : fallbackTranslate;
    }

    function Icon(props) {
      const size = props && props.size ? props.size : 16;
      return h('svg', {
        viewBox: '0 0 24 24', width: size, height: size, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round',
        strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false',
      },
      h('path', { d: 'M4 6h10' }),
      h('path', { d: 'M4 12h7' }),
      h('path', { d: 'M4 18h10' }),
      h('path', { d: 'M18 5l1.2 2.8L22 9l-2.8 1.2L18 13l-1.2-2.8L14 9l2.8-1.2L18 5z' }));
    }

    function TabTitle(props) {
      const t = translateFrom(props);
      return h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '6px' } },
        h(Icon, { size: 15 }), t('tab.title'));
    }

    function SkillChip(props) {
      const t = translateFrom(props);
      const n = props.node && props.node.data ? Number(props.node.data.n) : undefined;
      const label = Number.isInteger(n) ? t(`skill.${n}.label`) : props.raw;
      return h('span', {
        className: 'tudou-chip',
        title: props.raw,
        'data-ref-chip': 'tudou-skill',
      }, label);
    }

    return {
      inject: ['slots', 'sidebarRight', 'sidebarRightTabs', 'uiConversation', 'locale', 'sessions'],
      apply(ctx) {
        const t = ctx.locale.bind(NS);

        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'tudou-sidebar: locale');

        ctx.effect(() => ctx.uiConversation.userText.register({
          id: NODE_ID,
          order: 10,
          match(text, from) {
            if (typeof text !== 'string' || from >= text.length) return undefined;
            const re = markerRegex();
            re.lastIndex = from;
            const match = re.exec(text);
            if (match === null) return undefined;
            const n = Number(match[1]);
            if (!Number.isInteger(n) || n < 1 || n > 16) return undefined;
            return {
              id: NODE_ID,
              start: match.index,
              end: match.index + match[0].length,
              data: { n },
            };
          },
        }), 'tudou-sidebar: text rule');

        ctx.slots.inject('conversation.user.text.node', () => ctx.slots.register({
          name: 'conversation.user.text.node',
          key: NODE_ID,
          locale: NS,
        }, SkillChip));

        ctx.effect(() => ctx.sidebarRightTabs.register({
          id: TAB_ID,
          kind: TAB_KIND,
          title: () => t('tab.title'),
          guide: [{
            id: 'tudou-skills',
            order: 10,
            title: () => t('guide.title'),
            description: () => t('guide.desc'),
          }],
        }), 'tudou-sidebar: tab type');

        const focusComposer = () => {
          try {
            const sessionId = ctx.sidebarRight.mounted.getSnapshot();
            if (sessionId === undefined) return;
            const binding = ctx.sessions.binding(sessionId);
            if (binding === undefined) return;
            const conversation = binding.ctx.get('conversation');
            conversation?.input.for(binding.ctx).focus();
          } catch (error) {
            // No on-screen conversation; the next click after opening one will work.
          }
        };

        function FooterAction(props) {
          const tr = translateFrom(props);
          return h(React.Fragment, null,
            h('style', null, STYLE),
            h('button', {
              type: 'button',
              className: 'tudou-footer',
              'aria-label': tr('footer.title'),
              title: tr('footer.title'),
              onClick: () => {
                try {
                  ctx.sidebarRight.openTab(TAB_KIND);
                } catch (error) {
                  // No on-screen Session; the button is inert until one exists.
                }
              },
            },
            h(Icon, { size: 16 }),
            props.wide === true ? h('span', { className: 'tudou-footer-label' }, tr('footer.label')) : null));
        }

        function SkillsTab(props) {
          const tr = translateFrom(props);
          const draft = props.useInput((state) => state.draft);
          const selected = lastMarkerNumber(draft);
          const pick = (n) => {
            try {
              const actions = props.inputActions;
              if (actions !== undefined && lastMarkerNumber(draft) !== n) {
                const span = actions.captureInsertion();
                const before = draft.slice(0, span.start);
                const leading = span.start > 0 && !/\s$/.test(before) ? ' ' : '';
                const inserted = actions.insertText(`${leading}/tudou ${n} `, span);
                if (!inserted) {
                  const retry = actions.captureInsertion();
                  actions.insertText(` /tudou ${n} `, retry);
                }
              }
            } finally {
              focusComposer();
            }
          };
          const sections = SECTION_ORDER.map((section) => {
            const nums = ITEMS.filter((item) => item.section === section).map((item) => item.n);
            return h('div', { key: section },
              h('div', { className: 'tudou-skills-section' }, tr(`sections.${section}`)),
              nums.map((n) => {
                const item = ITEMS.find((candidate) => candidate.n === n);
                const label = tr(`skill.${n}.label`);
                const desc = tr(`skill.${n}.desc`);
                return h('button', {
                  key: n,
                  type: 'button',
                  className: 'tudou-skills-item' + (selected === n ? ' selected' : ''),
                  'data-skill-name': item ? item.name : '',
                  'aria-pressed': selected === n,
                  title: label,
                  onClick: () => pick(n),
                },
                h('span', { className: 'tudou-skills-index' }, String(n)),
                h('span', { className: 'tudou-skills-copy' },
                  h('span', { className: 'tudou-skills-label' }, label),
                  h('span', { className: 'tudou-skills-desc' }, desc)));
              }));
          });
          return h('div', { className: 'tudou-skills-root' },
            h('style', null, STYLE),
            h('p', { className: 'tudou-skills-hint' }, tr('hint')),
            sections);
        }

        ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
          name: 'sidebar.right.pane.tab',
          key: TAB_ID,
          locale: NS,
        }, SkillsTab));
        ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
          name: 'sidebar.right.pane.tab.title',
          key: TAB_ID,
          locale: NS,
        }, TabTitle));
        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'tudou-skills',
          order: 20,
          locale: NS,
        }, FooterAction));
      },
    };
  },
});
