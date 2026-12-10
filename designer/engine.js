
/* Kitchen layout engine - rules + validation, no network, no AI calls.
 * Units and dimensions are the designer's own 32-unit library (real cm).
 * Works as a plain <script> (window.KitchenLayoutEngine) or as an ES module export.
 * Author: built for btaa-alumetal kitchen-designer.html
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.KitchenLayoutEngine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  /* ---------- library: same codes and cm as CATL in kitchen-designer.html ---------- */
  var LIB = {
    b40:  { nm:'n_b',  cat:'base', kind:'base',   w:40,  d:60, h:85,  doors:1 },
    b60:  { nm:'n_b',  cat:'base', kind:'base',   w:60,  d:60, h:85,  doors:1 },
    b80:  { nm:'n_b',  cat:'base', kind:'base',   w:80,  d:60, h:85,  doors:2 },
    b100: { nm:'n_b',  cat:'base', kind:'base',   w:100, d:60, h:85,  doors:2 },
    dr60: { nm:'n_dr', cat:'base', kind:'drawer', w:60,  d:60, h:85,  drawers:3 },
    dr80: { nm:'n_dr', cat:'base', kind:'drawer', w:80,  d:60, h:85,  drawers:3 },
    sk80: { nm:'n_sk', cat:'base', kind:'sink',   w:80,  d:60, h:85,  doors:2 },
    sk120:{ nm:'n_sk', cat:'base', kind:'sink',   w:120, d:60, h:85,  doors:2 },
    hb60: { nm:'n_hb', cat:'base', kind:'hob',    w:60,  d:60, h:85,  doors:1 },
    hb90: { nm:'n_hb', cat:'base', kind:'hob',    w:90,  d:60, h:85,  doors:2 },
    w30:  { nm:'n_w',  cat:'wall', kind:'wall',   w:30,  d:32, h:70, e:140, doors:1 },
    w40:  { nm:'n_w',  cat:'wall', kind:'wall',   w:40,  d:32, h:70, e:140, doors:1 },
    w60:  { nm:'n_w',  cat:'wall', kind:'wall',   w:60,  d:32, h:70, e:140, doors:1 },
    w80:  { nm:'n_w',  cat:'wall', kind:'wall',   w:80,  d:32, h:70, e:140, doors:2 },
    w90:  { nm:'n_w',  cat:'wall', kind:'wall',   w:90,  d:32, h:70, e:140, doors:2 },
    wg60: { nm:'n_wg', cat:'wall', kind:'wall',   w:60,  d:32, h:70, e:140, doors:1, glass:1 },
    hd60: { nm:'n_hd', cat:'wall', kind:'hood',   w:60,  d:50, h:20, e:150 },
    hd90: { nm:'n_hd', cat:'wall', kind:'hood',   w:90,  d:50, h:20, e:150 },
    t40:  { nm:'n_t',  cat:'tall', kind:'tall',   w:40,  d:60, h:210, doors:1 },
    t60:  { nm:'n_t',  cat:'tall', kind:'tall',   w:60,  d:60, h:210, doors:1 },
    ov60: { nm:'n_ov', cat:'tall', kind:'oven',   w:60,  d:60, h:210 },
    fr70: { nm:'n_fr', cat:'tall', kind:'fridge', w:70,  d:70, h:180 },
    fr90: { nm:'n_fr2',cat:'tall', kind:'fridge', w:90,  d:75, h:180, two:1 },
    is120:{ nm:'n_is', cat:'tall', kind:'island', w:120, d:70, h:90,  doors:2 },
    is180:{ nm:'n_is', cat:'tall', kind:'island', w:180, d:90, h:90,  doors:4 },
    sh80: { nm:'n_sh', cat:'acc',  kind:'shelf',  w:80,  d:25, h:4, e:150 },
    sh100:{ nm:'n_sh', cat:'acc',  kind:'shelf',  w:100, d:25, h:4, e:150 },
    wn120:{ nm:'n_win',cat:'al',   kind:'window', w:120, d:10, h:120, e:90, panes:2 },
    wn180:{ nm:'n_win',cat:'al',   kind:'window', w:180, d:10, h:120, e:90, panes:3 },
    wc60: { nm:'n_win1',cat:'al',  kind:'window', w:60,  d:10, h:120, e:90, panes:1 },
    dr90: { nm:'n_dor',cat:'al',   kind:'door',   w:90,  d:10, h:210, e:0,  panes:1 },
    bal:  { nm:'n_bal',cat:'al',   kind:'door',   w:180, d:10, h:220, e:0,  panes:2 }
  };
  var ROT = { A:0, B:180, C:90, D:270 };

  /* ---------- rules: one place to change the numbers ---------- */
  var RULES = {
    aisleMin: 100,        // clear walkway between facing runs / island (cm)
    aisleHardMin: 90,     // never below this
    filler: 5,            // minimum filler at a wall end (cm)
    worktopFlank: 30,     // worktop on at least one side of the hob (cm)
    worktopFlankOther: 5, // minimum on the other side (cm)
    sinkToHobMin: 40,     // centre to centre
    doorClear: 20,        // no unit within this of a door opening
    hoodCoversHob: true,
    fridgeAtRunEnd: true,
    tallAtRunEnds: true
  };

  function clone(o){ return JSON.parse(JSON.stringify(o)); }
  function wallLen(room, wall){ return (wall==='A'||wall==='B') ? room.w : room.d; }
  function startCorner(wall){ return (wall==='A'||wall==='B') ? 'C' : 'A'; }

  /* ---------- geometry: design-state units ---------- */
  function toUnit(code, wall, off, room, id){
    var b = LIB[code], u = { k:code, nm:b.nm, cat:b.cat, kind:b.kind, w:b.w, d:b.d, h:b.h,
      e:b.e||0, rot:ROT[wall], hid:0, id:id, col:null };
    if (wall==='A'){ u.x = off + b.w/2; u.y = b.d/2; }
    else if (wall==='B'){ u.x = off + b.w/2; u.y = room.d - b.d/2; }
    else if (wall==='C'){ u.y = off + b.w/2; u.x = b.d/2; }
    else { u.y = off + b.w/2; u.x = room.w - b.d/2; }
    ['doors','drawers','panes','glass','two'].forEach(function(k){ if (k in b) u[k]=b[k]; });
    return u;
  }

  /* ---------- run filler ----------
   * places: sink (centred under the window), hob (with flanks), tall/fridge at ends,
   * base cabinets filling the rest, 5 cm filler at each end.
   */
  function fillBaseRun(length, opts){
    var o = opts || {}, out = [];
    var blocks = o.blocks || [];
    var endFiller = Math.max(RULES.filler, 0);
    var limit = length - endFiller;
    var endFridge = o.endFridge || null;
    var endLimit = limit - (endFridge ? LIB[endFridge].w : 0);

    function blockAt(from, to){
      for (var i=0;i<blocks.length;i++){
        var b = blocks[i];
        if (!(to <= b.off || from >= b.off + b.w)) return b;
      }
      return null;
    }
    function free(off, w){
      if (off < -0.5 || off + w > endLimit + 0.5) return false;
      for (var i=0;i<out.length;i++){
        var p = out[i], pw = LIB[p.code].w;
        if (!(off + w <= p.off || off >= p.off + pw)) return false;
      }
      return !blockAt(off, off + w);
    }

    // anchors first: the sink keeps its place under the window, then the hob
    var feats = [];
    [o.sink, o.hob].forEach(function(f){
      if (!f) return;
      var w = LIB[f.code].w;
      if (free(f.off, w)){ out.push({ code: f.code, off: f.off }); feats.push({ code: f.code, off: f.off, w: w }); }
    });
    feats.sort(function(a,b){ return a.off - b.off; });

    // then a tall unit at the run start, if the anchors left room
    if (o.startTall && free(0, LIB[o.startTall].w)) out.push({ code: o.startTall, off: 0 });

    function fillGap(from, to){
      var seq = [100,80,60,40], at = from;
      while (to - at >= 40){
        var b = blockAt(at, at + 40);
        if (b){ at = b.off + b.w; continue; }
        var left = to - at;
        var pick = seq.filter(function(w){ return w <= left && free(at, w); })[0];
        if (!pick) break;
        var code = 'b' + pick;
        if (pick === 80 && left >= 160 && !o.noDrawers) code = 'dr80';
        else if (pick === 60 && left >= 120 && !o.noDrawers && at === from && o.drawerFirst) code = 'dr60';
        out.push({ code: code, off: at });
        at += pick;
      }
    }

    var cur = 0;
    out.slice().sort(function(a,b){ return a.off - b.off; }).forEach(function(u){
      if (u.off > cur) fillGap(cur, u.off);
      cur = Math.max(cur, u.off + LIB[u.code].w);
    });
    if (endLimit > cur) fillGap(cur, endLimit);
    if (endFridge && free(endLimit, LIB[endFridge].w)) out.push({ code: endFridge, off: endLimit });

    return { units: out.sort(function(a,b){ return a.off - b.off; }), end: cur };
  }

  /* ---------- wall cabinets above a base run ---------- */
  function fillWallRun(length, opts){
    var o = opts || {}, out = [];
    var baseUnits = o.base || [];
    var openings = o.openings || [];       // [{off,w}] windows / doors on this wall
    var hood = o.hood || null;             // {off,w}
    function blocked(from, to){
      return openings.some(function(op){ return !(to <= op.off || from >= op.off + op.w); });
    }
    baseUnits.forEach(function(u){
      var b = LIB[u.code];
      if (b.cat !== 'base') return;
      if (hood && !(u.off + b.w <= hood.off || u.off >= hood.off + hood.w)) return; // hood goes here
      if (blocked(u.off, u.off + b.w)) return;
      var code = b.w === 60 ? 'w60' : b.w === 80 ? 'w80' : b.w === 90 ? 'w90' : b.w === 40 ? 'w40' : b.w === 100 ? 'w90' : null;
      if (code) out.push({ code: code, off: u.off });
    });
    if (hood) out.push({ code: hood.code, off: hood.off });
    return out.sort(function(a,b){ return a.off-b.off; });
  }

  /* ---------- a full layout from a shape ---------- */
  function buildShape(shape, ctx){
    var room = ctx.room, win = ctx.window, door = ctx.door;
    var plan = { A:[], B:[], C:[], D:[] };
    var island = null;

    var sinkCode = win.w >= 120 ? 'sk120' : 'sk80';
    var sinkOff = Math.round(win.off + (win.w - LIB[sinkCode].w)/2);
    if (sinkOff < RULES.filler) sinkOff = RULES.filler;

    var sides = ['A','B','C','D'].filter(function(w){ return w !== win.wall; });
    sides.sort(function(a,b){
      var da = (a === door.wall) ? 1 : 0, db = (b === door.wall) ? 1 : 0;
      if (da !== db) return da - db;
      return wallLen(room, b) - wallLen(room, a);
    });

    var hobCode = 'hb60';
    function hobSlotOn(wall, afterSink){
      var len = wallLen(room, wall);
      var tries = [];
      if (wall === win.wall && afterSink) tries.push(sinkOff + LIB[sinkCode].w + RULES.worktopFlank);
      tries.push(RULES.filler);
      for (var t=0;t<tries.length;t++){
        var off = tries[t];
        if (off + LIB[hobCode].w + RULES.worktopFlank > len - RULES.filler) continue;
        if (wall === win.wall && !(off + LIB[hobCode].w <= sinkOff || off >= sinkOff + LIB[sinkCode].w)) continue;
        return { code: hobCode, off: off };
      }
      return null;
    }
    var hobWall = win.wall, hobFeat = hobSlotOn(win.wall, true);
    if (!hobFeat){
      for (var i=0;i<sides.length;i++){
        var slot = hobSlotOn(sides[i], false);
        if (slot){ hobWall = sides[i]; hobFeat = slot; break; }
      }
    }

    var backRun = fillBaseRun(wallLen(room, win.wall), {
      sink: { code: sinkCode, off: sinkOff },
      hob: (hobWall === win.wall) ? hobFeat : null,
      startTall: 't60', endFridge: null,
      blocks: blocksFor(win.wall)
    });
    plan[win.wall] = backRun.units;

    function blocksFor(wall){
      return (wall === door.wall)
        ? [{ off: door.off - RULES.doorClear, w: door.w + 2*RULES.doorClear }]
        : [];
    }
    function sideRun(wall, fridge){
      return fillBaseRun(wallLen(room, wall), {
        hob: (wall === hobWall) ? hobFeat : null,
        endFridge: fridge ? 'fr70' : null,
        blocks: blocksFor(wall)
      }).units;
    }

    if (shape === 'L' && sides.length) plan[sides[0]] = sideRun(sides[0], true);
    if (shape === 'U' && sides.length > 1){
      plan[sides[0]] = sideRun(sides[0], true);
      plan[sides[1]] = sideRun(sides[1], false);
    }
    if (shape === 'galley'){
      var opposite = { A:'B', B:'A', C:'D', D:'C' }[win.wall];
      plan[opposite] = sideRun(opposite, false);
    }
    if (shape === 'straight+tall' && sides.length){
      var tw = sides[0], len = wallLen(room, tw), bank = [];
      ['fr70','ov60','b60','dr60'].reduce(function(at, code){
        if (at + LIB[code].w <= len - RULES.filler){ bank.push({ code: code, off: at }); return at + LIB[code].w; }
        return at;
      }, 0);
      plan[tw] = bank;
    }
    if (shape === 'island'){
      var depthNeeded = 60 + RULES.aisleMin + 90 + RULES.aisleMin;
      if (room.d >= depthNeeded){
        if (sides.length) plan[sides[0]] = sideRun(sides[0], true);
        island = { code:'is180', x: room.w/2, y: 60 + RULES.aisleMin + 45 };
      }
    }

    var openingsByWall = {};
    function addOpening(wall, off, w){
      openingsByWall[wall] = openingsByWall[wall] || [];
      openingsByWall[wall].push({ off: off, w: w });
    }
    addOpening(win.wall, win.off, win.w);
    addOpening(door.wall, door.off, door.w);

    var wallUnits = {};
    Object.keys(plan).forEach(function(wall){
      var hood = null;
      plan[wall].forEach(function(u){
        if (LIB[u.code].kind === 'hob') hood = { code: 'hd' + LIB[u.code].w, off: u.off };
      });
      wallUnits[wall] = fillWallRun(wallLen(room, wall), {
        base: plan[wall], openings: openingsByWall[wall] || [], hood: hood
      });
    });

    return { shape: shape, walls: plan, wallUnits: wallUnits, island: island, openings: ctx };
  }

  /* ---------- validator ---------- */
  function validate(L, ctx){
    var room = ctx.room, issues = [], m = {};
    var walls = { A: room.w, B: room.w, C: room.d, D: room.d };

    function layer(wall, lay){
      var src = (lay === 'wall') ? (L.wallUnits[wall]||[]) : (L.walls[wall]||[]);
      return src.filter(function(u){
        var k = LIB[u.code].kind;
        var l = (k==='wall'||k==='hood'||k==='shelf') ? 'wall' : 'base';
        return l === lay;
      }).sort(function(a,b){ return a.off-b.off; });
    }

    Object.keys(walls).forEach(function(wall){
      ['base','wall'].forEach(function(lay){
        var us = layer(wall, lay), prev = null, fillers = [];
        us.forEach(function(u){
          var w = LIB[u.code].w;
          if (prev !== null){
            var gap = u.off - prev;
            if (gap < -0.5) issues.push({ code:'overlap', wall:wall, msg:'تداخل في '+u.code });
            else if (gap > 1) fillers.push(Math.round(gap));
          }
          prev = u.off + w;
        });
        if (prev !== null && prev > walls[wall] + 0.5)
          issues.push({ code:'overflow', wall:wall, msg:'تعدّى طول الحيطة بـ' + Math.round(prev - walls[wall]) });
        m['wall_'+wall+'_'+lay] = { end: Math.round(prev||0), length: walls[wall], fillers: fillers };
      });
    });

    // aisles between facing runs
    function frontDepth(wall){
      var us = layer(wall,'base');
      return us.length ? Math.max.apply(null, us.map(function(u){ return LIB[u.code].d; })) : 0;
    }
    var dC = frontDepth('C'), dD = frontDepth('D'), dA = frontDepth('A'), dB = frontDepth('B');
    if (dC && dD){ m.aisle_CD = room.w - dC - dD; }
    if (dA && dB){ m.aisle_AB = room.d - dA - dB; }
    if (L.island){
      var isl = LIB[L.island.code];
      var frontA = dA || 60;
      m.aisle_island_back = (L.island.y - isl.d/2) - frontA;
      m.aisle_island_front = room.d - (L.island.y + isl.d/2);
    }
    ['aisle_CD','aisle_AB','aisle_island_back','aisle_island_front'].forEach(function(k){
      if (m[k] === undefined) return;
      if (m[k] < RULES.aisleHardMin) issues.push({ code:'aisle', msg:'ممر '+k+' = '+Math.round(m[k])+' سم أقل من '+RULES.aisleHardMin });
      else if (m[k] < RULES.aisleMin) issues.push({ code:'aisle_tight', msg:'ممر '+k+' = '+Math.round(m[k])+' سم أقل من '+RULES.aisleMin });
    });

    // sink under the window, hob with worktop flanks, hood over the hob
    var sink = null, hob = null, hobWall = null;
    Object.keys(L.walls).forEach(function(wall){
      (L.walls[wall]||[]).forEach(function(u){
        var k = LIB[u.code].kind;
        if (k === 'sink' && !sink) sink = { u: u, wall: wall };
        if (k === 'hob' && !hob){ hob = u; hobWall = wall; }
      });
    });
    if (!sink) issues.push({ code:'no_sink', msg:'مفيش حوض' });
    else {
      var sOff = sink.u.off, sW = LIB[sink.u.code].w;
      var inside = sink.wall === ctx.window.wall &&
        sOff >= ctx.window.off - 10 && sOff + sW <= ctx.window.off + ctx.window.w + 10;
      m.sink_under_window = inside;
      if (!inside) issues.push({ code:'sink_window', msg:'الحوض مش تحت الشباك' });
    }
    if (!hob) issues.push({ code:'no_hob', msg:'مفيش بوتاجاز' });
    else {
      var hW = LIB[hob.code].w;
      var hood = (L.wallUnits[hobWall]||[]).filter(function(u){ return LIB[u.code].kind === 'hood'; })[0];
      if (!hood) issues.push({ code:'no_hood', msg:'بوتاجاز بدون شفاط' });
      else {
        var covered = hood.off <= hob.off && hood.off + LIB[hood.code].w >= hob.off + hW;
        m.hood_covers_hob = covered;
        if (!covered) issues.push({ code:'hood', msg:'الشفاط مش مغطي البوتاجاز' });
      }
      var hus = layer(hobWall,'base');
      var left = hus.filter(function(u){ return u.off + LIB[u.code].w <= hob.off + 0.5; });
      var right = hus.filter(function(u){ return u.off >= hob.off + hW - 0.5; });
      var lw = left.length
        ? Math.max(hob.off - (left[left.length-1].off + LIB[left[left.length-1].code].w), LIB[left[left.length-1].code].w)
        : hob.off;
      var rw = right.length
        ? Math.max(right[0].off - (hob.off + hW), LIB[right[0].code].w)
        : (walls[hobWall] - hob.off - hW);
      m.hob_wall = hobWall;
      m.hob_left = Math.round(lw); m.hob_right = Math.round(rw);
      if (Math.max(lw, rw) < RULES.worktopFlank || Math.min(lw, rw) < RULES.worktopFlankOther)
        issues.push({ code:'hob_flank', msg:'سطح أقل من '+RULES.worktopFlank+' سم جانب البوتاجاز' });
      if (sink && hobWall === sink.wall){
        var cSink = sink.u.off + LIB[sink.u.code].w/2, cHob = hob.off + hW/2;
        m.sink_to_hob = Math.round(Math.abs(cHob - cSink));
        if (m.sink_to_hob < RULES.sinkToHobMin)
          issues.push({ code:'sink_hob', msg:'الحوض قريب من البوتاجاز' });
      }
    }

    if (L.shape === 'island' && !L.island)
      issues.push({ code:'no_island', msg:'مساحة الغرفة مش سامحة بجزيرة' });

    // fridge at a run end, door clearance, wall units over openings
    Object.keys(walls).forEach(function(wall){
      var us = layer(wall,'base');
      us.forEach(function(u, i){
        if (LIB[u.code].kind === 'fridge'){
          var atEnd = (i === 0 || i === us.length-1);
          m.fridge_at_end = m.fridge_at_end !== false && atEnd;
          if (!atEnd) issues.push({ code:'fridge', msg:'التلاجة في وسط رصّة ' + wall });
        }
      });
      var doorUs = (L.walls[wall]||[]).filter(function(u){
        var k = LIB[u.code].kind;
        return k!=='window' && k!=='door' && k!=='island' &&
          !(u.off + LIB[u.code].w <= ctx.door.off - RULES.doorClear || u.off >= ctx.door.off + ctx.door.w + RULES.doorClear);
      });
      if (wall === ctx.door.wall && doorUs.length)
        issues.push({ code:'door', msg:'وحدة قريبة من الباب' });
      (L.wallUnits[wall]||[]).forEach(function(u){
        if (LIB[u.code].kind !== 'wall' && LIB[u.code].kind !== 'shelf') return;
        if (wall === ctx.window.wall && !(u.off + LIB[u.code].w <= ctx.window.off || u.off >= ctx.window.off + ctx.window.w))
          issues.push({ code:'wall_over_window', msg:'وحدة علوية فوق الشباك' });
      });
    });

    return { ok: issues.filter(function(i){ return i.code!=='aisle_tight'; }).length === 0, issues: issues, metrics: m };
  }

  /* ---------- public: generate candidate layouts ---------- */
  function generate(opts){
    var ctx = {
      room: { w: opts.room.w, d: opts.room.d, h: opts.room.h || 265 },
      window: opts.window,
      door: opts.door
    };
    var order = opts.shapes || ['L','U','straight+tall','galley','island'];
    var want = opts.count || 3, out = [];
    order.forEach(function(shape){
      var L = buildShape(shape, ctx);
      var v = validate(L, ctx);
      L.validation = v;
      L.id = shape;
      L.name = NAMES[shape] || shape;
      if (v.ok) out.push(L);
    });
    return { layouts: out.slice(0, want), ctx: ctx };
  }

  /* every shape with its verdict - useful to explain why a shape was dropped */
  function candidates(opts){
    var ctx = {
      room: { w: opts.room.w, d: opts.room.d, h: opts.room.h || 265 },
      window: opts.window,
      door: opts.door
    };
    var order = opts.shapes || ['L','U','straight+tall','galley','straight','island'];
    return order.map(function(shape){
      var L = buildShape(shape, ctx);
      L.validation = validate(L, ctx);
      L.id = shape; L.name = NAMES[shape] || shape;
      return L;
    });
  }

  var NAMES = {
    'straight': 'حيطة واحدة — رصّة مستقيمة',
    'L': 'L — حيطة خلفية + حيطة جانب واحدة',
    'U': 'U — تلات حيطان',
    'straight+tall': 'حيطة واحدة + بنك تال',
    'galley': 'جاليري — رصّتين متقابلتين',
    'island': 'رصّة + جزيرة'
  };

  /* ---------- convert a layout to the designer's design state ---------- */
  function toDesign(L, ctx, base){
    var S = base ? clone(base) : {};
    S.room = S.room || clone(ctx.room);
    S.front = S.front || '#F2EDE2';
    S.counter = S.counter || '#2E2E2E';
    S.floor = S.floor || '#B98B58';
    S.handle = S.handle || 'bar';
    S.light = S.light || 'day';
    S.led = !!S.led;
    S.real = false;
    var units = [], id = 1;
    ['A','B','C','D'].forEach(function(wall){
      (L.walls[wall]||[]).forEach(function(u){ units.push(toUnit(u.code, wall, u.off, ctx.room, id++)); });
      (L.wallUnits[wall]||[]).forEach(function(u){ units.push(toUnit(u.code, wall, u.off, ctx.room, id++)); });
    });
    if (L.island){
      var b = LIB[L.island.code];
      units.push({ k:L.island.code, nm:b.nm, cat:b.cat, kind:b.kind, w:b.w, d:b.d, h:b.h, e:0,
        rot:0, x:L.island.x, y:L.island.y, hid:0, id:id++, col:null, doors:b.doors });
    }
    // openings
    var winCode = ctx.window.w >= 180 ? 'wn180' : (ctx.window.w >= 120 ? 'wn120' : 'wc60');
    units.push(toUnit(winCode, ctx.window.wall, ctx.window.off, ctx.room, id++));
    units.push(toUnit('dr90', ctx.door.wall, ctx.door.off, ctx.room, id++));
    S.units = units;
    S.nid = id;
    return S;
  }

  function encode(S){
    var json = JSON.stringify(S);
    var b64 = (typeof btoa === 'function')
      ? btoa(unescape(encodeURIComponent(json)))
      : Buffer.from(json, 'utf8').toString('base64');
    return '#' + 'd=' + b64;
  }

  return {
    LIB: LIB, RULES: RULES, NAMES: NAMES,
    generate: generate, candidates: candidates, validate: validate,
    toDesign: toDesign, toUnit: toUnit, encode: encode,
    wallLen: wallLen, startCorner: startCorner
  };
});

