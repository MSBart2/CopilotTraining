/*
  Squad: Step Outside the Coding Loop — deck-only scenes and visuals.
  Every scene is a pure function returning Kit markup; motion plays once on entry
  and settles cleanly to the final frame for print, overview, and notes.
*/
(() => {
  const { svg, html, esc, measure, wrap } = window.Kit;

  const chipW = (label, size = 17, pad = 14) => Math.round(measure(label, size) + pad * 2);

  /* Shared orbital ring for title and closing slides (760x760). */
  const RING = 760;
  const ringVisual = (members, centre) => {
    const C = RING / 2;
    const R = 276;
    const tones = ['purple', 'local', 'remote', 'github', 'green', 'orange'];
    const nodes = members.map((label, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / members.length;
      return { label, z: tones[i % tones.length], x: C + R * Math.cos(a), y: C + R * Math.sin(a) };
    });
    const spokes = nodes.map((n, i) => {
      const d = `M${C} ${C}L${n.x.toFixed(1)} ${n.y.toFixed(1)}`;
      return svg.g(svg.trace(d, { at: 450 + 90 * i, dur: 650 }), { cls: `z-${n.z}` }) +
        svg.ride(d, { z: n.z, at: 1400 + 380 * i, dur: 2800, r: 6 });
    }).join('');
    const chips = nodes.map((n, i) => {
      const w = chipW(n.label, 18, 18);
      const c = svg.chip(n.x - w / 2, n.y - 22, n.label, { z: n.z, size: 18, h: 44, pad: 18 });
      return svg.pop(c.markup, 650 + 90 * i);
    }).join('');
    return svg.circle(C, C, R, { cls: 'ring' }) +
      svg.circle(C, C, 146, { cls: 'ring' }) +
      spokes + chips +
      svg.pop(svg.g(svg.rect(C - centre.w / 2, C - centre.h / 2, centre.w, centre.h, { cls: 'box task', r: 20 }), { cls: 'z-purple' }) + centre.inner(C), 150) +
      svg.halo(C, C, 128, { z: 'purple', at: 1150 });
  };

  const squadRing = (s) => svg.scene(RING, RING,
    'Six Squad members orbit the .squad/ repository core: Ripley (Lead), Bishop (Data Eng), Vasquez (Backend), Hicks (Blazor / QA), Scribe (Memory), and Ralph (Monitor).',
    ringVisual(s.members, {
      w: 256, h: 138,
      inner: (C) => svg.text(C, C - 26, '.SQUAD/ CORE', { cls: 't-xs t-mono' }) +
        svg.text(C, C + 10, 'AI Team', { cls: 't-lg' }) +
        svg.text(C, C + 46, 'In Your Repo', { cls: 't-lg' })
    }), 'title-map');

  const closingRing = (s, { deck }) => {
    const members = deck.slides.find((x) => x.id === 'title').members;
    const lines = wrap(s.prompt, 18);
    return svg.scene(RING, RING, `Six Squad roles ring the closing question: ${s.prompt}`,
      ringVisual(members, {
        w: 304, h: 64 + lines.length * 36,
        inner: (C) => lines.map((l, k) => svg.text(C, C + 10 + (k - (lines.length - 1) / 2) * 36, l, { cls: 't-lg' })).join('')
      }), 'title-map');
  };

  /* Slide 5: Morning-After PR Queue cold open */
  const morningAfter = (s) => {
    const W = 1440;
    const H = 520;
    const gap = 24;
    const cw = (W - gap * 2) / 3;
    const prH = 260;
    const prs = s.prs.map((p, i) => {
      const x = i * (cw + gap);
      const at = 250 + 220 * i;
      const badge = svg.chip(x + 28, 28, `PR ${p.num}`, { z: p.z, size: 16, h: 32, pad: 14 });
      return svg.enter(
        svg.g(svg.rect(x, 0, cw, prH, { cls: 'box', r: 18 }) + svg.rect(x, 0, cw, 6, { cls: 'card-top', r: 3 }), { cls: `z-${p.z}` }) +
        badge.markup +
        svg.lines(x + 28, 96, p.title, { cls: 't-lg', anchor: 'start', max: 24, lh: 32 }) +
        svg.text(x + 28, 174, p.owner, { cls: 't-sm t-muted', anchor: 'start' }) +
        svg.g(svg.rect(x + 24, 198, cw - 48, 40, { cls: 'zone', r: 10 }) +
          svg.text(x + 40, 224, p.status, { cls: 't-xs z-text', anchor: 'start' }), { cls: `z-${p.z}` }),
        at);
    }).join('');

    const ay = 304;
    const ah = 196;
    const arts = s.artifacts.map((a, i) => {
      const x = i * (cw + gap);
      const at = 1000 + 200 * i;
      const z = i === 2 ? 'green' : 'purple';
      return svg.enter(
        svg.g(svg.rect(x, ay, cw, ah, { cls: 'box soft', r: 16 }), { cls: `z-${z}` }) +
        svg.text(x + 28, ay + 48, a.file, { cls: 't-sm t-mono', anchor: 'start' }) +
        svg.lines(x + 28, ay + 96, a.note, { cls: 't-muted', anchor: 'start', max: 30, lh: 28 }),
        at);
    }).join('');

    const label = `Morning-after pull request queue: ${s.prs.map((p) => `PR ${p.num} ${p.title} by ${p.owner}, ${p.status}`).join('; ')}. Artifacts: ${s.artifacts.map((a) => `${a.file}: ${a.note}`).join('; ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, prs + arts, 'morning-after')}${html.footnote(s.footnote)}`;
  };

  /* Slide 7: .squad/ folder map + built-in Scribe & Ralph */
  const squadFolder = (s) => {
    const W = 1440;
    const H = 528;
    const leftW = 860;
    const rh = 72;
    const rg = 14;
    const rows = s.files.map((f, i) => {
      const y = i * (rh + rg);
      const at = 200 + 140 * i;
      return svg.enter(
        svg.g(svg.rect(0, y, leftW, rh, { cls: 'box', r: 14 }) +
          svg.rect(0, y, 6, rh, { cls: 'card-edge', r: 3 }), { cls: `z-${f.z}` }) +
        svg.text(28, y + 44, f.path, { cls: 't-sm t-mono', anchor: 'start' }) +
        svg.text(440, y + 44, f.role, { cls: 't-muted', anchor: 'start' }),
        at);
    }).join('');

    const rx = leftW + 40;
    const rw = W - rx;
    const header = svg.enter(svg.text(rx, 24, 'ALWAYS ON EVERY ROSTER', { cls: 't-xs t-mono', anchor: 'start' }), 900);
    const builtins = s.builtins.map((b, i) => {
      const y = 48 + i * 234;
      const z = i === 0 ? 'purple' : 'green';
      const at = 1050 + 240 * i;
      return svg.pop(
        svg.g(svg.rect(rx, y, rw, 206, { cls: 'zone', r: 18 }), { cls: `z-${z}` }) +
        svg.text(rx + 32, y + 60, b.icon, { cls: 't-emoji', anchor: 'start' }) +
        svg.g(svg.text(rx + 88, y + 58, b.name, { cls: 't-lg z-text', anchor: 'start' }), { cls: `z-${z}` }) +
        svg.lines(rx + 32, y + 110, b.role, { cls: 't-muted', anchor: 'start', max: 32, lh: 30 }),
        at);
    }).join('');

    const label = `Squad repository state under .squad/: ${s.files.map((f) => `${f.path} holds ${f.role}`).join('; ')}. Built-in members: ${s.builtins.map((b) => `${b.name}, ${b.role}`).join('; ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, rows + header + builtins, 'squad-folder')}${html.footnote(s.footnote)}`;
  };

  /* Slide 8: Three-layer routing manifest */
  const routingMap = (s) => {
    const W = 1440;
    const H = 532;
    const lw = (W - 48) / 3;
    const layerChips = s.layers.map((l, i) => {
      const x = i * (lw + 24);
      const z = ['local', 'remote', 'purple'][i];
      return svg.pop(
        svg.g(svg.rect(x, 0, lw, 52, { cls: 'zone', r: 12 }) +
          svg.text(x + lw / 2, 33, l, { cls: 'z-text t-sm' }), { cls: `z-${z}` }),
        150 + 160 * i);
    }).join('');

    const y0 = 84;
    const rh = 76;
    const rg = 14;
    const rows = s.routes.map((r, i) => {
      const y = y0 + i * (rh + rg);
      const mid = y + rh / 2;
      const at = 600 + 180 * i;
      const wire = `M520 ${mid}L660 ${mid}`;
      return svg.enter(
        svg.rect(0, y, 520, rh, { cls: 'box soft', r: 14 }) +
        svg.text(26, mid + 7, r.pattern, { cls: 't-sm t-mono', anchor: 'start' }), at) +
        svg.trace(wire, { cls: 'wire link', at: at + 140, dur: 240 }) +
        svg.pop(
          svg.g(svg.rect(664, y, 320, rh, { cls: 'zone', r: 14 }) +
            svg.text(690, y + 34, r.owner, { cls: 'z-text', anchor: 'start' }) +
            svg.text(690, y + 60, r.role, { cls: 't-xs t-muted', anchor: 'start' }), { cls: `z-${r.z}` }),
          at + 260) +
        svg.enter(
          svg.rect(1004, y, W - 1004, rh, { cls: 'box', r: 14 }) +
          svg.text(1030, mid + 7, r.sample, { cls: 't-muted t-sm', anchor: 'start' }),
          at + 340);
    }).join('');

    const label = `Three-layer routing manifest: ${s.layers.join(', ')}. FanHub .NET routes: ${s.routes.map((r) => `${r.pattern} routes to ${r.owner} (${r.role}) for ${r.sample}`).join('; ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, layerChips + rows, 'routing-map')}`;
  };

  /* Slide 9: Squad 2.0 three planes + 7 clients */
  const threePlanes = (s) => {
    const W = 1440;
    const H = 500;
    const pw = 440;
    const gap = 60;
    const ph = 240;
    const planes = s.planes.map((p, i) => {
      const x = i * (pw + gap);
      const at = 250 + 250 * i;
      const arrow = i < 2 ? svg.trace(`M${x + pw + 8} ${ph / 2}L${x + pw + gap - 10} ${ph / 2}`, { cls: 'wire link', at: at + 220, dur: 240 }) : '';
      return svg.enter(
        svg.g(svg.rect(x, 0, pw, ph, { cls: 'box', r: 18 }) + svg.rect(x, 0, pw, 6, { cls: 'card-top', r: 3 }), { cls: `z-${p.z}` }) +
        svg.g(svg.text(x + 28, 56, p.name, { cls: 't-lg z-text', anchor: 'start' }), { cls: `z-${p.z}` }) +
        svg.text(x + 28, 94, p.pkg, { cls: 't-xs t-mono', anchor: 'start' }) +
        svg.lines(x + 28, 146, p.detail, { cls: 't-muted', anchor: 'start', max: 30, lh: 30 }),
        at) + arrow;
    }).join('');

    const cy = 304;
    const banner = svg.enter(
      svg.g(svg.rect(0, cy, W, 184, { cls: 'box soft', r: 18 }), {}) +
      svg.text(32, cy + 44, 'ONE .SQUAD/ DIRECTORY · SEVEN SUPPORTED CLIENTS', { cls: 't-xs t-mono', anchor: 'start' }),
      1050);

    let cxp = 32;
    const chips = s.clients.map((c, i) => {
      const z = i < 2 ? 'green' : 'local';
      const ch = svg.chip(cxp, cy + 84, c, { z, size: 18, h: 48, pad: 22 });
      cxp += ch.w + 18;
      return svg.pop(ch.markup, 1200 + 100 * i);
    }).join('');

    const label = `Squad 2.0 three-plane architecture: ${s.planes.map((p) => `${p.name} (${p.pkg}): ${p.detail}`).join('; ')}. Shared across ${s.clients.join(', ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, planes + banner + chips, 'three-planes')}${html.footnote(s.footnote)}`;
  };

  /* Slide 14: Assign Bug #67 to Squad (Bishop + Vasquez) */
  const bugAssign = (s) => {
    const W = 1440;
    const H = 510;
    const issueH = 176;
    const issue = s.issue;

    let lx = 28;
    const labelChips = issue.labels.map((lb, i) => {
      const tones = ['remote', 'local', 'orange'];
      const ch = svg.chip(lx, 26, lb, { z: tones[i % tones.length], size: 15, h: 30, pad: 14 });
      lx += ch.w + 12;
      return ch.markup;
    }).join('');

    const issueCard = svg.enter(
      svg.g(svg.rect(0, 0, W, issueH, { cls: 'box', r: 18 }) +
        svg.rect(0, 0, 8, issueH, { cls: 'card-edge', r: 4 }), { cls: 'z-purple' }) +
      labelChips +
      svg.text(W - 28, 46, `GitHub Issue ${issue.num}`, { cls: 't-xs t-mono t-muted', anchor: 'end' }) +
      svg.text(28, 96, `${issue.num}  ${issue.title}`, { cls: 't-lg', anchor: 'start' }) +
      svg.g(svg.rect(28, 118, W - 56, 40, { cls: 'zone', r: 10 }) +
        svg.text(46, 144, `>  ${issue.prompt}`, { cls: 't-xs t-mono z-text', anchor: 'start' }), { cls: 'z-purple' }),
      200);

    const ty = 228;
    const th = 196;
    const gap = 28;
    const cw = (W - gap) / 2;
    const targets = s.targets.map((t, i) => {
      const x = i * (cw + gap);
      const midX = x + cw / 2;
      const at = 600 + 220 * i;
      const wire = `M${W / 2} ${issueH}C${W / 2} 204 ${midX} 200 ${midX} ${ty}`;
      return svg.g(svg.trace(wire, { cls: 'wire link', at: at - 140, dur: 260 }), { cls: `z-${t.z}` }) +
        svg.enter(
          svg.g(svg.rect(x, ty, cw, th, { cls: 'box', r: 18 }) +
            svg.rect(x, ty, cw, 6, { cls: 'card-top', r: 3 }), { cls: `z-${t.z}` }) +
          svg.g(svg.text(x + 28, ty + 48, t.name, { cls: 't-lg z-text', anchor: 'start' }), { cls: `z-${t.z}` }) +
          svg.text(x + 28, ty + 82, t.role, { cls: 't-xs t-mono t-muted', anchor: 'start' }) +
          svg.lines(x + 28, ty + 124, t.why, { cls: 't-sm', anchor: 'start', max: 52, lh: 26 }),
          at);
    }).join('');

    const qy = 450;
    const queue = svg.enter(
      svg.g(svg.rect(0, qy, W, 52, { cls: 'box soft', r: 12 }), {}) +
      svg.text(24, qy + 32, `QUEUED NEXT IN TEAM:DOTNET:   ${s.otherBugs.join('   ·   ')}`, { cls: 't-xs t-mono t-muted', anchor: 'start' }),
      1150);

    const label = `Assigning ${issue.num} ${issue.title} (${issue.labels.join(', ')}): routed to ${s.targets.map((t) => `${t.name} (${t.role}) — ${t.why}`).join('; ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, issueCard + targets + queue, 'bug-assign')}${html.footnote(s.footnote)}`;
  };

  /* Slide 15: Watch Work — Bishop (Data Engineer) & Vasquez (Backend Dev) design & review */
  const bishopVasquez = (s) => {
    const W = 1440;
    const H = 456;
    const n = s.steps.length;
    const gap = 24;
    const cw = (W - gap * (n - 1)) / n;
    const y = 36;
    const ch = 380;
    const mid = y + ch / 2;

    const body = s.steps.map((st, i) => {
      const x = i * (cw + gap);
      const at = 220 + 240 * i;
      const wire = i < n - 1 ? svg.trace(`M${x + cw + 4} ${mid}L${x + cw + gap - 4} ${mid}`, { cls: 'wire link', at: at + 160, dur: 220 }) : '';
      const badge = svg.chip(x + 22, y + 24, `STEP ${st.num}`, { z: st.z, size: 14, h: 28, pad: 12 });
      return svg.enter(
        svg.g(svg.rect(x, y, cw, ch, { cls: 'box', r: 18 }) +
          svg.rect(x, y, cw, 6, { cls: 'card-top', r: 3 }), { cls: `z-${st.z}` }) +
        badge.markup +
        svg.g(svg.text(x + 22, y + 90, st.actor, { cls: 't-lg z-text', anchor: 'start' }), { cls: `z-${st.z}` }) +
        svg.text(x + 22, y + 122, st.role, { cls: 't-xs t-mono t-muted', anchor: 'start' }) +
        svg.text(x + 22, y + 166, st.title, { cls: 't-sm', anchor: 'start' }) +
        svg.lines(x + 22, y + 202, st.detail, { cls: 't-muted t-sm', anchor: 'start', max: 25, lh: 26 }),
        at) + wire;
    }).join('');

    const label = `Design and review between Bishop and Vasquez on #67: ${s.steps.map((st) => `Step ${st.num} ${st.actor} (${st.role}) ${st.title}: ${st.detail}`).join(' -> ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, body, 'bishop-vasquez')}${html.footnote(s.footnote)}`;
  };

  /* Slide 11: FanHub .NET 10 four real bugs 2x2 grid */
  const fanhubBugs = (s) => {
    const W = 1440;
    const gap = 28;
    const cw = (W - gap) / 2;
    const ch = 224;
    const cards = s.bugs.map((b, i) => {
      const x = (i % 2) * (cw + gap);
      const y = Math.floor(i / 2) * (ch + gap);
      const at = 250 + 220 * i;
      const idChip = svg.chip(x + 28, y + 26, b.id, { z: b.z, size: 16, h: 32, pad: 14 });
      const ownerChip = svg.chip(x + cw - chipW(b.owner, 15, 14) - 28, y + 26, b.owner, { z: b.z, size: 15, h: 32, pad: 14 });
      return svg.enter(
        svg.g(svg.rect(x, y, cw, ch, { cls: 'box', r: 18 }) + svg.rect(x, y, 6, ch, { cls: 'card-edge', r: 3 }), { cls: `z-${b.z}` }) +
        idChip.markup + ownerChip.markup +
        svg.text(x + 28, y + 96, b.layer, { cls: 't-lg', anchor: 'start' }) +
        svg.text(x + 28, y + 130, b.file, { cls: 't-xs t-mono', anchor: 'start' }) +
        svg.lines(x + 28, y + 168, b.desc, { cls: 't-muted', anchor: 'start', max: 48, lh: 28 }),
        at);
    }).join('');
    const label = `Four FanHub .NET 10 bugs: ${s.bugs.map((b) => `${b.id} in ${b.file} (${b.layer}): ${b.desc}, routed to ${b.owner}`).join('; ')}.`;
    return `${html.head(s)}${svg.scene(W, ch * 2 + gap, label, cards, 'fanhub-bugs')}${html.footnote(s.footnote)}`;
  };

  /* Slide 13: Parallel codebase discovery fan-out */
  const parallelFanout = (s) => {
    const W = 1440;
    const H = 516;
    const coord = svg.pop(
      svg.g(svg.rect(W / 2 - 280, 0, 560, 68, { cls: 'zone', r: 16 }) +
        svg.text(W / 2, 42, 'Squad Coordinator · Parallel Spawn', { cls: 'z-text t-lg' }), { cls: 'z-purple' }),
      150);

    const gap = 24;
    const cw = (W - gap * 3) / 4;
    const ly = 136;
    const lh = 264;
    const lanes = s.lanes.map((l, i) => {
      const x = i * (cw + gap);
      const mid = x + cw / 2;
      const at = 500 + 180 * i;
      const wireIn = `M${W / 2} 68C${W / 2} 104 ${mid} 100 ${mid} ${ly}`;
      const wireOut = `M${mid} ${ly + lh}C${mid} 430 ${W / 2} 424 ${W / 2} 452`;
      return svg.g(svg.trace(wireIn, { cls: 'wire link', at: at - 120, dur: 260 }), { cls: `z-${l.z}` }) +
        svg.enter(
          svg.g(svg.rect(x, ly, cw, lh, { cls: 'box', r: 16 }) + svg.rect(x, ly, cw, 6, { cls: 'card-top', r: 3 }), { cls: `z-${l.z}` }) +
          svg.g(svg.text(x + 22, ly + 46, l.name, { cls: 'z-text', anchor: 'start' }), { cls: `z-${l.z}` }) +
          svg.text(x + 22, ly + 82, l.reads, { cls: 't-xs t-mono', anchor: 'start' }) +
          svg.lines(x + 22, ly + 124, l.finding, { cls: 't-muted t-sm', anchor: 'start', max: 24, lh: 26 }) +
          svg.text(x + 22, ly + 236, `→ ${l.writes}`, { cls: 't-xs t-mono', anchor: 'start' }),
          at) +
        svg.g(svg.trace(wireOut, { cls: 'wire link', at: at + 350, dur: 260 }), { cls: `z-${l.z}` });
    }).join('');

    const bottom = svg.pop(
      svg.g(svg.rect(W / 2 - 260, 452, 520, 56, { cls: 'zone', r: 14 }) +
        svg.text(W / 2, 488, 'Scribe merges shared baseline → .squad/decisions.md', { cls: 'z-text t-sm' }), { cls: 'z-green' }),
      1450);

    const label = `Parallel FanHub discovery: Coordinator spawns four specialists in separate windows: ${s.lanes.map((l) => `${l.name} reads ${l.reads}, writes ${l.writes}`).join('; ')}, converging on Scribe.`;
    return `${html.head(s)}${svg.scene(W, H, label, coord + lanes + bottom, 'parallel-fanout')}${html.footnote(s.footnote)}`;
  };

  /* Slide 14: Ralph continuous 5-step loop + stop conditions */
  const ralphLoop = (s) => {
    const W = 1440;
    const H = 508;
    const leftW = 940;
    const cx0 = leftW / 2;
    const cy0 = H / 2;
    const rx = 310;
    const ry = 170;
    const tones = ['local', 'remote', 'purple', 'green', 'local'];

    const pts = s.steps.map((_, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / s.steps.length;
      return [cx0 + rx * Math.cos(a), cy0 + ry * Math.sin(a)];
    });
    const loopPath = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('') + 'Z';
    const ring = svg.trace(loopPath, { cls: 'route z-purple', at: 200, dur: 1100 }) +
      svg.ride(loopPath, { z: 'purple', at: 1400, dur: 4200, r: 8 });

    const center = svg.pop(
      svg.g(svg.rect(cx0 - 124, cy0 - 52, 248, 104, { cls: 'zone', r: 18 }) +
        svg.text(cx0, cy0 - 6, 'RALPH LOOP', { cls: 't-xs t-mono z-text' }) +
        svg.text(cx0, cy0 + 28, 'No Pause Until Clear', { cls: 't-sm' }), { cls: 'z-purple' }),
      200);

    const nodes = s.steps.map((st, i) => {
      const [x, y] = pts[i];
      const nw = 250;
      const nh = 92;
      return svg.pop(
        svg.g(svg.rect(x - nw / 2, y - nh / 2, nw, nh, { cls: 'box', r: 14 }) +
          svg.rect(x - nw / 2, y - nh / 2, 6, nh, { cls: 'card-edge', r: 3 }), { cls: `z-${tones[i]}` }) +
        svg.text(x - nw / 2 + 22, y - 10, `${st.num}. ${st.title}`, { cls: 't-sm', anchor: 'start' }) +
        svg.lines(x - nw / 2 + 22, y + 18, st.detail, { cls: 't-xs t-muted', anchor: 'start', max: 28, lh: 20 }),
        350 + 200 * i);
    }).join('');

    const sx = 980;
    const sw = W - sx;
    const stopsBox = svg.enter(
      svg.g(svg.rect(sx, 54, sw, 400, { cls: 'box soft', r: 18 }), { cls: 'z-orange' }) +
      svg.g(svg.text(sx + 28, 102, 'ONLY 3 THINGS STOP RALPH', { cls: 't-xs t-mono z-text', anchor: 'start' }), { cls: 'z-orange' }) +
      s.stops.map((st, i) => {
        const y = 136 + i * 94;
        return svg.g(svg.rect(sx + 24, y, sw - 48, 72, { cls: 'zone', r: 12 }) +
          svg.text(sx + 44, y + 43, `${i + 1}.  ${st}`, { cls: 't-sm z-text', anchor: 'start' }), { cls: 'z-orange' });
      }).join(''),
      1250);

    const label = `Ralph continuous loop: ${s.steps.map((st) => `${st.num}. ${st.title}, ${st.detail}`).join('; ')}. Stops only when: ${s.stops.join(', ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, ring + center + nodes + stopsBox, 'ralph-loop')}${html.footnote(s.footnote)}`;
  };

  /* Slide 16: Scribe merges inbox into decisions.md */
  const scribeMerge = (s) => {
    const W = 1440;
    const H = 500;
    const inW = 540;
    const inH = 104;
    const inGap = 24;
    const midY = 190;

    const inbox = s.inbox.map((item, i) => {
      const y = 14 + i * (inH + inGap);
      const cy = y + inH / 2;
      const at = 250 + 200 * i;
      const d = `M${inW} ${cy}C${inW + 70} ${cy} 660 ${midY} 720 ${midY}`;
      return svg.enter(
        svg.g(svg.rect(0, y, inW, inH, { cls: 'box', r: 14 }) + svg.rect(0, y, 6, inH, { cls: 'card-edge', r: 3 }), { cls: `z-${item.z}` }) +
        svg.g(svg.text(26, y + 36, `${item.from} → inbox`, { cls: 't-xs t-mono z-text', anchor: 'start' }), { cls: `z-${item.z}` }) +
        svg.lines(26, y + 68, item.note, { cls: 't-sm', anchor: 'start', max: 46, lh: 24 }),
        at) +
        svg.g(svg.trace(d, { cls: 'wire link', at: at + 180, dur: 320 }), { cls: `z-${item.z}` }) +
        svg.ride(d, { z: item.z, at: at + 600, dur: 2200, r: 6 });
    }).join('');

    const scribe = svg.pop(
      svg.g(svg.rect(720, midY - 76, 220, 152, { cls: 'zone', r: 18 }) +
        svg.text(830, midY - 20, '📋', { cls: 't-emoji' }) +
        svg.text(830, midY + 22, 'Scribe', { cls: 't-lg z-text' }) +
        svg.text(830, midY + 52, 'Silent merger', { cls: 't-xs t-muted' }), { cls: 'z-purple' }),
      850);

    const outWire = svg.trace(`M940 ${midY}L1030 ${midY}`, { cls: 'wire link', at: 1050, dur: 260 });
    const merged = svg.pop(
      svg.g(svg.rect(1036, 54, W - 1036, 272, { cls: 'box', r: 18 }) + svg.rect(1036, 54, W - 1036, 6, { cls: 'card-top', r: 3 }), { cls: 'z-green' }) +
      svg.g(svg.text(1066, 108, s.merged, { cls: 't-lg t-mono z-text', anchor: 'start' }), { cls: 'z-green' }) +
      svg.lines(1066, 158, 'Canonical team brain loaded at spawn by every specialist on the roster.', { cls: 't-muted', anchor: 'start', max: 28, lh: 28 }) +
      svg.text(1066, 286, '✓ Session 2 starts smarter', { cls: 't-sm', anchor: 'start' }),
      1150);

    const conflict = svg.enter(
      svg.g(svg.rect(0, 412, W, 74, { cls: 'zone', r: 14 }) +
        svg.text(32, 457, `⚡  ${s.conflict}`, { cls: 'z-text', anchor: 'start' }), { cls: 'z-orange' }),
      1450);

    const label = `Scribe merges specialist inbox notes into ${s.merged}: ${s.inbox.map((x) => `${x.from} proposes ${x.note}`).join('; ')}. ${s.conflict}`;
    return `${html.head(s)}${svg.scene(W, H, label, inbox + scribe + outWire + merged + conflict, 'scribe-merge')}${html.footnote(s.footnote)}`;
  };

  /* Slide 19: Reviewer Lockout 5-step horizontal pipeline */
  const lockoutFlow = (s) => {
    const W = 1440;
    const H = 420;
    const n = s.nodes.length;
    const gap = 28;
    const cw = (W - gap * (n - 1)) / n;
    const y = 70;
    const ch = 264;
    const mid = y + ch / 2;

    const body = s.nodes.map((nd, i) => {
      const x = i * (cw + gap);
      const at = 250 + 260 * i;
      const wire = i < n - 1 ? svg.trace(`M${x + cw + 4} ${mid}L${x + cw + gap - 4} ${mid}`, { cls: 'wire link', at: at + 180, dur: 220 }) : '';
      return svg.enter(
        svg.g(svg.rect(x, y, cw, ch, { cls: i === 2 ? 'zone' : 'box', r: 18 }) +
          svg.rect(x, y, cw, 6, { cls: 'card-top', r: 3 }), { cls: `z-${nd.z}` }) +
        svg.g(svg.text(x + 22, y + 48, nd.step, { cls: 't-xs t-mono z-text', anchor: 'start' }), { cls: `z-${nd.z}` }) +
        svg.text(x + 22, y + 104, nd.actor, { cls: 't-lg', anchor: 'start' }) +
        svg.lines(x + 22, y + 156, nd.detail, { cls: 't-muted', anchor: 'start', max: 20, lh: 28 }),
        at) + wire;
    }).join('');

    const label = `Reviewer Lockout protocol: ${s.nodes.map((nd) => `${nd.step}, ${nd.actor}: ${nd.detail}`).join(' -> ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, body, 'lockout-flow')}${html.footnote(s.footnote)}`;
  };

  /* Slide 21: Auto-triggered Ceremonies */
  const ceremonies = (s) => {
    const W = 1440;
    const H = 500;
    const cw = (W - 32) / 2;
    const ch = 352;
    const pairs = [
      { data: s.beforeWork, z: 'purple', icon: '📐', tag: 'BEFORE MULTI-AGENT WORK' },
      { data: s.afterFailure, z: 'orange', icon: '🔁', tag: 'AFTER FAILURE OR REJECTION' }
    ];
    const cards = pairs.map((p, i) => {
      const x = i * (cw + 32);
      const at = 250 + 300 * i;
      return svg.enter(
        svg.g(svg.rect(x, 0, cw, ch, { cls: 'box', r: 18 }) + svg.rect(x, 0, cw, 6, { cls: 'card-top', r: 3 }), { cls: `z-${p.z}` }) +
        svg.g(svg.text(x + 32, 46, p.tag, { cls: 't-xs t-mono z-text', anchor: 'start' }), { cls: `z-${p.z}` }) +
        svg.text(x + 32, 102, `${p.icon}  ${p.data.title}`, { cls: 't-lg', anchor: 'start' }) +
        svg.text(x + 32, 142, p.data.trigger, { cls: 't-sm t-muted', anchor: 'start' }) +
        svg.lines(x + 32, 196, p.data.example, { cls: 't-sm', anchor: 'start', max: 52, lh: 28 }) +
        svg.g(svg.rect(x + 32, 280, cw - 64, 46, { cls: 'zone', r: 12 }) +
          svg.text(x + 52, 310, p.data.output, { cls: 't-xs t-mono z-text', anchor: 'start' }), { cls: `z-${p.z}` }),
        at);
    }).join('');

    let cxp = 0;
    const ctrlY = 408;
    const controls = svg.enter(svg.text(0, ctrlY - 14, 'PLAIN-ENGLISH OVERRIDES', { cls: 't-xs t-mono', anchor: 'start' }), 950) +
      s.controls.map((c, i) => {
        const chp = svg.chip(cxp, ctrlY + 6, c, { z: 'local', size: 17, h: 44, pad: 18 });
        cxp += chp.w + 16;
        return svg.pop(chp.markup, 1050 + 120 * i);
      }).join('');

    const label = `Auto-triggered ceremonies: ${s.beforeWork.title} (${s.beforeWork.trigger}) and ${s.afterFailure.title} (${s.afterFailure.trigger}). Overrides: ${s.controls.join(', ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, cards + controls, 'ceremonies')}${html.footnote(s.footnote)}`;
  };

  /* Slide 23: Four-tier authority ladder */
  const authorityLadder = (s) => {
    const W = 1440;
    const rh = 104;
    const rg = 18;
    const H = s.tiers.length * rh + (s.tiers.length - 1) * rg;
    const rows = s.tiers.map((t, i) => {
      const y = i * (rh + rg);
      const at = 250 + 220 * i;
      const isHuman = i === s.tiers.length - 1;
      return svg.enter(
        svg.g(svg.rect(0, y, W, rh, { cls: isHuman ? 'zone' : 'box', r: 16 }) +
          svg.rect(0, y, 8, rh, { cls: 'card-edge', r: 4 }), { cls: `z-${t.z}` }) +
        svg.g(svg.text(32, y + 44, t.role, { cls: 't-lg z-text', anchor: 'start' }), { cls: `z-${t.z}` }) +
        svg.text(32, y + 80, t.verbs, { cls: 't-sm t-mono', anchor: 'start' }) +
        svg.text(W - 32, y + 60, t.never, { cls: 't-muted t-sm', anchor: 'end' }),
        at);
    }).join('');

    const label = `Four-tier authority ladder: ${s.tiers.map((t) => `${t.role} can ${t.verbs}; boundary: ${t.never}`).join('; ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, rows, 'authority-ladder')}${html.footnote(s.footnote)}`;
  };

  /* Slide 25: Team of Humans critical-path routing gate */
  const humanGate = (s) => {
    const W = 1440;
    const H = 490;
    const cw = (W - 28) / 2;
    const fast = s.fastTrack.map((f, i) => {
      const x = i * (cw + 28);
      const z = i === 0 ? 'local' : 'remote';
      return svg.enter(
        svg.g(svg.rect(x, 0, cw, 184, { cls: 'box', r: 18 }) + svg.rect(x, 0, cw, 6, { cls: 'card-top', r: 3 }), { cls: `z-${z}` }) +
        svg.g(svg.text(x + 28, 46, `AI FAST TRACK · ${f.route.toUpperCase()}`, { cls: 't-xs t-mono z-text', anchor: 'start' }), { cls: `z-${z}` }) +
        svg.text(x + 28, 96, f.item, { cls: 't-lg', anchor: 'start' }) +
        svg.g(svg.rect(x + 28, 122, 220, 38, { cls: 'zone', r: 10 }) +
          svg.text(x + 48, 147, `✓  ${f.status}`, { cls: 't-xs z-text', anchor: 'start' }), { cls: 'z-green' }),
        250 + 200 * i);
    }).join('');

    const gate = svg.pop(
      svg.g(svg.rect(0, 228, W, 246, { cls: 'zone', r: 20 }) + svg.rect(0, 228, 10, 246, { cls: 'card-edge', r: 4 }), { cls: 'z-orange' }) +
      svg.g(svg.text(36, 280, '⏸  HUMAN CRITICAL-PATH GATE · TEAM-OF-HUMANS', { cls: 't-xs t-mono z-text', anchor: 'start' }), { cls: 'z-orange' }) +
      svg.text(36, 336, s.humanTrack.item, { cls: 't-lg', anchor: 'start' }) +
      svg.text(36, 384, s.humanTrack.rule, { cls: 't-sm t-mono', anchor: 'start' }) +
      svg.text(36, 434, s.humanTrack.behavior, { cls: 't-muted', anchor: 'start' }),
      850);

    const label = `Team of Humans routing: routine tasks (${s.fastTrack.map((f) => `${f.item} to ${f.route}`).join(', ')}) run autonomously; critical path (${s.humanTrack.item}) pauses via ${s.humanTrack.rule}.`;
    return `${html.head(s)}${svg.scene(W, H, label, fast + gate, 'human-gate')}${html.footnote(s.footnote)}`;
  };

  /* Slide 26: SubSquads + Multi-Machine Watch leases */
  const subsquads = (s) => {
    const W = 1440;
    const H = 500;
    const cw = (W - 28) / 2;
    const top = s.subsquads.map((sq, i) => {
      const x = i * (cw + 28);
      const chip = svg.chip(x + 28, 28, sq.label, { z: sq.z, size: 17, h: 36, pad: 16 });
      return svg.enter(
        svg.g(svg.rect(x, 0, cw, 204, { cls: 'box', r: 18 }) + svg.rect(x, 0, cw, 6, { cls: 'card-top', r: 3 }), { cls: `z-${sq.z}` }) +
        chip.markup +
        svg.text(x + 28, 110, sq.host, { cls: 't-lg', anchor: 'start' }) +
        svg.text(x + 28, 154, `folderScope: ${sq.scope}`, { cls: 't-sm t-mono t-muted', anchor: 'start' }),
        250 + 220 * i);
    }).join('');

    const lease = svg.enter(
      svg.g(svg.rect(0, 240, W, 244, { cls: 'box soft', r: 18 }), { cls: 'z-purple' }) +
      svg.g(svg.text(32, 288, 'MULTI-MACHINE WATCH · GIT-REF WORK CLAIM LEASES', { cls: 't-xs t-mono z-text', anchor: 'start' }), { cls: 'z-purple' }) +
      s.leaseRules.map((r, i) => svg.text(32, 344 + i * 48, `•  ${r}`, { cls: 't-sm', anchor: 'start' })).join(''),
      850);

    const label = `SubSquads partition one repository: ${s.subsquads.map((sq) => `${sq.label} on ${sq.host} covering ${sq.scope}`).join('; ')}. Multi-machine watch rules: ${s.leaseRules.join('; ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, top + lease, 'subsquads')}${html.footnote(s.footnote)}`;
  };

  /* Slide 28: Six-card Scenario Playbook Gallery (3x2 grid) */
  const scenarioGallery = (s) => {
    const W = 1440;
    const gap = 24;
    const cw = (W - gap * 2) / 3;
    const ch = 244;
    const cards = s.scenarios.map((sc, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = col * (cw + gap);
      const y = row * (ch + gap);
      const at = 200 + 160 * i;
      const slugChip = svg.chip(x + cw - chipW(sc.slug, 14, 12) - 22, y + 22, sc.slug, { z: sc.z, size: 14, h: 28, pad: 12 });
      return svg.enter(
        svg.g(svg.rect(x, y, cw, ch, { cls: 'box', r: 18 }) +
          svg.rect(x, y, cw, 6, { cls: 'card-top', r: 3 }), { cls: `z-${sc.z}` }) +
        svg.text(x + 24, y + 48, sc.icon, { cls: 't-emoji', anchor: 'start' }) +
        slugChip.markup +
        svg.text(x + 24, y + 92, sc.title, { cls: 't-lg', anchor: 'start' }) +
        svg.lines(x + 24, y + 124, sc.desc, { cls: 't-muted t-sm', anchor: 'start', max: 36, lh: 22 }) +
        svg.g(svg.rect(x + 22, y + 190, cw - 44, 34, { cls: 'zone', r: 10 }) +
          svg.text(x + 36, y + 212, `⚡  ${sc.hook}`, { cls: 't-xs t-mono z-text', anchor: 'start' }), { cls: `z-${sc.z}` }),
        at);
    }).join('');
    const H = ch * 2 + gap;
    const label = `Six Squad scenarios: ${s.scenarios.map((sc) => `${sc.slug} (${sc.title}): ${sc.desc}`).join('; ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, cards, 'scenario-gallery')}${html.footnote(s.footnote)}`;
  };

  /* Slide 33: Transfer card 2x2 */
  const transferCard = (s) => {
    const W = 1440;
    const gap = 28;
    const cw = (W - gap) / 2;
    const ch = 224;
    const cards = s.boxes.map((b, i) => {
      const x = (i % 2) * (cw + gap);
      const y = Math.floor(i / 2) * (ch + gap);
      const at = 250 + 220 * i;
      return svg.enter(
        svg.g(svg.rect(x, y, cw, ch, { cls: 'box', r: 18 }) + svg.rect(x, y, 8, ch, { cls: 'card-edge', r: 4 }), { cls: `z-${b.z}` }) +
        svg.g(svg.text(x + 32, y + 54, b.num, { cls: 't-xs t-mono z-text', anchor: 'start' }), { cls: `z-${b.z}` }) +
        svg.text(x + 84, y + 58, b.title, { cls: 't-lg', anchor: 'start' }) +
        svg.lines(x + 32, y + 114, b.detail, { cls: 't-muted', anchor: 'start', max: 48, lh: 30 }),
        at);
    }).join('');
    const label = `Bring Squad to your own repository: ${s.boxes.map((b) => `${b.num} ${b.title}: ${b.detail}`).join('; ')}.`;
    return `${html.head(s)}${svg.scene(W, ch * 2 + gap, label, cards, 'transfer-card')}`;
  };

  window.SCENES = {
    'squad-ring': squadRing,
    'closing-ring': closingRing,
    'morning-after': morningAfter,
    'squad-folder': squadFolder,
    'routing-map': routingMap,
    'three-planes': threePlanes,
    'bug-assign': bugAssign,
    'bishop-vasquez': bishopVasquez,
    'fanhub-bugs': fanhubBugs,
    'parallel-fanout': parallelFanout,
    'ralph-loop': ralphLoop,
    'scribe-merge': scribeMerge,
    'lockout-flow': lockoutFlow,
    ceremonies,
    'authority-ladder': authorityLadder,
    'human-gate': humanGate,
    subsquads,
    'scenario-gallery': scenarioGallery,
    'transfer-card': transferCard
  };
})();
