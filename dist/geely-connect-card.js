const $i = {}, Ge = Symbol("uninitialized"), eo = "http://www.w3.org/1999/xhtml", zl = "@attach", to = !1;
var Pr = Array.isArray, Sl = Array.prototype.indexOf, hr = Array.prototype.includes, gn = Array.from, ro = Object.defineProperty, kt = Object.getOwnPropertyDescriptor, Ll = Object.getOwnPropertyDescriptors, Ei = Object.prototype, Il = Array.prototype, no = Object.getPrototypeOf, Jn = Object.isExtensible, Ol = Object.prototype.hasOwnProperty;
function Pl(e) {
  return typeof e == "function";
}
const He = () => {
};
function Nl(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Jl() {
  var e, t, r = new Promise((a, o) => {
    e = a, t = o;
  });
  return { promise: r, resolve: e, reject: t };
}
function Gl(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function Hl(e, t) {
  if (Array.isArray(e))
    return e;
  if (!(Symbol.iterator in Object(e))) {
    const a = Math.min(
      t,
      /** @type {ArrayLike<T>} */
      e.length
    );
    return Array.from({ length: a }, (o, l) => (
      /** @type {ArrayLike<T>} */
      e[l]
    ));
  }
  const r = [];
  for (
    const a of
    /** @type {Iterable<T>} */
    e
  )
    if (r.push(a), r.length === t) break;
  return r;
}
const he = 2, Ut = 4, ao = 1 << 24, ft = 16, lt = 32, ot = 64, io = 128, nn = 256, st = 512, ke = 2048, Ue = 4096, Ze = 8192, Ie = 16384, Nt = 32768, an = 1 << 25, qt = 65536, Gn = 1 << 17, Nr = 1 << 19, Le = 1 << 28, Wl = 1 << 20, Rr = 1 << 21, cr = 1 << 22, ut = 1 << 23, Bl = 1 << 27, gt = 1 << 26, or = Symbol("$state"), oo = Symbol("component"), Zl = Symbol("legacy props"), so = Symbol("attributes"), Hn = Symbol("class"), Wn = Symbol("style"), Bn = Symbol("text"), Zu = Symbol("hmr anchor"), ca = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Vl(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Dl(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Xl(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function lo(e) {
  return e === this.v;
}
function Fl(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function co(e) {
  return !Fl(e, this.v);
}
function Yl(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Ul(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function ql(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ql(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Kl(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function _l(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function vo(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function $l(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function ec(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function tc(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function rc(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function nc(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let dr = !1, ac = !1, da = !1, nr = [];
function ic() {
  var e = nr;
  nr = [], Nl(e);
}
function vr(e) {
  if (nr.length === 0) {
    var t = nr;
    queueMicrotask(() => {
      t === nr && ic();
    });
  }
  nr.push(e);
}
const oc = -6145;
function qe(e, t) {
  e.f = e.f & oc | t;
}
function Jr(e) {
  (e.f & st) !== 0 || e.edges === null ? qe(e, 0) : qe(e, Ue);
}
let _e = null;
function on(e) {
  _e = e;
}
function mr(e, t = !1, r) {
  _e = {
    p: _e,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      pe
    ),
    l: null
  };
}
function br(e) {
  var t = (
    /** @type {ComponentContext} */
    _e
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      zo(a);
  }
  return t.i = !0, _e = t.p, uo(e);
}
function uo(e = {}) {
  return ro(e, oo, { value: !0 }), e;
}
function fo() {
  return !0;
}
let dt = null;
function go(e, t, r, a) {
  var o = t.map(Er);
  {
    a(o);
    return;
  }
}
function sc(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function Er(e) {
  var t = he | ke;
  return pe !== null && (pe.f |= Nr), {
    ctx: _e,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: lo,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: (
      /** @type {V} */
      Ge
    ),
    wv: 0,
    parent: pe,
    ac: null
  };
}
// @__NO_SIDE_EFFECTS__
function M(e) {
  const t = /* @__PURE__ */ Er(e);
  return Ho(t), t;
}
// @__NO_SIDE_EFFECTS__
function pn(e) {
  const t = /* @__PURE__ */ Er(e);
  return t.equals = co, t;
}
function lc(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      $e(
        /** @type {Effect} */
        t[r]
      );
  }
}
function va(e) {
  var t = pe, r = e.parent;
  if (!Lt && r !== null && e.v !== Ge && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Ie | Ze)) !== 0)
    return Vl(), Jr(e), e.v;
  St(r);
  try {
    return lc(e), Yo(e);
  } finally {
    St(t);
  }
}
function sn(e) {
  var t = (
    /** @type {Derived} */
    e
  );
  if (xa(t)) {
    var r = Ke?.records, a = r?.get(t), o = a === void 0 ? null : Xo(t);
    if (a !== void 0 && qn(a.deps, a.dv, o)) {
      if (Kt(o)) return;
      r.delete(t), qo(t, a);
    } else
      va(t);
  }
}
function cc(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || (t.f & Bl) !== 0) && (t.teardown?.(), t.fn !== null && (t.teardown = He), Ca(t), ba(t));
}
function po(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ir(t);
}
let Qt = null, rr = null, Be = null, Xr = null, Te = null;
function Zn(e) {
  Te = e;
}
function ln(e) {
  var t = Te = {
    reverted_values: new Map(Te?.reverted_values),
    derived_cache: null,
    parent: Te
  };
  for (const [r, a] of e ?? []) t.reverted_values.set(r, a);
  return t;
}
function ua(e, t) {
  for (var r = Te; r !== null; r = r.parent) {
    var a = r.reverted_values;
    if (t !== void 0) {
      var o = a.get(e);
      if (o === void 0 || o.v === xr(e)) continue;
      a.set(t, {
        v: t.v,
        wv: ka(),
        e: !1,
        assigned: !1
      });
    }
    a.delete(e), r.derived_cache?.clear();
  }
}
let Rt = null;
function xr(e) {
  return e.v;
}
let Ke = null, Vn = null;
var dc = /* @__PURE__ */ new Set();
let Mr = null, _r = null;
var zi = 0, $r = 0;
function fa() {
  return ++$r;
}
let vc = 1, Tn = null, uc = 0;
const Dn = [], cn = [];
function fc(e) {
  for (let t = cn.length - 1; t >= 0; t--)
    e.wv >= cn[t] && Dn[t].push(e);
}
class Et {
  id = vc++;
  /** True as soon as `#process` was called */
  started = !1;
  linked = !0;
  /** @type {Batch | null} */
  prev = null;
  /** @type {Batch | null} */
  next = null;
  /** @type {Map<Effect, ReturnType<typeof deferred<any>>> | null} */
  async_deriveds = null;
  /**
   * The current values (and their versions) of any sources that are updated in this batch,
   * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
   * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
   * the value is an error
   * @type {Map<Value, BatchValue>}
   */
  current = /* @__PURE__ */ new Map();
  /**
   * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
   * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
   * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
   * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
   * @type {Map<Value, BatchValue>}
   */
  previous = /* @__PURE__ */ new Map();
  /**
   * Results of reactions that belong to this batch rather than to the real world:
   * deriveds evaluated in this batch's view of the world with values that are not the
   * latest ones, and block/async effects that ran while this batch was processed.
   * Effect records become global state when the batch commits (see `promote_record`)
   * @type {Map<Reaction, BatchRecord> | null}
   */
  records = null;
  /**
   * Earlier batches whose changes are part of this batch's view of the world, because
   * they intersect with it (this batch will be merged into them, see `#merge`)
   * @type {Batch[]}
   */
  folded = [];
  /**
   * When the batch is committed (and the DOM is updated), we need to remove old branches
   * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
   * Each callback maps to the writes that apply in the teardowns it causes, if it was added
   * while block effects re-ran eagerly (see `eager_block_writes`)
   * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
   */
  #e = null;
  /**
   * If a fork is discarded, we need to destroy any effects that are no longer needed
   * (see `#commit_callbacks`)
   * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
   */
  #l = null;
  /**
   * Async effects that are currently in flight
   * @type {Map<Effect, number> | null}
   */
  #t = null;
  /**
   * Effects whose async work settled, waiting to be removed from `#pending`
   * when this batch starts processing (so another batch flushing first doesn't
   * treat this batch's boundary work as rendered before it flushes)
   * @type {Effect[]}
   */
  #n = [];
  /**
   * A deferred that resolves when the batch is committed, used with `settled()`
   * TODO replace with Promise.withResolvers once supported widely enough
   * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
   */
  #a = null;
  /**
   * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
   * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
   * was deferred because it has pending work (see `#defer_effects`)
   * @type {Map<Effect, number> | null}
   */
  #i = null;
  /**
   * Effects that were scheduled in this batch but not yet 'resolved' into the
   * root effects that need to be flushed. Resolving — the upwards traversal that
   * stamps ancestor branches/roots with the pass's `traversal_version` (see `#resolve`) —
   * is deferred until the batch is processed.
   * May contain duplicates — deduplication happens during resolving
   * @type {Effect[]}
   */
  #r = [];
  /**
   * Branches that still exist, but will be destroyed when this batch
   * is committed — we skip over these during `#process`
   * @type {Set<Effect> | null}
   */
  #o = null;
  /**
   * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
   * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
   * @type {Set<Effect> | null}
   */
  #s = null;
  is_fork = !1;
  /**
   * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
   * continues as part of that one
   * @type {Batch | null}
   */
  merged = null;
  /**
   * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
   * Requests belong to this batch because a synchronous derived can abort outside traversal,
   * before an unrelated batch is processed (e.g. a fork being committed).
   * @type {Set<Batch> | null}
   */
  merge_requests = null;
  #j = !1;
  #d = !1;
  constructor() {
    rr === null ? Qt = rr = this : (rr.next = this, this.prev = rr), rr = this;
  }
  #A() {
    return !1;
  }
  /**
   * Whether `effect` is a branch that this batch skips, that only exists offscreen for other batches,
   * or that a batch whose writes are part of this batch's view skips (unless this batch selected it)
   * @param {Effect} effect
   */
  #v(t) {
    if (this.#o?.has(t)) return !0;
    if (this.#s?.has(t)) return !1;
    if ((t.f & Le) !== 0) return !0;
    for (var r = this.folded.length - 1; r >= 0; r--) {
      var a = this.folded[r];
      if (a.#o?.has(t)) return !0;
      if (a.#s?.has(t)) return !1;
    }
    return !1;
  }
  /**
   * Whether `effect` is inside a branch that this batch skips, i.e. doesn't exist in its view of the world
   * @param {Effect} effect
   */
  is_skipped(t) {
    for (var r = (
      /** @type {Effect | null} */
      t
    ); r !== null; r = r.parent)
      if (this.#v(r)) return !0;
    return !1;
  }
  /**
   * Whether async work in `effect` holds up this batch — or, with `root`, the boundary whose content `root` is.
   * It doesn't if the effect is inside a branch that this batch skips (the branch is going to be destroyed),
   * or inside a boundary that is pending (which shows its pending snippet in the meantime).
   * Unlike a skipped branch, the content of a pending boundary does exist in the view of the batch: its
   * effects are still re-validated (see `#revalidate`), they just don't keep the batch from committing
   * @param {Effect} effect
   * @param {Effect | null} [root]
   */
  is_blocked_by(t, r = null) {
    return !1;
  }
  /**
   * Whether `root` (a boundary's `#main_effect`) exists and has no blocking pending async work in this batch's view
   * @param {Effect} root
   */
  is_boundary_ready(t) {
    return !0;
  }
  /**
   * @param {Effect} effect
   */
  skip_effect(t) {
    (this.#o ??= /* @__PURE__ */ new Set()).add(t), this.#s?.delete(t);
  }
  /**
   * @param {Effect} effect
   */
  unskip_effect(t) {
    (this.#o?.delete(t) || !this.#s?.has(t) && ((t.f & Le) !== 0 || dr)) && this.revalidate_branch(t), (this.#s ??= /* @__PURE__ */ new Set()).add(t);
  }
  /**
   * Sync mode only (remove once non-async mode is removed)
   */
  get has_skipped_branches() {
    return this.#o !== null && this.#o.size > 0;
  }
  /**
   * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
   * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
   * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
   * inside a branch while it was skipped?
   * @param {Effect} effect
   */
  unskip_new_effect(t) {
    (this.#s ??= /* @__PURE__ */ new Set()).add(t);
  }
  /**
   * @param {Effect} effect
   */
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var a = r.f;
      (a & (Ie | Ze)) === 0 && !this.#v(r) && ((a & (lt | ot | Gn)) === 0 && r.fn !== null && this.schedule(r, Ue), this.revalidate_branch(r));
    }
  }
  /**
   * Convert the effects that were scheduled in this batch into the root effects
   * that need to be traversed, stamping the path to each effect with `version`
   * (in `wv` on ancestor branches/roots) so that the traversal can find them.
   * Because stamps are scoped to a single traversal pass, skipped, detached,
   * inert, or erroring branches can never leak markers to later passes.
   * @param {number} version
   * @returns {Effect[]}
   */
  #g(t) {
    var r = [];
    for (const c of this.#r)
      if (!((c.f & (Ie | Ze)) !== 0 || (c.f & (ke | Ue)) === 0)) {
        for (var a = c, o = !1; a.parent !== null; ) {
          a = a.parent;
          var l = a.f;
          if ((l & (ot | lt)) !== 0) {
            if (a.wv === t) {
              o = !0;
              break;
            }
            a.wv = t;
          }
        }
        o || r.push(a);
      }
    return this.#r = [], r;
  }
  #u() {
    for (var t = this; t !== null; )
      t = t.#w();
  }
  /**
   * Processes this batch and returns the batch that needs to be processed next, if any
   * @returns {Batch | null}
   */
  #w() {
    if (Be = Xr = this, this.#t !== null && this.#n.length > 0) {
      for (const A of this.#n) {
        var t = this.#t.get(A) ?? 0;
        t <= 1 ? this.#t.delete(A) : this.#t.set(A, t - 1);
      }
      this.#n.length = 0;
    }
    if (Te?.derived_cache?.clear(), this.started = !0, Tn = this.id, this.#i !== null) {
      for (const [A, C] of this.#i) this.#b(A, C);
      this.#i.clear();
    }
    this.activate();
    for (var r = Mr = [], a = [], o = _r = []; this.#r.length > 0; ) {
      zi++ > 1e3 && (this.#f(), pc());
      var l = ++uc, c = this.#g(l);
      Dn.push(c), cn.push(l);
      try {
        for (let A = 0; A < c.length; A++) {
          var s = c[A];
          (s.f & Ie) === 0 && this.#h(s, r, a, l);
        }
      } catch (A) {
        const C = this.#A();
        if (C)
          this.#c(a), this.#c(r), this.#c(this.#r), this.#c(o);
        else {
          for (const T of this.#r)
            qe(T, 0);
          for (const T of o)
            qe(T, 0);
        }
        this.#r = [];
        for (const T of c)
          ho(T);
        throw C || this.discard(), A;
      } finally {
        Dn.pop(), cn.pop();
      }
      if (this.#r.length > 0) {
        for (const A of a) this.#r.push(A);
        for (const A of r) this.#r.push(A);
        a.length = 0, r.length = 0;
      }
    }
    if (Be = null, o.length > 0) {
      var v = Et.ensure();
      for (const A of o)
        (A.f & (ke | Ue)) !== 0 && v.schedule(A, Ue);
    }
    if (Mr = null, _r = null, this.merge_requests !== null && this.merge_requests.size > 0) {
      const A = Array.from(this.merge_requests, sc).filter((C) => C !== this && C.linked && !C.is_fork).sort((C, T) => C.id - T.id);
      if (this.merge_requests.clear(), A.length > 0) {
        this.#c(a), this.#c(r);
        for (var i = this, d = A.length; d--; ) {
          var u = A[d];
          u !== i && (u.#k(i), i = u);
        }
        return i;
      }
    }
    const m = this.#y();
    if (m)
      return this.#c(a), this.#c(r), m.#k(this), m;
    this.#C(!0), this.#x(this.#e);
    var w = Fr, g = sr;
    try {
      Fr = !0;
      var y = Si(a);
      Si(r, y);
    } finally {
      Fr = w, sr = g;
    }
    this.#a?.resolve();
    var b = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Be
    );
    if (!this.#t?.size && (this.#r.length === 0 || b !== null) && this.#f(), b !== null && Te !== null)
      for (const [A, C] of Te.reverted_values)
        b.previous.get(A)?.wv !== C.wv && Te.reverted_values.delete(A);
    return b;
  }
  /**
   * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
   * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
   * of their dependencies differ from the ones they last saw (in this batch's view of the world)
   * @param {Iterable<Source>} sources
   */
  #p(t) {
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   * @param {number} version
   */
  #h(t, r, a, o) {
    t.wv = o - 1;
    for (var l = t.first; l !== null; ) {
      var c = l.f, s = (c & (lt | ot)) !== 0, v = s && l.wv < o, i = v || (c & (Ze | Gn)) !== 0 || this.#v(l);
      if (!i && l.fn !== null) {
        s ? (c & ot) !== 0 && (l.wv = o - 1) : (c & Ut) !== 0 ? r.push(l) : (c & Wl) !== 0 ? a.push(l) : xa(l) && Ir(l);
        var d = l.first;
        if (d !== null) {
          l = d;
          continue;
        }
      }
      for (; l !== null; ) {
        var u = l.next;
        if (u !== null) {
          l = u;
          break;
        }
        l = l.parent;
      }
    }
  }
  #y() {
    for (var t = this.prev; t !== null; t = t.prev)
      if (!t.is_fork && this.#M(t)) return t;
    return null;
  }
  /** @param {Batch} batch */
  #M(t) {
    for (const r of this.current.keys())
      if (t.current.has(r)) return !0;
    return !1;
  }
  /**
   * Take over the writes of a later batch that depends on this one, because it finished first
   * or aborted one of this batch's runs.
   * Values it produced (async results, deriveds) remain valid; block effects select their
   * branches again for this batch, if needed (their selections are keyed by batch)
   * @param {Batch} batch
   */
  #k(t) {
    if (t.merge_requests !== null) {
      for (const a of t.merge_requests) (this.merge_requests ??= /* @__PURE__ */ new Set()).add(a);
      t.merge_requests.clear();
    }
    for (const [a, o] of t.current) {
      if (!this.previous.has(a)) {
        const l = t.previous.get(a);
        l && this.previous.set(a, l);
      }
      this.current.set(a, o);
    }
    for (const [a, o] of t.records ?? [])
      (a.f & ft) === 0 && (this.records?.get(a), (this.records ??= /* @__PURE__ */ new Map()).set(a, o), t.records?.delete(a));
    if (t.#n.length > 0) {
      for (const a of t.#n)
        this.#n.push(a);
      t.#n.length = 0;
    }
    if (t.#i !== null) {
      for (const [a, o] of t.#i)
        this.#m(a, o);
      t.#i.clear();
    }
    const r = () => t.discard();
    this.oncommit(r), this.ondiscard(r), t.merged = this, t.#f();
  }
  /**
   * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  #m(t, r) {
    (r === ke || this.#i?.get(t) !== ke) && (this.#i ??= /* @__PURE__ */ new Map()).set(t, r);
  }
  /**
   * @param {Effect[]} effects
   */
  #c(t) {
    for (var r = 0; r < t.length; r += 1) {
      var a = t[r], o = a.f & (ke | Ue);
      o !== 0 && (this.#m(a, a.dv === null ? Ue : o), qe(a, 0));
    }
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values (and versions).
   * The source itself is only updated if this is its latest value, i.e. unless this
   * is a fork (whose writes only exist in its own view of the world) or a later batch
   * already wrote to it (e.g. because an async expression resolved in an earlier batch).
   * @param {Value} source
   * @param {any} value
   * @param {boolean} same whether the value equals the real one (it can, if this batch sees another one, see
   * `internal_set`) — in which case the source isn't updated, and the value gets the same version
   * @param {boolean} [error] whether the value is an error (thrown when read, see `runtime.js#get`)
   * @param {Effect[] | null} [updated_during_traversal]
   */
  capture(t, r, a, o = !1, l = null) {
    var c = this.previous.get(t), s = mc(this, t);
    c === void 0 && (c = s?.previous.get(t), c === void 0 && (t.v !== Ge || (t.f & (he | cr)) === 0) && (c = {
      v: t.v,
      wv: t.wv,
      e: (t.f & ut) !== 0,
      assigned: (t.f & gt) !== 0
    }), c !== void 0 && this.previous.set(t, c)), Lt ? ua(t) : c !== void 0 && (Te?.reverted_values.set(t, c), Te?.derived_cache?.clear());
    var v = {
      v: r,
      wv: a ? t.wv : ka(),
      e: o,
      // a write to a derived is an assignment
      assigned: (t.f & he) !== 0,
      async: (t.f & cr) !== 0
    };
    this.current.set(t, v), Fr && (sr ??= /* @__PURE__ */ new Set()).add(t), a && ya(), !this.is_fork && s !== null && s.previous.set(t, v), !this.is_fork && !a && s === null && bc(t, v), a || ($r++, this.mark(t, ke, l));
  }
  deactivate() {
    Be = Xr = Ke = null;
  }
  flush() {
    var t = ln(this.previous);
    try {
      this.#u(), dr && dc.size > 0;
    } finally {
      zi = 0, Vn = null, Mr = null, _r = null, Te = t.parent, this.deactivate();
    }
  }
  discard() {
    this.#x(this.#l), this.#f(), this.#a?.resolve();
  }
  #T() {
  }
  /**
   * Make this batch's writes the real world, part of every other batch's view (see `#commit`).
   * If it has pending work it stays linked, coming first from now on (see `#move_to_front`)
   */
  commit_writes() {
  }
  /**
   * @param {Effect} effect
   */
  increment(t) {
  }
  /**
   * @param {Effect} effect
   */
  decrement(t) {
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    (this.#e ??= /* @__PURE__ */ new Map()).set(
      t,
      Bt?.size ? Bt : null
    );
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    (this.#l ??= /* @__PURE__ */ new Map()).set(
      t,
      Bt?.size ? Bt : null
    );
  }
  /**
   * Runs the commit/discard callbacks.
   * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
   * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
   * run's view, like they would have during the run: of the values that the current teardown context
   * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
   * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
   * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null} callbacks
   */
  #x(t) {
    t === null || t.size === 0 || (yn(() => {
      for (const [a, o] of t) {
        if (o === null) {
          a(this);
          continue;
        }
        var r = ln();
        for (const [l, c] of o)
          r.reverted_values.has(l) && r.reverted_values.set(l, c);
        try {
          a(this);
        } finally {
          Te = r.parent;
        }
      }
    }), t.clear());
  }
  settled() {
    return (this.#a ??= Jl()).promise;
  }
  static ensure() {
    if (Be === null) {
      const t = Be = new Et();
      Xr === null && vr(() => {
        t.started || t.flush();
      });
    }
    return Be;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    Be = this, Ke = this, Tn !== this.id && (Tn = null);
  }
  /**
   * Run in this batch's view without changing the caller's read context.
   * The current batch is left intact, just as with `ensure()` — writes and newly
   * created effects still need to be flushed after returning to the caller.
   * @template T
   * @param {() => T} fn
   * @returns {T}
   */
  with_view(t) {
    return Ke === this ? t() : wc(() => (this.activate(), t()));
  }
  /**
   * The record of `reaction` in this batch's view of the world, i.e. that of this batch
   * or of the (earlier) batches whose changes it includes, if any
   * @param {Reaction} reaction
   * @returns {BatchRecord | undefined}
   */
  get_record(t) {
    var r = this.records?.get(t);
    return r;
  }
  /**
   * @param {Value} signal
   * @param {number} status should be DIRTY or MAYBE_DIRTY
   * @param {Effect[] | null} [updated_during_traversal]
   * @returns {void}
   */
  mark(t, r, a = null) {
    var o = t.reactions;
    if (o !== null)
      for (var l = o.length, c = 0; c < l; c++) {
        var s = o[c], v = s.f, i = (v & ke) === 0;
        if ((v & he) !== 0) {
          i && qe(s, r);
          var d = (
            /** @type {Derived} */
            s
          );
          d.mv !== $r && (d.mv = $r, this.mark(d, Ue, a));
        } else if (i) {
          var u = (
            /** @type {Effect} */
            s
          );
          (v & ft) !== 0 && Ot !== null && (qe(u, r), Ot.add(u)), a !== null ? (qe(u, r), a.push(u)) : this.schedule(u, r);
        }
      }
  }
  /**
   * Schedule `effect` to be (re-)validated when this batch is processed.
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  schedule(t, r) {
    if (Vn = t, Xr === this || !this.started && !this.is_fork && t === ue) {
      this.#b(t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && Ke === null) {
      this.#b(t, r);
      return;
    }
    (t.f & Rr) === 0 && (r = Ue), this.#m(t, r);
  }
  /**
   * @param {Effect} effect
   * @param {number} status
   */
  #b(t, r) {
    (t.f & ke) === 0 && qe(t, r), this.#r.push(t);
  }
  /** @param {boolean} commit whether the effects' runs become global state */
  #C(t = !1) {
    var r = this.records;
    if (r !== null) {
      this.records = null;
      for (const [o, l] of r)
        if ((o.f & (he | Ie)) === 0) {
          var a = !1;
          t && !a && qo(o, l), $c(o);
        }
    }
  }
  /**
   * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
   * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
   * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
   */
  #R() {
  }
  #f() {
    if (this.linked) {
      var t = this.prev, r = this.next;
      t === null ? Qt = r : t.next = r, r === null ? rr = t : r.prev = t, this.linked = !1, this.#C();
    }
  }
}
let gc = null;
function pc() {
  try {
    _l();
  } catch (e) {
    mn(e, Vn);
  }
}
var Fr = !1, sr = null;
let Ot = null, Bt = null;
function hc(e) {
  if ((e.f & (Ut | Nt)) !== Ut) return !1;
  for (var t = e.b; t !== null; t = t.parent)
    if (t.is_pending)
      return t.defer_effect(e), !0;
  return !1;
}
function Si(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var a = 0; a < r; ) {
    var o = e[a++];
    if ((o.f & (Ie | Ze)) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !Be?.is_skipped(o) && !hc(o) && xa(o)) {
      Ot = /* @__PURE__ */ new Set();
      var l = Sr;
      if (Ir(o), o.edges === null && o.first === null && o.nodes === null && o.teardown === null && o.ac === null && An(o), Ot?.size > 0) {
        var c = Te;
        t !== null && ln(t);
        var s = Bt;
        Bt = new Map(t);
        try {
          for (const i of Ot) {
            if ((i.f & (Ie | Ze)) !== 0 || Be?.is_skipped(i)) continue;
            const d = [i];
            let u = i.parent;
            for (; u !== null; )
              Ot.has(u) && (Ot.delete(u), d.push(u)), u = u.parent;
            for (let m = d.length - 1; m >= 0; m--) {
              const w = d[m];
              (w.f & (Ie | Ze)) !== 0 || Be?.is_skipped(w) || Ir(w);
            }
          }
        } finally {
          Bt = s, Ot?.clear(), Te = c;
        }
      }
      if (Sr !== l && Be !== null && sr !== null)
        for (const i of sr) {
          var v = Be.current.get(i);
          v !== void 0 && v.wv > l && (t ??= /* @__PURE__ */ new Map()).set(i, v);
        }
    }
    sr?.clear();
  }
  return Ot = null, t;
}
function mc(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); )
    r = r.next;
  return r;
}
function bc(e, t) {
  ya(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | ut : e.f & ~ut, (e.f & he) !== 0 && (e.f |= gt, Jr(
    /** @type {Derived} */
    e
  ));
}
let Ac = !1;
function wc(e) {
  var t = Ke;
  Ke = null;
  try {
    return e();
  } finally {
    Ke = t;
  }
}
function ho(e, t) {
  qe(e, 0);
  for (var r = e.first; r !== null; )
    ho(r), r = r.next;
}
function dn(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: lo,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function it(e, t) {
  const r = dn(e);
  return Ho(r), r;
}
// @__NO_SIDE_EFFECTS__
function yc(e, t = !1, r = !0) {
  const a = dn(e);
  return t || (a.equals = co), a;
}
function en(e) {
  if (ue !== null) {
    var t = ue.f;
    ((t & Gn) !== 0 || !jt && (t & (he | ft | cr)) !== 0) && fo() && (Tt === null || !Tt.has(e)) && rc();
  }
}
function at(e, t, r = !1) {
  return en(e), Ht(e, t, r);
}
function Ht(e, t, r = !1) {
  let a = r ? mt(t) : t;
  return Xn(e, a, _r);
}
function Xn(e, t, r = null) {
  var a = e.equals(t) && (e.f & ut) === 0, o = Rt?.get(e);
  if (!a || o !== void 0) {
    var l = Et.ensure();
    (e.f & (he | ke | gt)) === (he | ke) && va(
      /** @type {Derived} */
      e
    ), l.capture(e, t, a, !1, r), pe !== null && (pe.f & (ke | Ue | lt | ot)) === 0 && Fc(e);
  } else Lt && ua(e);
  return t;
}
function Li(e) {
  Ht(e, e.v + 1);
}
function Ii(e) {
  var t = Lt && e.wv <= wn ? Te?.reverted_values.get(e) : void 0;
  return (t ?? Rt?.get(e) ?? e).v;
}
function mt(e) {
  if (typeof e != "object" || e === null || or in e || oo in e)
    return e;
  const t = no(e);
  if (t !== Ei && t !== Il)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Pr(e), o = /* @__PURE__ */ it(0), l = Yt, c = (i) => {
    if (Yt === l)
      return i();
    var d = ue, u = Yt;
    pt(null), Ni(l);
    var m = i();
    return pt(d), Ni(u), m;
  }, s = (
    /** @type {any} */
    e
  );
  a && r.set("length", /* @__PURE__ */ it(
    /** @type {any[]} */
    e.length
  ));
  var v = (i, d) => c(() => {
    var u = d?.writable ? d.value : Ge, m = /* @__PURE__ */ it(u);
    try {
      m.v = mt(u);
    } catch {
    }
    return m;
  });
  return new Proxy(s, {
    defineProperty(i, d, u) {
      (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && ec(), en(o);
      var m = r.get(d);
      return m === void 0 ? c(() => {
        var w = /* @__PURE__ */ it(u.value);
        return r.set(d, w), w;
      }) : Ht(m, u.value, !0), !0;
    },
    deleteProperty(i, d) {
      en(o);
      var u = r.get(d);
      if (u === void 0) {
        var m = kt(i, d);
        if (m === void 0) return !0;
        u = v(d, m), r.set(d, u);
      } else if (xr(u) === Ge)
        return Lt && ua(u, o), !0;
      return Ht(u, Ge), Li(o), !0;
    },
    get(i, d, u) {
      if (d === or)
        return e;
      var m = r.get(d);
      if (m === void 0) {
        var w = d in i, g = w ? kt(i, d) : void 0;
        (!w || g?.writable || !g && ue !== null) && (m = c(() => {
          var b = g ? mt(i[d]) : Ge, A = /* @__PURE__ */ it(b);
          return A;
        }), r.set(d, m));
      }
      if (m !== void 0) {
        var y = n(m);
        return y !== Ge ? y : Reflect.get(
          t,
          d,
          u
        );
      }
      return Reflect.get(i, d, u);
    },
    getOwnPropertyDescriptor(i, d) {
      this.has?.(i, d);
      var u = Reflect.getOwnPropertyDescriptor(i, d), m = r.get(d);
      if (m === void 0 && u === void 0 && ue !== null && (m = v(d, u), r.set(d, m)), m !== void 0) {
        var w = n(m);
        if (w === Ge)
          return;
        if (u && "value" in u)
          u.value = w;
        else
          return {
            enumerable: !0,
            configurable: !0,
            value: w,
            writable: !0
          };
      }
      return u;
    },
    has(i, d) {
      if (d === or)
        return !0;
      var u = r.get(d), m = u === void 0 && Reflect.has(i, d);
      if (u !== void 0 || (pe !== null || ue !== null) && (!m || kt(i, d)?.writable)) {
        u === void 0 && (u = c(() => {
          var g = m ? mt(i[d]) : Ge, y = /* @__PURE__ */ it(g);
          return y;
        }), r.set(d, u));
        var w = n(u);
        return w !== Ge || d in t;
      }
      return m;
    },
    set(i, d, u, m) {
      en(o);
      var w = r.get(d), g = kt(i, d), y = w === void 0 ? g !== void 0 : xr(w) !== Ge;
      if (!y && g === void 0 && d in i) {
        var b = kt(t, d) ?? kt(Ei, d);
        if (!b?.writable || !Jn(i)) return !0;
      }
      if (a && d === "length")
        for (var A = u; A < xr(
          /** @type {Source<number>} */
          w
        ); A += 1) {
          var C = r.get(A + "");
          C === void 0 && A in i && (C = v(A + "", kt(i, A)), r.set(A + "", C)), C !== void 0 && Ht(C, Ge);
        }
      if (w === void 0)
        (!y || g?.writable) && (w = v(d, g), Ht(w, mt(u)), r.set(d, w));
      else {
        var T = c(() => mt(u));
        Ht(w, T);
      }
      if (g?.set && g.set.call(m, u), !y) {
        if (a && typeof d == "string") {
          var E = (
            /** @type {Source<number>} */
            r.get("length")
          ), ae = Number(d);
          Number.isInteger(ae) && ae >= xr(E) && Ht(E, ae + 1);
        }
        Li(o);
      }
      return !0;
    },
    ownKeys(i) {
      n(o);
      var d = Reflect.ownKeys(i).filter((w) => {
        var g = r.get(w);
        return g === void 0 || Ii(g) !== Ge;
      });
      for (var [u, m] of r)
        Ii(m) !== Ge && !Ol.call(i, u) && d.push(u);
      return d;
    },
    setPrototypeOf() {
      tc();
    }
  });
}
function Fn(e) {
  try {
    if (e !== null && typeof e == "object" && or in e)
      return e[or];
  } catch {
  }
  return e;
}
function mo(e, t) {
  return Object.is(Fn(e), Fn(t));
}
var Oi, bo = vo, Ao = vo;
function kc() {
  if (Oi === void 0) {
    Oi = window;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    bo = kt(t, "firstChild").get, Ao = kt(t, "nextSibling").get, Jn(e) && (e[Hn] = void 0, e[so] = null, e[Wn] = void 0, e.__e = void 0), Jn(r) && (r[Bn] = void 0);
  }
}
function xc(e) {
  return document.createTextNode(e);
}
function ur() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Ct(e) {
  return (
    /** @type {TemplateNode | null} */
    bo.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Gr(e) {
  return (
    /** @type {TemplateNode | null} */
    Ao.call(e)
  );
}
function h(e, t) {
  return /* @__PURE__ */ Ct(e);
}
function Ye(e, t = !1) {
  {
    var r = /* @__PURE__ */ Ct(e);
    return Mc(r) && Co(r) === "" ? /* @__PURE__ */ Gr(r) : r;
  }
}
function J(e, t = !1) {
  return /* @__PURE__ */ Ct(e);
}
function f(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Gr(a);
  return a;
}
function Cc(e) {
  e.textContent = "";
}
function wo() {
  if (Bt === null) return !1;
  var e = (
    /** @type {Effect} */
    pe.f
  );
  return (e & Nt) !== 0;
}
function yo(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function zr() {
  return document.createDocumentFragment();
}
function jc(e = "") {
  return document.createComment(e);
}
function ga(e, t, r = "") {
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function Mc(e) {
  return e instanceof Comment;
}
function Zt(e) {
  return e.nodeName;
}
function pa(e) {
  return (
    /** @type {TemplateNode | null} */
    e.lastChild
  );
}
function ko(e) {
  return (
    /** @type {TemplateNode | null} */
    e.parentNode
  );
}
function zt(e, t) {
  return e.appendChild(t);
}
function hn(e, t) {
  e.before(t);
}
function xo(e) {
  e.remove();
}
function Tc(e, t) {
  return (
    /** @type {ChildNode} */
    e.removeChild(t)
  );
}
function Rc(e, t) {
  e.textContent = t;
}
function Ec(e, t) {
  e.nodeValue = t;
}
function Co(e) {
  return e.nodeValue;
}
function Yn(e, t) {
  e.value = t ?? "";
}
function jo(e, t) {
  e.checked = t;
}
function zc(e, t) {
  const r = e.value;
  e.defaultValue = t, e.value = r;
}
function Sc(e, t) {
  const r = e.checked;
  e.defaultChecked = t, e.checked = r;
}
function Un(e, t) {
  return e.getAttribute(t);
}
function Ft(e, t) {
  e.removeAttribute(t);
}
function Mo(e, t) {
  return e.hasAttribute(t);
}
function Lc(e, t) {
  e.innerHTML = t;
}
function To(e, t) {
  return document.importNode(e, t);
}
function Ic(e, t, r, a) {
  e.addEventListener(t, r, a);
}
function Ro(e, t, r, a) {
  e.removeEventListener(t, r, a);
}
function Oc(e, t, r, a) {
  e.style.setProperty(t, r, a);
}
function Pc(e, t) {
  e.style.removeProperty(t);
}
function Nc(e, t) {
  e.style.cssText = t;
}
function Jc(e, t, r) {
  e.classList.toggle(t, r);
}
function Gc(e) {
  var t = pe;
  if (t === null)
    return e;
  if ((t.f & Nt) === 0 && (t.f & Ut) === 0)
    throw e;
  mn(e, t);
}
function mn(e, t) {
  if (e === $i)
    throw e;
  if (!(t !== null && (t.f & Ie) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & io) !== 0 && (t.f & (Ie | an)) === 0) {
        if ((t.f & Nt) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (r) {
          e = r;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
function Hc(e) {
  pe === null && (ue === null && Kl(), Ql()), Lt && ql();
}
function Wc(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Dt(e, t) {
  var r = pe;
  r !== null && (r.f & Ze) !== 0 && (e |= Ze);
  var a = {
    ctx: _e,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | ke | st,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null,
    r: dt
  }, o = a;
  if ((e & Ut) !== 0)
    Mr !== null ? Mr.push(a) : Et.ensure().schedule(a, ke);
  else if (t !== null) {
    try {
      Ir(a);
    } catch (c) {
      throw $e(a), c;
    }
    o.edges === null && o.teardown === null && o.nodes === null && o.first === o.last && // either `null`, or a singular child
    (o.f & Nr) === 0 && (o = o.first, (e & ft) !== 0 && (e & qt) !== 0 && o !== null && (o.f |= qt));
  }
  if (o !== null && (o.parent = r, r !== null && Wc(o, r), ue !== null && (ue.f & he) !== 0 && (e & ot) === 0)) {
    var l = (
      /** @type {Derived} */
      ue
    );
    (l.effects ??= []).push(o);
  }
  return a;
}
function Bc() {
  return ue !== null && !jt;
}
function Eo(e) {
  const t = Dt(0, null);
  return qe(t, 0), t.teardown = e, t;
}
function ha(e) {
  Hc();
  var t = (
    /** @type {Effect} */
    pe.f
  ), r = !ue && (t & lt) !== 0 && _e !== null && !_e.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      _e
    );
    (a.e ??= []).push(e);
  } else
    return zo(e);
}
function zo(e) {
  return Dt(Ut, e);
}
function Zc(e) {
  Et.ensure();
  const t = Dt(ot | Nr, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? fr(t, () => {
      $e(t), a(void 0);
    }) : ($e(t), a(void 0));
  });
}
function bn(e) {
  return Dt(Ut, e);
}
function z(e, t = [], r = [], a = []) {
  go(a, t, r, (o) => {
    Dt(0, () => {
      e(...o.map(n));
    });
  });
}
function ma(e, t = 0) {
  var r = Dt(ft | t, e);
  return r;
}
function So(e, t = 0) {
  var r = Dt(ao | t, e);
  return r;
}
function Mt(e) {
  return Dt(lt | Nr, e);
}
function Lo(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = Lt, a = wn, o = Te, l = ue;
    Pi(!0), pt(null);
    try {
      t.call(null);
    } catch (c) {
      mn(c, e.parent);
    } finally {
      Pi(r, a), Zn(o), pt(l);
    }
  }
}
function ba(e, t = !1, r = null) {
  var a = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); a !== null; ) {
    var o = a.next;
    (a.f & ot) !== 0 ? (r !== null && An(a), Io(a)) : $e(a, t), a = o;
  }
}
function Vc(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & ot) !== 0 ? (An(t), Io(t)) : (t.f & lt) === 0 && $e(t), t = r;
  }
}
function Io(e) {
  e.parent = e.prev = e.next = null, fc(e);
}
function $e(e, t = !0) {
  var r = !1;
  try {
    t && e.nodes !== null && e.nodes.end !== null && (Dc(
      e.nodes.start,
      /** @type {TemplateNode} */
      e.nodes.end
    ), r = !0), e.f |= an, ba(e, t && !r), Ca(e);
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const l of a)
        l.stop();
    Lo(e);
  } finally {
  }
  e.f ^= an, e.f |= Ie;
  var o = e.parent;
  o !== null && o.first !== null && An(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Dc(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Gr(e);
    xo(
      /** @type {ChildNode} */
      e
    ), e = r;
  }
}
function An(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function fr(e, t, r = !0) {
  var a = [];
  e.f |= nn, Oo(e, a, !0);
  var o = () => {
    r && $e(e), t && t();
  }, l = a.length;
  if (l > 0) {
    var c = Te, s = () => {
      if (!--l) {
        var i = Te;
        try {
          c && (c.derived_cache?.clear(), Zn(c)), o();
        } finally {
          c && Zn(i);
        }
      }
    };
    for (var v of a)
      v.out(s);
  } else
    o();
}
function Oo(e, t, r) {
  if ((e.f & Ze) === 0) {
    e.f ^= Ze;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const s of a)
        (s.is_global || r) && t.push(s);
    for (var o = e.first; o !== null; ) {
      var l = o.next;
      if ((o.f & (ot | Le)) === 0) {
        var c = (o.f & qt) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (o.f & lt) !== 0 && (e.f & ft) !== 0;
        Oo(o, t, c ? r : !1);
      }
      o = l;
    }
  }
}
function Vt(e) {
  if ((e.f & (nn | Ze)) !== 0) {
    var t = (e.f & Le) === 0;
    t && (e.f &= ~nn), Po(e, !0, t);
  }
}
function Po(e, t, r) {
  e.f &= ~Ze;
  var a = dr;
  ((e.f & (ke | Ue)) !== 0 || a) && Et.ensure().schedule(e, Ue);
  for (var o = e.first; o !== null; ) {
    var l = o.next, c = (o.f & qt) !== 0 || (o.f & lt) !== 0;
    (o.f & (nn | ot | Le)) === 0 && Po(o, c ? t : !1, r), o = l;
  }
  var s = e.nodes && e.nodes.t;
  if (r && s !== null)
    for (const v of s)
      (v.is_global || t) && v.in();
}
function No(e, t) {
  if (e.nodes)
    try {
      for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
        var o = r === a ? null : /* @__PURE__ */ Gr(r);
        zt(t, r), r = o;
      }
    } finally {
    }
}
function Xc(e, t) {
  if (t) {
    const r = document.body;
    e.autofocus = !0, vr(() => {
      document.activeElement === r && e.focus();
    });
  }
}
function Aa(e) {
  var t = ue, r = pe;
  pt(null), St(null);
  try {
    return e();
  } finally {
    pt(t), St(r);
  }
}
function Jo(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || Fn(r) === t) : e.includes(t);
}
let Lt = !1, wn = 0;
function Pi(e, t = Sr) {
  Lt = e, wn = t;
}
let Go = { v: void 0, wv: 0, e: !1, assigned: !1 }, ue = null, tn = null, jt = !1;
function pt(e) {
  ue = e;
}
let pe = null;
function St(e) {
  pe = e;
}
let Tt = null;
function Ho(e) {
  ue !== null && ((ue.f & Rr) !== 0 || (ue.f & he) !== 0) && (Tt ??= /* @__PURE__ */ new Set()).add(e);
}
let Ce = null, Tr = null, yt = null;
function Fc(e) {
  tn !== null && (yt ??= []).push(e);
}
let Sr = 1;
const Wo = [];
let vt = 1, lr = 1;
function wa() {
  return lr - vt - (Ce === null ? 0 : Ce.length);
}
let Yc = 0, Yt = 0;
function Ni(e) {
  Yt = e;
}
let Lr = 0, Bo = null, vn = 0;
function ya() {
  (Lr !== 0 || Rt !== null) && (Bo?.clear(), vn = fa());
}
function Uc() {
  Lr = 0, Bo = null;
}
function ka(e = !1) {
  return e || ya(), ++Sr;
}
function Zo(e) {
  return sn(e), e.wv;
}
function qn(e, t, r = null) {
  if (e !== null)
    for (var a = 0; a < t.length; a++) {
      var o = Zo(e[a]);
      if (Kt(r)) return !0;
      if (o !== t[a]) return !1;
    }
  return !0;
}
function Vo(e, t, r = null, a = null) {
  if (e !== null)
    for (var o = 0; o < e.length; o++) {
      if (Kt(r)) return !1;
      var l = e[o];
      if ((l.f & he) === 0) {
        if (Zo(l) > t) return !0;
        continue;
      }
      var c = (
        /** @type {Derived} */
        l
      );
      if (sn(
        /** @type {Derived} */
        l
      ), Kt(r)) return !1;
      if (c.wv > t) {
        var s = c === l ? (l.f & gt) !== 0 : !("dv" in c);
        if (s) return !0;
        if (a === null)
          a = /* @__PURE__ */ new Set();
        else if (a.has(c))
          continue;
        if (Vo(
          /** @type {DerivedRecord} */
          c.deps,
          t,
          r,
          a
        ))
          return !0;
        a.add(c);
      }
    }
  return !1;
}
function Do(e) {
  return (e.f & (ft | cr)) !== 0 && Ke?.get_record(e) || e;
}
function Xo(e) {
  var t = (e.f & he) !== 0 ? (
    /** @type {Derived} */
    e.parent
  ) : (
    /** @type {Effect} */
    e
  );
  return Kt(t) ? null : t;
}
function Kt(e) {
  return e !== null && (e.f & Ie) !== 0;
}
function xa(e) {
  var t = e.f;
  if ((t & (ke | Ue)) === 0)
    return !1;
  if ((t & (ke | gt)) === ke) return !0;
  var r = Xo(e);
  if ((t & gt) !== 0) {
    if (Vo(e.deps, e.wv, r)) return !0;
  } else {
    var a = Do(e), o = a.deps, l = a.dv;
    if (l === null) return !0;
    if (Lr !== 0 && (t & (st | he)) === he && Rt === null) {
      var c = (
        /** @type {Derived} */
        e
      ), s = vn;
      if (c.mv === s) return !1;
      if (!qn(o, l, r)) return !0;
      s === vn && !Kt(r) && (c.mv = s);
    } else if (!qn(o, l, r))
      return !0;
  }
  return Kt(r) || (t & st) !== 0 && qe(e, 0), !1;
}
function Fo(e, t, r, a = ke) {
  var o = e.reactions;
  if (o !== null && !(Tt !== null && Tt.has(e)))
    for (var l = 0; l < o.length; l++) {
      var c = o[l];
      if ((c.f & he) !== 0) {
        var s = (
          /** @type {Derived} */
          c
        );
        if (s.mv === r) continue;
        s.mv = r, Fo(s, t, r, Ue);
      } else t === c && Et.ensure().schedule(t, a);
    }
}
let ar = null;
function qc(e) {
  return (e & cr) === 0 && (e & (ft | Nt)) !== (ft | Nt) ? !1 : Ke !== null && Ke === Be;
}
function Yo(e) {
  var t = Ce, r = vt, a = Tr, o = yt, l = ue, c = tn, s = Tt, v = _e, i = jt, d = Yt, u = e.f, m = e.deps;
  vt = lr, Ce = /** @type {null | Value[]} */
  null, Tr = null, yt = null, ue = (u & (lt | ot)) === 0 ? e : null, Tt = null, tn = e, on(e.ctx), jt = !1, Yt = ++Yc;
  var w = ar;
  ar = null;
  try {
    e.f |= Rr;
    var g = (
      /** @type {Function} */
      e.fn
    ), y = g();
    if (e.f |= Nt, Gi(e, u, y, !1), yt !== null && fo() && !jt && // bail out if the effect didn't read anything
    lr > vt && (e.f & (he | Ue | ke)) === 0)
      for (var b = fa(), A = 0; A < /** @type {Source[]} */
      yt.length; A++)
        Fo(
          yt[A],
          /** @type {Effect} */
          e,
          b
        );
    return yt !== null && l !== null && l === c && l !== e && (o === null ? o = yt : o.push(.../** @type {Source[]} */
    yt)), y;
  } catch (T) {
    var C = T;
    try {
      Ac && u & he, C = Gc(T);
    } finally {
      Gi(e, u, C, C === T);
    }
    return C;
  } finally {
    ar?.signal, Ce !== null && Ji(Ce, Ce.length), m !== null && Ji(m, wa()), e.f ^= Rr, lr = vt, vt = r, Ce = t, Tr = a, yt = o, ue = l, tn = c, Tt = s, on(v), jt = i, Yt = d, ar = w;
  }
}
function Ji(e, t) {
  if (vt === 1)
    for (let r = 0; r < t; r++) e[r].rv = 0;
  else
    for (let r = t - 1; r >= 0; r--) e[r].rv = /** @type {number} */
    Wo.pop();
}
function Gi(e, t, r, a) {
  var o = e.deps, l = lr - vt, c = e.dv;
  if ((e.f & Ie) === 0) {
    if ((t & he) !== 0 && Lt) {
      td(o, l, t, r, a);
      return;
    }
    if ((t & he) !== 0 && Rt === null && Qt !== null && Qt.next !== null && Kc(
      /** @type {Derived} */
      e,
      t
    ), Ce === null && Rt === null && c !== null && l === o?.length && e.edges === o && (t & (ft | cr)) === 0) {
      for (var s = 0; s < l; s++) c[s] = o[s].wv;
      c.length !== l && (c.length = l), (t & he) !== 0 && Uo(
        /** @type {Derived} */
        e,
        r,
        a
      );
      return;
    }
    Qc(e, t, l, r, a);
  }
}
function Uo(e, t, r) {
  var a = e.f & ~gt;
  (r || (a & ut) !== 0 || !e.equals(t)) && (e.v = t, e.wv = ka(!0), a = r ? a | ut : a & ~ut), e.f = a, Jr(e);
}
function Qc(e, t, r, a, o) {
  var l = qc(t), c = e.deps, s = c, v = wa();
  (Ce !== null || v !== c?.length) && (s = v === 0 ? Ce : (
    /** @type {Value[]} */
    c.slice(0, v).concat(Ce ?? [])
  ));
  for (var i = (!l && Rt === null ? e.dv : Tr) ?? [], d, u = 0; u < r; u++) i[u] = /** @type {Value[]} */
  s[u].wv;
  i.length !== r && (i.length = r);
  var m = l || Qo(e), w = Bc() && (e.f & st) !== 0, g = e.edges;
  if (l && g !== null) {
    if (Ce !== null) {
      e.edges = g = g.slice();
      for (d of Ce)
        hr.call(g, d) || (g.push(d), w && (d.reactions ??= []).push(e));
    }
  } else if (!m && g === c) {
    if (g !== null)
      for (u = v; u < g.length; u++) un(e, g[u]);
    if (w && Ce !== null)
      for (d of Ce) (d.reactions ??= []).push(e);
    e.edges = s;
  } else {
    var y = new Set(s);
    if (m)
      for (var b = Qt; b !== null; b = b.next)
        for (d of b.records?.get(e)?.deps ?? []) y.add(d);
    var A = m ? Array.from(y) : s;
    for (d of g ?? [])
      y.delete(d) || un(e, d);
    if (w)
      for (d of y) (d.reactions ??= []).push(e);
    e.edges = A;
  }
  if (l) {
    var C = (
      /** @type {Batch} */
      Ke
    );
    (C.records ??= /* @__PURE__ */ new Map()).set(
      e,
      (t & he) !== 0 ? {
        deps: s,
        dv: i,
        v: a,
        e: o,
        wv: _c(
          /** @type {Derived} */
          e
        ),
        ac: ar
      } : { deps: s, dv: i, ac: ar }
    );
  } else
    e.deps = s, e.dv = i, (t & he) !== 0 && (Uo(
      /** @type {Derived} */
      e,
      a,
      o
    ), Ke?.records?.delete(e));
}
function Kc(e, t) {
  var r = e.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    !(r === null || r.length === 0 || // an assigned value isn't a run, see `get_view`
    (t & gt) !== 0)
  )
    for (var a, o = Qt; o !== null; o = o.next)
      o !== Ke && !o.records?.has(e) && (a ??= {
        deps: e.deps,
        dv: r.slice(),
        v: e.v,
        wv: e.wv,
        e: (t & ut) !== 0
      }, (o.records ??= /* @__PURE__ */ new Map()).set(e, a));
}
function _c(e, t, r, a) {
  return e.wv;
}
function qo(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & he) !== 0 ? t.dv.slice() : t.dv, (e.f & he) !== 0) {
    var r = (
      /** @type {Derived} */
      e
    );
    r.v = t.v, r.wv = /** @type {number} */
    t.wv, r.f = (t.e ? r.f | ut : r.f & ~ut) & ~gt, Jr(r);
  }
  e.ac = t.ac ?? null, t.ac = null;
}
function Qo(e) {
  for (var t = Qt; t !== null; t = t.next)
    if (t.records?.has(e)) return !0;
  return !1;
}
function $c(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Qo(e))) {
    for (
      var a of
      /** @type {Value[]} */
      t
    )
      (r === null || !hr.call(r, a)) && un(e, a);
    e.edges = r;
  }
}
function Ko(e, t) {
  var r = e.reactions ??= [];
  hr.call(r, t) || r.push(t);
}
function un(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Sl.call(r, e);
    if (a !== -1) {
      var o = r.length - 1;
      o === 0 ? r = t.reactions = null : (r[a] = r[o], r.pop());
    }
  }
  if (r === null && (t.f & he) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Ce === null || !hr.call(Ce, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    (l.f & st) !== 0 && (l.f ^= st), l.v !== Ge && Jr(l), cc(l), Ca(l);
  }
}
function Ca(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++)
      un(e, t[r]);
}
function Ir(e) {
  var t = e.f;
  if ((t & Ie) === 0) {
    qe(e, 0);
    var r = pe;
    pe = e;
    try {
      if ((t & (ft | ao)) !== 0 ? Vc(e) : ba(e), Lo(e), (e.f & Ie) !== 0) return;
      var a = Yo(e);
      e.teardown = typeof a == "function" ? a : null, (t & (lt | ot)) === 0 && (e.wv = Sr);
      var o;
      to && ac && (e.f & ke) !== 0 && e.edges;
    } finally {
      pe = r;
    }
  }
}
function n(e) {
  var t = e.f, r = (t & he) !== 0, a = !1, o = null, l = !1;
  if (ue !== null && !jt) {
    var c = pe !== null && (pe.f & Ie) !== 0;
    if (!c && (Tt === null || !Tt.has(e))) {
      a = r && (e.f & st) === 0 && (ue.f & st) !== 0;
      var s = ue.deps;
      if ((ue.f & Rr) !== 0)
        e.rv < vt && (vt !== 1 && Wo.push(e.rv), e.rv = lr++, Ce !== null ? Ce.push(e) : (s === null || s[e.rv - vt] !== e) && (Ce = [e])), l = !0;
      else {
        o = ue;
        var v = ue.edges;
        (v === null || !hr.call(v, e)) && (ue.edges = v === null ? [e] : [...v, e]), Ko(e, ue);
      }
    }
  }
  if (Lt) {
    var i = $o(e);
    if (i !== void 0) {
      if (i.e) throw i.v;
      return i.v;
    }
  }
  var d;
  if (r) {
    var u = (
      /** @type {Derived} */
      e
    ), m = (t & Nt) === 0 && u.edges === null;
    if (a && (u.f |= st), (t & st) === 0 && !m) {
      var w = Lr === 0;
      w && (Lr = 1, vn = fa());
      try {
        Rt === null && sn(u);
      } finally {
        w && Uc(), a && (po(u), _o(u));
      }
    } else
      sn(u);
    if (d !== void 0 && l) {
      var g = e.rv - vt, y = Tr ??= new Array(g + 1), b = y[g];
      b === void 0 ? y[g] = d.wv : b !== d.wv && (y[g] = -1);
    }
  }
  if (o !== null && ed(o, e, d === void 0 ? e.wv : d.wv), d !== void 0 && d !== e) {
    if (d.e) throw d.v;
    return d.v;
  }
  if ((e.f & ut) !== 0)
    throw e.v;
  return e.v;
}
function ed(e, t, r) {
  var a = Do(e), o = a.deps;
  a.dv !== null && (o === null || !hr.call(o, t)) && (a.deps = o === null ? [t] : [...o, t], a.dv.push(r));
}
function _o(e) {
  if (e.f |= st, e.edges !== null)
    for (const t of e.edges)
      Ko(t, e), (t.f & he) !== 0 && (t.f & st) === 0 && (po(
        /** @type {Derived} */
        t
      ), _o(
        /** @type {Derived} */
        t
      ));
}
function td(e, t, r, a, o) {
  for (var l = 0, c = wa(), s = 0; s < t; s++) {
    var v = s < c ? (
      /** @type {Value[]} */
      e[s]
    ) : (
      /** @type {Value[]} */
      Ce[s - c]
    );
    l = Math.max(l, es(v));
  }
  Go = {
    v: a,
    wv: l,
    e: o,
    assigned: (r & gt) !== 0
  };
}
function $o(e) {
  var t = e.wv > wn ? void 0 : Te?.reverted_values.get(e);
  if ((e.f & he) === 0) return t;
  var r = (
    /** @type {Derived} */
    e
  ), a = (Te ?? ln()).derived_cache ??= /* @__PURE__ */ new Map(), o = a.get(r);
  if (o !== void 0) return o;
  var l = t ?? Rt?.get(r), c = l === void 0 ? (r.f & gt) !== 0 : l.assigned, s = l === void 0 && !c ? r.dv : null, v = r.deps ?? [], i = c || s !== null, d = s?.length ?? v.length;
  l ??= {
    v: r.v,
    wv: r.wv,
    e: (r.f & ut) !== 0,
    assigned: (r.f & gt) !== 0
  };
  for (var u = 0; i && u < d; u++) {
    var m = es(v[u]);
    i = s === null ? m <= l.wv : m === s[u];
  }
  return i ? o = l : (va(r), o = Go, l.wv < o.wv && !l.e && !o.e && r.equals.call(l, o.v) && (o.wv = l.wv)), a.set(r, o), o;
}
function es(e) {
  return ($o(e) ?? Rt?.get(e) ?? e).wv;
}
function yn(e) {
  var t = jt;
  try {
    return jt = !0, e();
  } finally {
    jt = t;
  }
}
function rd(e) {
  return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
const nd = [
  "beforeinput",
  "click",
  "change",
  "dblclick",
  "contextmenu",
  "focusin",
  "focusout",
  "input",
  "keydown",
  "keyup",
  "mousedown",
  "mousemove",
  "mouseout",
  "mouseover",
  "mouseup",
  "pointerdown",
  "pointermove",
  "pointerout",
  "pointerover",
  "pointerup",
  "touchend",
  "touchmove",
  "touchstart"
];
function ad(e) {
  return nd.includes(e);
}
const id = {
  // no `class: 'className'` because we handle that separately
  formnovalidate: "formNoValidate",
  ismap: "isMap",
  nomodule: "noModule",
  playsinline: "playsInline",
  readonly: "readOnly",
  defaultvalue: "defaultValue",
  defaultchecked: "defaultChecked",
  srcobject: "srcObject",
  novalidate: "noValidate",
  allowfullscreen: "allowFullscreen",
  disablepictureinpicture: "disablePictureInPicture",
  disableremoteplayback: "disableRemotePlayback"
};
function od(e) {
  return e = e.toLowerCase(), id[e] ?? e;
}
const sd = ["touchstart", "touchmove"];
function ld(e) {
  return sd.includes(e);
}
const Cr = Symbol("events"), rn = Symbol("propagation stopped at"), ts = /* @__PURE__ */ new Set(), Qn = /* @__PURE__ */ new Set();
function rs(e, t, r, a = {}) {
  function o(...l) {
    var c = (
      /** @type {Event} */
      l[0]
    );
    if (a.capture || Kn.call(t, c), a.capture || c[rn] !== t)
      return Aa(() => r?.call(this, c));
  }
  return Ic(t, e, o, a), o;
}
function cd(e, t, r, a, o) {
  var l = { capture: a, passive: o }, c = rs(e, t, r, l);
  // if there's a renderer we will never add to body, window or document.
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Eo(() => {
    Ro(t, e, c, l);
  });
}
function we(e, t, r) {
  (t[Cr] ??= {})[e] = r;
}
function ja(e) {
  for (var t = 0; t < e.length; t++)
    ts.add(e[t]);
  for (var r of Qn)
    r(e);
}
const Yr = /* @__PURE__ */ new Map();
function dd(e) {
  var t = /* @__PURE__ */ new Set(), r = (a) => {
    for (var o = 0; o < a.length; o++) {
      var l = a[o];
      if (!t.has(l)) {
        t.add(l);
        var c = ld(l);
        for (const i of [e, document]) {
          var s = Yr.get(i);
          s === void 0 && (s = /* @__PURE__ */ new Map(), Yr.set(i, s));
          var v = s.get(l);
          v === void 0 ? (i.addEventListener(l, Kn, { passive: c }), s.set(l, 1)) : s.set(l, v + 1);
        }
      }
    }
  };
  return r(gn(ts)), Qn.add(r), () => {
    for (var a of t)
      for (const c of [e, document]) {
        var o = (
          /** @type {Map<string, number>} */
          Yr.get(c)
        ), l = (
          /** @type {number} */
          o.get(a)
        );
        --l == 0 ? (c.removeEventListener(a, Kn), o.delete(a), o.size === 0 && Yr.delete(c)) : o.set(a, l);
      }
    Qn.delete(r);
  };
}
let Rn = null, En = !1;
function Kn(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[rn] === t)) {
    r || delete e[rn];
    var a = (
      /** @type {Node} */
      t.ownerDocument
    ), o = e.type, l = e.composedPath?.() || [], c = (
      /** @type {null | Element} */
      l[0] || e.target
    );
    Rn = e, En || (En = !0, setTimeout(() => {
      En = !1, Rn = null;
    }));
    var s = 0, v = Rn === e && e[Cr];
    if (v) {
      var i = l.indexOf(v);
      if (i !== -1 && (t === document || t === /** @type {any} */
      window)) {
        e[Cr] = t;
        return;
      }
      var d = l.indexOf(t);
      if (d === -1)
        return;
      i <= d && (s = i);
    }
    if (c = /** @type {Element} */
    l[s] || e.target, c !== t) {
      ro(e, "currentTarget", {
        configurable: !0,
        get() {
          return c || a;
        }
      });
      var u = ue, m = pe;
      pt(null), St(null);
      try {
        for (var w, g = []; c !== null && c !== t; ) {
          try {
            var y = c[Cr]?.[o];
            y != null && (!/** @type {any} */
            c.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            e.target === c) && y.call(c, e);
          } catch (b) {
            w ? g.push(b) : w = b;
          }
          if (e.cancelBubble) {
            r || (e[rn] = t);
            break;
          }
          s++, c = s < l.length ? (
            /** @type {Element} */
            l[s]
          ) : null;
        }
        if (w) {
          for (let b of g)
            queueMicrotask(() => {
              throw b;
            });
          throw w;
        }
      } finally {
        c = null, e[Cr] = t, delete e.currentTarget, pt(u), St(m);
      }
    }
  }
}
const vd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function ud(e) {
  return (
    /** @type {string} */
    vd?.createHTML(e) ?? e
  );
}
function ns(e) {
  var t = yo("template");
  return Lc(t, ud(e.replaceAll("<!>", "<!---->"))), t.content;
}
function gr(e, t) {
  var r = (
    /** @type {Effect} */
    pe
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function P(e, t) {
  var r = (t & 1) !== 0, a, o = !e.startsWith("<!>");
  return () => {
    a === void 0 && (a = ns(o ? e : "<!>" + e), r || (a = /** @type {TemplateNode} */
    /* @__PURE__ */ Ct(a)));
    var l = (
      /** @type {TemplateNode} */
      To(a, !0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ct(l)
      ), s = (
        /** @type {TemplateNode} */
        pa(l)
      );
      gr(c, s);
    } else
      gr(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function fd(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), o = (t & 1) !== 0, l = `<${r}>${a ? e : "<!>" + e}</${r}>`, c;
  return () => {
    if (!c) {
      var s = (
        /** @type {DocumentFragment} */
        ns(l)
      ), v = (
        /** @type {Element} */
        /* @__PURE__ */ Ct(s)
      );
      if (o)
        for (c = zr(); /* @__PURE__ */ Ct(v); )
          zt(
            c,
            /** @type {TemplateNode} */
            /* @__PURE__ */ Ct(v)
          );
      else
        c = /** @type {Element} */
        /* @__PURE__ */ Ct(v);
    }
    var i = (
      /** @type {TemplateNode} */
      To(c, !0)
    );
    if (o) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ct(i)
      ), u = (
        /** @type {TemplateNode} */
        pa(i)
      );
      gr(d, u);
    } else
      gr(i, i);
    return i;
  };
}
// @__NO_SIDE_EFFECTS__
function er(e, t) {
  return /* @__PURE__ */ fd(e, t, "svg");
}
function zn(e = "") {
  {
    var t = xc(e + "");
    return gr(t, t), t;
  }
}
function Wt() {
  var e = zr(), t = jc(""), r = ur();
  return zt(e, t), zt(e, r), gr(t, r), e;
}
function k(e, t) {
  e !== null && hn(
    e,
    /** @type {Node} */
    t
  );
}
var gd = qt | Nr;
class pd {
  /** @type {Boundary | null} */
  parent;
  is_pending = !1;
  /**
   * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
   * Inherited from parent boundary, or defaults to identity.
   * @type {(error: unknown) => unknown}
   */
  transform_error;
  /** @type {TemplateNode} */
  #e;
  /** @type {TemplateNode | null} */
  #l = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #n;
  /** @type {Effect} */
  #a;
  /** @type {Effect | null} */
  #i = null;
  /** @type {Effect | null} */
  #r = null;
  /** @type {Effect | null} */
  #o = null;
  /** @type {DocumentFragment | null} */
  #s = null;
  /**
   * The number of pending async deriveds/expressions. Public so that `pending()` can
   * create the `effect_pending` source with the current count
   */
  local_pending_count = 0;
  #j = !1;
  /**
   * User effects created inside this boundary. They will run when the boundary is revealed
   * @type {Effect[]}
   */
  #d = [];
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes. Created and cleared by `pending()` (outside the class, so
   * that `createSubscriber` is tree-shaken when `$effect.pending()` is unused)
   * @type {Source<number> | null}
   */
  effect_pending = null;
  /**
   * Subscribes the current reaction to `effect_pending`. Created by `pending()` on first use
   * @type {(() => void) | null}
   */
  effect_pending_subscriber = null;
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, a, o) {
    this.#e = t, this.#t = r, this.#n = (l) => {
      var c = (
        /** @type {Effect} */
        pe
      );
      c.b = this, c.f |= io, a(l);
    }, this.parent = /** @type {Effect} */
    pe.b, this.transform_error = o ?? this.parent?.transform_error ?? ((l) => l), this.#a = ma(() => {
      this.#p();
    }, gd);
  }
  #A() {
    try {
      this.#i = Mt(() => this.#n(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #v(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: o } = this.#g(t);
    vr(o), r && (this.#o = Mt(() => {
      r(
        this.#e,
        () => t,
        () => a
      );
    }));
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #g(t) {
    var r = !1, a = !1;
    const o = () => {
      if (!this.#u()) {
        if (r) {
          Xl();
          return;
        }
        r = !0, a && nc(), this.#o !== null && fr(this.#o, () => {
          this.#o = null;
        }), this.#h(() => {
          this.#p();
        });
      }
    };
    return { reset: o, invoke_onerror: () => {
      if (!this.#u())
        try {
          a = !0, this.#t.onerror?.(t, o), a = !1;
        } catch (c) {
          mn(c, this.#a && this.#a.parent);
        }
    } };
  }
  #u() {
    return (this.#a.f & (Ie | an)) !== 0;
  }
  #w() {
    this.#t.pending;
  }
  #p() {
    try {
      this.local_pending_count = 0, this.#i = Mt(() => {
        this.#n(this.#e);
      });
      const a = dr ? this.#t.pending : void 0;
      var t = Et.ensure(), r;
      a && this.is_ready(t);
    } catch (a) {
      this.error(a);
    }
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    this.#d.push(t);
  }
  /**
   * @template T
   * @param {() => T} fn
   */
  #h(t) {
    var r = pe, a = ue, o = _e;
    St(this.#a), pt(this.#a), on(this.#a.ctx);
    try {
      return Et.ensure().with_view(t);
    } finally {
      St(r), pt(a), on(o);
    }
  }
  /**
   * @param {Batch} batch
   */
  is_ready(t) {
    return t.is_boundary_ready(
      /** @type {Effect} */
      this.#i
    );
  }
  reveal() {
    if (this.is_pending = !1, this.#r && fr(this.#r, () => {
      this.#r = null;
    }), this.#s)
      try {
        hn(this.#e, this.#s), this.#s = null;
      } finally {
      }
  }
  /**
   * @param {Effect[]} queue
   */
  queue_effects(t) {
    for (const r of this.#d)
      qe(r, ke), t.push(r);
    this.#d.length = 0;
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary.
   * Do not call from inside the class
   * @param {1 | -1} d
   */
  update_effect_pending(t) {
  }
  /** @param {unknown} error */
  error(t) {
    throw t;
  }
  /**
   * @param {unknown} error
   */
  #y(t) {
  }
}
let _n = !0;
function R(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Bn] ??= Co(e)) && (e[Bn] = r, Ec(e, `${r}`));
}
function as(e, t) {
  return hd(e, t);
}
function hd(e, t) {
  try {
    return md(e, t);
  } finally {
  }
}
function md(e, { target: t, anchor: r, props: a = {}, events: o, context: l, intro: c = !0, transformError: s, renderer: v }) {
  var i = void 0, d = Zc(() => {
    var u = r ?? /** @type {Text} */
    zt(
      /** @type {Node} */
      t,
      ur()
    );
    new pd(
      /** @type {TemplateNode} */
      u,
      {
        pending: () => {
        }
      },
      (w) => {
        mr({});
        var g = (
          /** @type {ComponentContext} */
          _e
        );
        l && (g.c = l), o && (a.$$events = o), _n = c, i = e(w, a) || uo(), _n = !0, br();
      },
      s
    );
    var m = v ? null : dd(
      /** @type {EventTarget} */
      t
    );
    return () => {
      if (m?.(), u !== r) {
        var w = ko(
          /** @type {Node} */
          u
        );
        w && Tc(
          w,
          /** @type {ChildNode} */
          u
        );
      }
    };
  });
  return $n.set(i, d), i;
}
let $n = /* @__PURE__ */ new WeakMap();
function is(e, t) {
  const r = $n.get(e);
  return r ? ($n.delete(e), r(t)) : Promise.resolve();
}
class bd {
  /** @type {TemplateNode} */
  anchor;
  /** @type {Map<Batch, Key>} */
  #e = /* @__PURE__ */ new Map();
  /**
   * Map of keys to effects that are currently rendered in the DOM.
   * These effects are visible and actively part of the document tree.
   * Example:
   * ```
   * {#if condition}
   * 	foo
   * {:else}
   * 	bar
   * {/if}
   * ```
   * Can result in the entries `true->Effect` and `false->Effect`
   * @type {Map<Key, Effect>}
   */
  #l = /* @__PURE__ */ new Map();
  /**
   * Similar to #onscreen with respect to the keys, but contains branches that are not yet
   * in the DOM, because their insertion is deferred.
   * @type {Map<Key, Branch>}
   */
  #t = /* @__PURE__ */ new Map();
  /**
   * Keys of effects that are currently outroing
   * @type {Set<Key>}
   */
  #n = /* @__PURE__ */ new Set();
  /**
   * Whether to pause (i.e. outro) on change, or destroy immediately.
   * This is necessary for `<svelte:element>`
   */
  #a = !0;
  /**
   * The renderer that was active when this BranchManager was created.
   * Needed so that #commit can push the correct renderer when doing DOM operations
   * outside of an effect context (e.g. as a batch commit callback).
   * @type {Renderer | null}
   */
  #i = null;
  /** @type {((batch: Batch) => void) | null} */
  #r = null;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, r = !0) {
    this.anchor = t, this.#a = r, this.#i = dt;
  }
  /**
   * @param {Effect | null} block The controlling block for deferred commits
   * @param {Batch} batch
   */
  #o(t, r) {
    if (this.#e.has(r)) {
      if (t && r.is_skipped(t)) {
        qe(t, ke), this.#s(r);
        return;
      }
      try {
        var a = (
          /** @type {Key} */
          this.#e.get(r)
        ), o = this.#l.get(a);
        if (o)
          Vt(o), this.#n.delete(a);
        else {
          var l = this.#t.get(a);
          l && (this.#l.set(a, l.effect), this.#t.delete(a), xo(
            /** @type {ChildNode} */
            pa(l.fragment)
          ), hn(this.anchor, l.fragment), o = l.effect, o.f &= ~Le, Vt(o));
        }
        this.#s(r);
        for (const [c, s] of this.#l) {
          if (c === a || this.#n.has(c)) continue;
          const v = () => {
            if (Array.from(this.#e.values()).includes(c)) {
              var d = zr();
              No(s, d), s.f |= Le, Vt(s), zt(d, ur()), this.#t.set(c, { effect: s, fragment: d });
            } else
              $e(s);
            this.#n.delete(c), this.#l.delete(c);
          };
          this.#a || !o ? (this.#n.add(c), fr(s, v, !1)) : v();
        }
      } finally {
      }
    }
  }
  /**
   * @param {Batch} batch
   */
  #s = (t) => {
    for (const a of this.#e.keys())
      (a === t || !a.linked) && this.#e.delete(a);
    const r = Array.from(this.#e.values());
    for (const [a, o] of this.#t)
      r.includes(a) || ($e(o.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      Be
    ), o = wo();
    if (r && !this.#l.has(t) && !this.#t.has(t))
      if (o) {
        var l = zr(), c = ur();
        zt(l, c);
        var s = Mt(() => r(c));
        s.f |= Le, a.unskip_new_effect(s), this.#t.set(t, { effect: s, fragment: l });
      } else
        this.#l.set(
          t,
          Mt(() => r(this.anchor))
        );
    if (this.#e.set(a, t), o || dr) {
      for (const [i, d] of this.#l)
        i === t ? a.unskip_effect(d) : a.skip_effect(d);
      for (const [i, d] of this.#t)
        i === t ? a.unskip_effect(d.effect) : a.skip_effect(d.effect);
      this.#r ??= this.#o.bind(this, pe), a.oncommit(this.#r), a.ondiscard(this.#s);
    } else if (this.#o(null, a), a !== null && a.has_skipped_branches) {
      var v = this.#l.get(t);
      v !== void 0 && a.unskip_effect(v);
    }
  }
}
function Ad(e) {
  _e === null && Yl(), ha(() => {
    const t = yn(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function O(e, t, r = !1) {
  var a = new bd(e), o = r ? qt : 0;
  function l(c, s) {
    a.ensure(c, s);
  }
  ma(() => {
    var c = !1;
    t((s, v = 0) => {
      c = !0, l(v, s);
    }), c || l(-1, null);
  }, o);
}
function wd(e) {
  return typeof e == "object" ? yd(e) : e ?? "";
}
const fn = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function yd(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function a(c) {
    var s = t.length;
    if (t.push(c), !fn.test(c)) {
      var v = r.get(c);
      v ? v.push(s) : r.set(c, [s]);
    }
  }
  function o() {
    for (t.pop(); t[t.length - 1] === ""; ) t.pop();
  }
  function l(c) {
    if (c) {
      if (typeof c == "string" || typeof c == "number") {
        t.length && a(" ");
        for (var s of ("" + c).match(
          /[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g
        ) || [])
          a(s);
      } else if (Pr(c))
        for (var v = 0; v < c.length; v++)
          l(c[v]);
      else if (typeof c == "object")
        for (var i in c) {
          var d = c[i];
          if (d && i)
            l(i);
          else if (d === !1)
            for (var u of i.split(fn)) {
              var m = r.get(u);
              if (m) {
                r.delete(u);
                for (var w of m)
                  w < t.length - 2 ? t[w] = t[w + 1] = "" : (o(), o());
              }
            }
        }
    }
  }
  return l(e), t.join("");
}
function kd(e, t) {
  for (var r = 0; (r = e.indexOf(t, r)) >= 0; ) {
    var a = r + t.length;
    if ((r === 0 || fn.test(e[r - 1])) && (a === e.length || fn.test(e[a]))) {
      if (a === e.length) return e.substring(0, r - 1);
      e = e.substring(0, r) + e.substring(a + 1);
    } else
      r = a;
  }
  return e;
}
function xd(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r)
    for (var o of Object.keys(r))
      r[o] ? a = a ? a + " " + o : o : a.length && (a = kd(a, o));
  return a === "" ? null : a;
}
function Hi(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var o of Object.keys(e)) {
    var l = e[o];
    l != null && l !== "" && (a += " " + o + ": " + l + r);
  }
  return a;
}
function Sn(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Cd(e, t) {
  if (t) {
    var r = "", a, o;
    if (Array.isArray(t) ? (a = t[0], o = t[1]) : a = t, e) {
      e = String(e).trim();
      var l = !1, c = 0, s = [];
      a && s.push(...Object.keys(a).map(Sn)), o && s.push(...Object.keys(o).map(Sn));
      var v = 0, i = "", d = null;
      const g = e.length;
      for (var u = 0; u <= g; u++) {
        var m = e[u];
        if (l)
          l === m && (l = !1);
        else if (m === "/" && e[u + 1] === "*") {
          var w = e.indexOf("*/", u + 2);
          if (w === -1) break;
          i += e.slice(v, u), u = w + 1, v = u + 1;
        } else m === '"' || m === "'" ? l = m : m === "(" ? c++ : m === ")" ? c-- : c === 0 && (m === ":" && d === null ? d = Sn((i + e.slice(v, u)).trim()) : (m === ";" || u === g) && (d !== null && !s.includes(d) && (i += e.slice(v, u), r += " " + i.trim() + ";"), v = u + 1, i = "", d = null));
      }
    }
    return a && (r += Hi(a)), o && (r += Hi(o, !0)), r = r.trim(), r === "" ? null : r;
  }
  return e == null ? null : String(e);
}
function jd(e, t, r) {
  for (var a = [], o = t.length, l, c = 0; c < o; c++) {
    let d = t[c];
    fr(
      d,
      () => {
        if (l) {
          if (l.pending.delete(d), l.done.add(d), l.pending.size === 0) {
            var u = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            ea(e, gn(l.done)), u.delete(l), u.size === 0 && (e.outrogroups = null);
          }
        } else
          a.push(d);
      },
      !1
    );
  }
  if (a.length === o) {
    var s = r !== null && e.pending.size === 0;
    if (s) {
      var v = (
        /** @type {Element} */
        r
      ), i = (
        /** @type {Element} */
        ko(v)
      );
      Cc(i), zt(i, v), e.items.clear();
    }
    ea(e, t, !s);
  } else {
    l = {
      pending: new Set(t),
      done: new Set(a)
    };
    for (const d of a)
      l.pending.delete(d);
    (e.outrogroups ??= /* @__PURE__ */ new Set()).add(l);
  }
}
function os(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values())
    for (const a of r)
      t.add(
        /** @type {EachItem} */
        e.items.get(a).e
      );
  return t;
}
function ea(e, t, r = !0) {
  for (var a = e.pending.size > 0 ? os(e) : void 0, o = 0; o < t.length; o++) {
    var l = t[o];
    if (a?.has(l)) {
      l.f |= Le;
      const c = zr();
      No(l, c), Vt(l), l !== e.effect.last && (ht(e, l.prev, l.next), ht(e, e.effect.last, l), ht(e, l, null));
    } else
      $e(t[o], r);
  }
}
function Md(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups)
      if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Wi = /* @__PURE__ */ new WeakMap(), Bi = {};
function Zi() {
  var e = Wi.get(Bi);
  if (e) return e;
  var t = ur();
  return Wi.set(Bi, t), t;
}
function _t(e, t, r, a, o, l = null) {
  var c = e, s = /* @__PURE__ */ new Map(), v = (t & 4) !== 0;
  if (v) {
    var i = (
      /** @type {Element} */
      e
    );
    c = /** @type {Text} */
    zt(i, ur());
  }
  var d = null, u = /* @__PURE__ */ pn(() => {
    var T = r();
    return (
      /** @type {V[]} */
      Pr(T) ? T : T == null ? [] : gn(T)
    );
  }), m = /* @__PURE__ */ new Map(), w = 0;
  function g(T) {
    if ((C.effect.f & Ie) === 0) {
      try {
        if (C.pending.delete(T), w === 1) return;
        var E = n(u);
        C.fallback = d, Td(C, E, c, t, a), d !== null && (E.length === 0 ? (d.f & Le) === 0 ? Vt(d) : (d.f ^= Le, jr(d, null, c)) : fr(d, () => {
          d = null;
        }));
      } finally {
      }
      b();
    }
  }
  function y(T) {
    C.pending.delete(T), (C.effect.f & Ie) === 0 && b();
  }
  function b() {
    for (var T, E = C.effect.last; E !== null; ) {
      var ae = E.prev;
      if ((E.f & lt) !== 0 && E !== d) {
        if ((E.f & Le) === 0) break;
        T ??= os(C), !T.has(E) && !Md(C, E) && $e(E);
      }
      E = ae;
    }
  }
  var A = ma(() => {
    for (var T = ++w === 1, E = (
      /** @type {V[]} */
      n(u)
    ), ae = E.length, fe = /* @__PURE__ */ new Set(), I = (
      /** @type {Batch} */
      Be
    ), B = wo() || dr, oe = 0; oe < ae; oe += 1) {
      var G = E[oe], H = a(G, oe), re = T ? null : s.get(H);
      re ? (re.v && Xn(re.v, G), re.i && Xn(re.i, oe), B && I.unskip_effect(re.e)) : (re = Rd(
        s,
        T ? c : Zi(),
        G,
        H,
        oe,
        o,
        t,
        r
      ), T || (re.e.f |= Le), B && I.unskip_new_effect(re.e), s.set(H, re)), fe.add(H);
    }
    if (ae === 0 && l && !d && (T ? d = Mt(() => l(c)) : (d = Mt(() => l(Zi())), d.f |= Le, B && I.unskip_new_effect(d))), B && d !== null && (ae === 0 ? I.unskip_effect(d) : I.skip_effect(d)), ae > fe.size && Ul(), !T || B) {
      if (m.set(I, fe), B) {
        if (s.size !== fe.size)
          for (const [ge, ee] of s)
            fe.has(ge) || I.skip_effect(ee.e);
        I.oncommit(g), I.ondiscard(y);
      } else if (g(I), I !== null && I.has_skipped_branches) {
        for (const ge of fe) {
          var je = s.get(ge);
          je !== void 0 && I.unskip_effect(je.e);
        }
        ae === 0 && d !== null && I.unskip_effect(d);
      }
    }
    n(u);
  }), C = { effect: A, flags: t, items: s, pending: m, outrogroups: null, fallback: d };
}
function wr(e) {
  for (; e !== null && (e.f & lt) === 0; )
    e = e.next;
  return e;
}
function Td(e, t, r, a, o) {
  var l = (a & 8) !== 0, c = t.length, s = e.items, v = wr(e.effect.first), i, d = null, u, m = [], w = [], g, y, b, A;
  if (l)
    for (A = 0; A < c; A += 1)
      g = t[A], y = o(g, A), b = /** @type {EachItem} */
      s.get(y).e, (b.f & Le) === 0 && (b.nodes?.a?.measure(), (u ??= /* @__PURE__ */ new Set()).add(b));
  for (A = 0; A < c; A += 1) {
    if (g = t[A], y = o(g, A), b = /** @type {EachItem} */
    s.get(y).e, e.outrogroups !== null)
      for (const H of e.outrogroups)
        H.pending.delete(b), H.done.delete(b);
    if ((b.f & Ze) !== 0 && (Vt(b), l && (b.nodes?.a?.unfix(), (u ??= /* @__PURE__ */ new Set()).delete(b))), (b.f & Le) !== 0)
      if (b.f ^= Le, l && b.nodes?.a?.unfix(), b === v)
        jr(b, null, r), Vt(b);
      else {
        var C = d ? d.next : v;
        b === e.effect.last && (e.effect.last = b.prev), b.prev && (b.prev.next = b.next), b.next && (b.next.prev = b.prev), ht(e, d, b), ht(e, b, C), jr(b, C, r), Vt(b), d = b, m = [], w = [], v = wr(d.next);
        continue;
      }
    if (b !== v) {
      if (i !== void 0 && i.has(b)) {
        if (m.length < w.length) {
          var T = w[0], E;
          d = T.prev;
          var ae = m[0], fe = m[m.length - 1];
          for (E = 0; E < m.length; E += 1)
            jr(m[E], T, r);
          for (E = 0; E < w.length; E += 1)
            i.delete(w[E]);
          ht(e, ae.prev, fe.next), ht(e, d, ae), ht(e, fe, T), v = T, d = fe, A -= 1, m = [], w = [];
        } else
          i.delete(b), jr(b, v, r), ht(e, b.prev, b.next), ht(e, b, d === null ? e.effect.first : d.next), ht(e, d, b), d = b;
        continue;
      }
      for (m = [], w = []; v !== null && v !== b; )
        (i ??= /* @__PURE__ */ new Set()).add(v), w.push(v), v = wr(v.next);
      if (v === null)
        continue;
    }
    (b.f & Le) === 0 && m.push(b), d = b, v = wr(b.next);
  }
  if (e.outrogroups !== null) {
    for (const H of e.outrogroups)
      H.pending.size === 0 && (ea(e, gn(H.done)), e.outrogroups?.delete(H));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (v !== null || i !== void 0) {
    var I = [];
    if (i !== void 0)
      for (b of i)
        (b.f & Ze) === 0 && I.push(b);
    for (; v !== null; )
      (v.f & (Ze | Le)) === 0 && v !== e.fallback && I.push(v), v = wr(v.next);
    var B = I.length;
    if (B > 0) {
      var oe = (a & 4) !== 0 && c === 0 ? r : null;
      if (l) {
        for (A = 0; A < B; A += 1) {
          var G = I[A].nodes?.a;
          G?.measure(), G?.capture_size();
        }
        for (A = 0; A < B; A += 1) I[A].nodes?.a?.set_position();
        for (A = 0; A < B; A += 1) I[A].nodes?.a?.set_transform();
      }
      jd(e, I, oe);
    }
  }
  l && vr(() => {
    if (u !== void 0)
      for (b of u)
        b.nodes?.a?.apply();
  });
}
function Rd(e, t, r, a, o, l, c, s) {
  var v = (c & 1) !== 0 ? (c & 16) === 0 ? /* @__PURE__ */ yc(r, !1, !1) : dn(r) : null, i = (c & 2) !== 0 ? dn(o) : null;
  return {
    v,
    i,
    e: Mt(() => (l(t, v ?? r, i ?? o, s), () => {
      e.delete(a);
    }))
  };
}
function jr(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, o = e.nodes.end, l = t && (t.f & Le) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Gr(a)
      );
      if (hn(l, a), a === o)
        return;
      a = c;
    }
}
function ht(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
const Ed = () => performance.now(), Pt = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Ed(),
  tasks: /* @__PURE__ */ new Set()
};
function ss() {
  const e = Pt.now();
  Pt.tasks.forEach((t) => {
    t.c(e) || (Pt.tasks.delete(t), t.f());
  }), Pt.tasks.size !== 0 && Pt.tick(ss);
}
function zd(e) {
  let t;
  return Pt.tasks.size === 0 && Pt.tick(ss), {
    promise: new Promise((r) => {
      Pt.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      Pt.tasks.delete(t);
    }
  };
}
function Ur(e, t) {
  Aa(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Sd(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Ln(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [o, l] = a.split(":");
    if (!o || l === void 0) break;
    const c = Sd(o.trim());
    t[c] = l.trim();
  }
  return t;
}
const Ld = (e) => e;
function qr(e, t, r, a) {
  var o = (e & 4) !== 0, l = _n, c = "both", s, v = t.inert, i = t.style.overflow, d, u;
  function m() {
    return Aa(() => s ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var w = {
    is_global: o,
    in() {
      l = !1, t.inert = v, d = ta(
        t,
        m(),
        u,
        1,
        () => {
          Ur(t, "introstart");
        },
        () => {
          Ur(t, "introend"), d?.abort(), d = s = void 0, t.style.overflow = i;
        }
      );
    },
    out(b) {
      t.inert = !0, u = ta(
        t,
        m(),
        d,
        0,
        () => {
          Ur(t, "outrostart");
        },
        () => {
          Ur(t, "outroend"), b?.();
        }
      );
    },
    stop: () => {
      d?.abort(), u?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    pe
  );
  if ((g.nodes.t ??= []).push(w), l && !o) {
    for (var y = (
      /** @type {Effect | null} */
      g.parent
    ); y && (y.f & qt) !== 0; )
      for (; (y = y.parent) && (y.f & ft) === 0; )
        ;
    l = !y || (y.f & Nt) !== 0;
  }
  l && bn(() => {
    l && yn(() => w.in());
  });
}
function ta(e, t, r, a, o, l) {
  var c = a === 1, s = !1;
  if (Pl(t)) {
    var v;
    return vr(() => {
      if (!s) {
        var C = t({ direction: c ? "in" : "out" });
        v = ta(e, C, r, a, o, l);
      }
    }), {
      abort: () => {
        s = !0, v?.abort();
      },
      deactivate: () => v?.deactivate(),
      reset: () => v?.reset(),
      t: () => v?.t() ?? 1 - a
    };
  }
  r?.deactivate();
  const { delay: i = 0, duration: d = 0, css: u, tick: m, easing: w = Ld } = t ?? {};
  var g, y = () => 1 - a;
  function b() {
    y = () => a, m?.(a, 1 - a), l();
  }
  function A() {
    o();
    var C = r?.t() ?? 1 - a;
    r?.abort();
    var T = a - C, E = d * Math.abs(T);
    if (!E) {
      if (u && !c) {
        var ae = Ln(u(a, 1 - a));
        g = e.animate([ae, ae], { duration: 0, fill: "forwards" });
      }
      b();
      return;
    }
    var fe = [], I = !1;
    if (u)
      for (var B = Math.ceil(E / 16.666666666666668), oe = 0; oe <= B; oe += 1) {
        var G = C + T * w(oe / B), H = Ln(u(G, 1 - G));
        fe.push(H), I ||= H.overflow === "hidden";
      }
    I && (e.style.overflow = "hidden"), y = () => {
      var re = (
        /** @type {number} */
        /** @type {globalThis.Animation} */
        g.currentTime
      );
      return C + T * w(re / E);
    }, m && zd(() => {
      if (g.playState !== "running") return !1;
      var re = y();
      return m(re, 1 - re), !0;
    }), g = e.animate(fe, { duration: E, fill: "forwards" }), g.onfinish = b;
  }
  return !d && !i ? A() : vr(() => {
    if (!s) {
      var C = [];
      if (c && r === void 0 && (m && m(0, 1), u)) {
        var T = Ln(u(0, 1));
        C.push(T, T);
      }
      g = e.animate(C, { duration: i, fill: "forwards" }), g.onfinish = () => {
        g.cancel(), A();
      };
    }
  }), {
    abort: () => {
      s = !0, g && (g.cancel(), g.effect = null, g.onfinish = He);
    },
    deactivate: () => {
      l = He;
    },
    reset: () => {
      a === 0 && m?.(1, 0);
    },
    t: () => y()
  };
}
function Ar(e, t) {
  bn(() => {
    e = pe?.parent?.nodes?.start ?? e;
    var r = e.getRootNode(), a = (
      /** @type {ShadowRoot} */
      r.host ? (
        /** @type {ShadowRoot} */
        r
      ) : (
        /** @type {Document} */
        r.head ?? /** @type {Document} */
        r.ownerDocument.head
      )
    );
    if (!/** @type {Element} */
    a.querySelector("#" + t.hash)) {
      const o = yo("style");
      o.id = t.hash, Rc(o, t.code), zt(a, o);
    }
  });
}
function Id(e, t) {
  var r = void 0, a;
  So(() => {
    r !== (r = t()) && (a && ($e(a), a = null), r && (a = Mt(() => {
      bn(() => (
        /** @type {(node: Element) => void} */
        r(e)
      ));
    })));
  });
}
function ye(e, t, r, a, o, l) {
  var c = (
    /** @type {any} */
    e[Hn]
  );
  if (c !== r || c === void 0 || // for edge case of `class={undefined}`
  // custom renderers only deal in attributes, so rather than toggling individual classes
  // (which would mean editing the `class` attribute), always set the whole thing
  da) {
    var s = xd(r, a, l);
    s == null ? Ft(e, "class") : t ? e.className = s : ga(e, "class", s), e[Hn] = r;
  } else if (l && o !== l)
    for (var v in l) {
      var i = !!l[v];
      (o == null || i !== !!o[v]) && Jc(
        /** @type {HTMLElement} */
        e,
        v,
        i
      );
    }
  return l;
}
function In(e, t = {}, r, a) {
  for (var o in r) {
    var l = r[o];
    t[o] !== l && (r[o] == null ? Pc(
      /** @type {HTMLElement} */
      e,
      o
    ) : Oc(
      /** @type {HTMLElement} */
      e,
      o,
      l,
      a
    ));
  }
}
function xt(e, t, r, a) {
  var o = (
    /** @type {any} */
    e[Wn]
  );
  if (o !== t || da) {
    var l = Cd(t, a);
    l == null ? Ft(e, "style") : Nc(
      /** @type {HTMLElement} */
      e,
      l
    ), e[Wn] = t;
  } else a && (Array.isArray(a) ? (In(e, r?.[0], a[0]), In(e, r?.[1], a[1], "important")) : In(e, r, a));
  return a;
}
function ls(e, t) {
  t ? Mo(e, "selected") || ga(e, "selected", "") : Ft(e, "selected");
}
function Vi(e, t) {
  var r = !("__defaultValue" in e);
  !r && e.__defaultValue === t || (e.__defaultValue = t, cs(e, !r || "__value" in e));
}
function cs(e, t) {
  var r = e.__defaultValue, a = e.multiple, o = a ? r ?? [] : null;
  if (!(a && !Pr(o))) {
    var l = e.selectedIndex, c = t && a ? new Set(e.selectedOptions) : null;
    for (var s of e.options) {
      var v = na(s);
      ls(
        s,
        a ? Jo(
          /** @type {any[]} */
          o,
          v
        ) : mo(v, r)
      );
    }
    if (t)
      if (c !== null)
        for (s of e.options) {
          var i = c.has(s);
          s.selected !== i && (s.selected = i);
        }
      else e.selectedIndex !== l && (e.selectedIndex = l);
  }
}
function Or(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Pr(t))
      return Dl();
    for (var a of e.options)
      a.selected = Jo(t, na(a));
    return;
  }
  for (a of e.options) {
    var o = na(a);
    if (mo(o, t)) {
      e.size > 1 && !a.selected ? e.selectedIndex = a.index : a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function ra(e) {
  var t = new MutationObserver((r) => {
    r.every(Od) || ("__defaultValue" in e && cs(e, !1), "__value" in e && Or(e, e.__value));
  });
  t.observe(e, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), Eo(() => {
    t.disconnect();
  });
}
function na(e) {
  return "__value" in e ? e.__value : e.value;
}
function Od(e) {
  if (
    /** @type {Element} */
    e.target.closest("selectedcontent") !== null
  )
    return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
const yr = Symbol("class"), kr = Symbol("style"), ds = Symbol("is custom element"), vs = Symbol("is html"), Pd = ca ? "input" : "INPUT", Nd = ca ? "option" : "OPTION", us = ca ? "select" : "SELECT";
function ir(e, t) {
  var r = Hr(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // Only skip when `value` is a string (e.g. `<input>` / `<textarea>`): numeric
  // getters like `progress.value` and `meter.value` return a clamped number (or `0`
  // when unset), so `element.value === value` can match even when the underlying
  // attribute is stale or missing.
  typeof t == "string" && /** @type {any} */
  e.value === t || Yn(e, t);
}
function On(e, t) {
  var r = Hr(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && jo(e, t);
}
function Jd(e, t) {
  var r = typeof t == "string" || !!t, a = Hr(e);
  if (a.multiple !== r) {
    var o = a.multiple === void 0;
    if (a.multiple = r, e.multiple !== r) {
      var l = o && !r ? e.selectedOptions : null, c = l && l.length > 1 ? l[l.length - 1] : null;
      e.multiple = r, c && !c.selected && (c.defaultSelected = !1, c.defaultSelected = !0);
    }
  }
}
function te(e, t, r, a) {
  var o = Hr(e), l = o[t];
  l !== (o[t] = r) && (r == null ? Ft(e, t) : typeof r != "string" && Ma(e).has(t) ? e[t] = r : ga(e, t, r));
}
function Gd(e, t, r) {
  var a = ue, o = pe;
  pt(null), St(null);
  try {
    // `style` should use `set_attribute` rather than the setter
    t !== "style" && // Don't compute setters for custom elements while they aren't registered yet,
    // because during their upgrade/instantiation they might add more setters.
    // Instead, fall back to a simple "an object, then set as property" heuristic.
    (aa.has(Un(e, "is") || Zt(e)) || // customElements may not be available in browser extension contexts
    !customElements || customElements.get(Un(e, "is") || Zt(e).toLowerCase()) ? Ma(e).has(t) : r && typeof r == "object") ? e[t] = r : te(e, t, r == null ? r : String(r));
  } finally {
    pt(a), St(o);
  }
}
function Hd(e, t, r, a, o = !1, l = !1) {
  var c = Hr(e), s = c[ds], v = !c[vs], i = t || {}, d = Zt(e) === Nd, u = Zt(e) === us;
  try {
    for (var m in t)
      !(m in r) && m[0] + m[1] !== "$$" && (r[m] = null);
    r.class ? r.class = wd(r.class) : (a || r[yr]) && (r.class = null), r[kr] && (r.style ??= null);
    var w = Ma(e);
    if (
      // the following logic only makes sense in a DOM environment
      dt == null && Zt(e) === Pd && "type" in r && ("value" in r || "__value" in r)
    ) {
      var g = r.type;
      (g !== i.type || g === void 0 && e.hasAttribute("type")) && (i.type = g, te(e, "type", g, l));
    }
    var y;
    for (const I in r) {
      let B = r[I];
      if (d && I === "value" && B == null) {
        e.value = e.__value = "", i[I] = B;
        continue;
      }
      if (u && dt == null && I.toLowerCase() === "multiple") {
        y = B;
        continue;
      }
      if (I === "class") {
        var b = dt == null && e.namespaceURI === eo;
        ye(e, b, B, a, t?.[yr], r[yr]), i[I] = B, i[yr] = r[yr];
        continue;
      }
      if (I === "style") {
        xt(e, B, t?.[kr], r[kr]), i[I] = B, i[kr] = r[kr];
        continue;
      }
      var A = i[I];
      if (!(B === A && !(B === void 0 && Mo(e, I)))) {
        i[I] = B;
        var C = I[0] + I[1];
        if (C !== "$$" && !(C !== "on" && I.length > 2 && C.toLowerCase() === "on"))
          if (C === "on") {
            const oe = {}, G = "$$" + I;
            let H = I.slice(2);
            var T = dt == null && ad(H);
            if (rd(H) && (H = H.slice(0, -7), oe.capture = !0), !T && A) {
              if (B != null) continue;
              Ro(e, H, i[G], oe), i[G] = null;
            }
            if (T)
              we(H, e, B), ja([H]);
            else if (B != null) {
              let re = function(...je) {
                i[I].apply(this, je);
              };
              var fe = re;
              i[G] = rs(H, e, re, oe);
            }
          } else if (I === "style")
            te(e, I, B);
          else if (I === "autofocus")
            dt == null && Xc(
              /** @type {HTMLElement} */
              e,
              !!B
            );
          else if (!s && (I === "__value" || I === "value" && B != null))
            e.__value = B, (A == null || dt != null || // Only skip when `value` is a string (see `set_value` for why numeric getters
            // like `progress.value` and `meter.value` cannot use this shortcut)
            typeof B != "string" || // @ts-ignore
            e.value !== B) && Yn(e, B);
          else if (I === "selected" && d)
            ls(
              /** @type {HTMLOptionElement} */
              e,
              B
            );
          else {
            var E = I;
            v || (E = od(E));
            var ae = E === "defaultValue" || E === "defaultChecked";
            if (u && E === "defaultValue") continue;
            if (B == null && !s && !ae)
              if (c[I] = null, (E === "value" || E === "checked") && dt == null) {
                let oe = (
                  /** @type {HTMLInputElement} */
                  e
                );
                const G = t === void 0;
                if (E === "value") {
                  let H = oe.defaultValue;
                  Ft(oe, E), zc(oe, H), Yn(oe, oe.__value = G ? H : null);
                } else {
                  let H = oe.defaultChecked;
                  Ft(oe, E), Sc(oe, H), jo(oe, G ? H : !1);
                }
              } else
                Ft(e, I), E === "value" && (e.__value = null);
            else ae && dt != null || (ae || (s || typeof B != "string") && w.has(E) ? (e[E] = B, E in c && (c[E] = Ge)) : (dt != null || typeof B != "function") && te(e, E, B, l));
          }
      }
    }
    u && dt == null && Jd(
      /** @type {HTMLSelectElement} */
      e,
      y
    );
  } finally {
  }
  return i;
}
function Wd(e, t, r = [], a = [], o = [], l, c = !1, s = !1) {
  go(o, r, a, (v) => {
    var i = void 0, d = {}, u = Zt(e) === us, m = !1;
    if (So(() => {
      var g = t(...v.map(n)), y = Hd(
        e,
        i,
        g,
        l,
        c,
        s
      );
      if (m && u) {
        var b = (
          /** @type {HTMLSelectElement} */
          e
        );
        "defaultValue" in g && Vi(b, g.defaultValue), "value" in g && Or(b, g.value);
      }
      for (let C of Object.getOwnPropertySymbols(d))
        g[C] || $e(d[C]);
      for (let C of Object.getOwnPropertySymbols(g)) {
        var A = g[C];
        C.description === zl && (!i || A !== i[C]) && (d[C] && $e(d[C]), d[C] = Mt(() => Id(e, () => A))), y[C] = A;
      }
      i = y;
    }), u) {
      var w = (
        /** @type {HTMLSelectElement} */
        e
      );
      bn(() => {
        var g = (
          /** @type {Record<string | symbol, any>} */
          i
        );
        "defaultValue" in g && Vi(w, g.defaultValue), Or(w, g.value, !0), ra(w);
      });
    }
    m = !0;
  });
}
function Hr(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[so] ??= {
      [ds]: Zt(e).includes("-"),
      [vs]: e.namespaceURI === eo
    }
  );
}
var aa = /* @__PURE__ */ new Map();
function Ma(e) {
  var t = Un(e, "is"), r = t || Zt(e), a = aa.get(r);
  if (a) return a;
  a = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && aa.set(r, a);
  for (var o, l = e, c = Element.prototype; c !== l; ) {
    o = Ll(l);
    for (var s in o)
      o[s].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      s !== "innerHTML" && s !== "textContent" && s !== "innerText" && a.add(s);
    l = no(l);
  }
  return a;
}
let Qr = !1;
function Bd(e) {
  var t = Qr;
  try {
    return Qr = !1, [e(), Qr];
  } finally {
    Qr = t;
  }
}
function pr(e, t, r, a) {
  var o = !0, l = (r & 8) !== 0, c = (r & 16) !== 0, s = (
    /** @type {V} */
    a
  ), v = !0, i = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => c && o ? (i ??= /* @__PURE__ */ Er(
    /** @type {() => V} */
    a
  ), n(i)) : (v && (v = !1, s = c ? yn(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), s);
  let u;
  if (l) {
    var m = or in e || Zl in e;
    u = kt(e, t)?.set ?? (m && t in e ? (T) => e[t] = T : void 0);
  }
  var w, g = !1;
  l ? [w, g] = Bd(() => (
    /** @type {V} */
    e[t]
  )) : w = /** @type {V} */
  e[t], w === void 0 && a !== void 0 && (w = d(), u && ($l(), u(w)));
  var y;
  if (y = () => {
    var T = (
      /** @type {V} */
      e[t]
    );
    return T === void 0 ? d() : (v = !0, T);
  }, (r & 4) === 0)
    return y;
  if (u) {
    var b = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(T, E) {
        return arguments.length > 0 ? ((!E || b || g) && u(E ? y() : T), T) : y();
      })
    );
  }
  var A = ((r & 1) !== 0 ? Er : pn)(y);
  l && n(A);
  var C = (
    /** @type {Effect} */
    pe
  );
  return (
    /** @type {() => V} */
    (function(T, E) {
      if (arguments.length > 0) {
        const ae = E ? n(A) : l ? mt(T) : T;
        return at(A, ae), s !== void 0 && (s = ae), T;
      }
      return (C.f & Ie) !== 0 ? A.v : n(A);
    })
  );
}
kc();
const Zd = "5";
typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Zd);
const Ta = "geely_connect", ia = {
  // energy
  battery: "sensor",
  electric_range: "sensor",
  fuel_level: "sensor",
  fuel_level_percent: "sensor",
  fuel_range: "sensor",
  combined_range: "sensor",
  range_at_full_charge: "sensor",
  // charging
  charger_plug: "binary_sensor",
  charger_connection: "sensor",
  charging_power: "sensor",
  charge_current: "sensor",
  charge_voltage: "sensor",
  dc_charge_current: "sensor",
  dc_charge_voltage: "sensor",
  pack_power: "sensor",
  discharge_current: "sensor",
  discharge_voltage: "sensor",
  battery_temperature_maintenance: "binary_sensor",
  time_to_full_charge: "sensor",
  charge_complete: "sensor",
  charging: "switch",
  scheduled_charging: "switch",
  scheduled_charging_start: "time",
  scheduled_charging_end: "time",
  // climate
  climate: "climate",
  interior_temperature: "sensor",
  cabin_humidity: "sensor",
  exterior_temperature: "sensor",
  scheduled_trip_weekly: "binary_sensor",
  scheduled_trip_one_off: "binary_sensor",
  seat_heat_driver: "select",
  seat_heat_passenger: "select",
  seat_vent_driver: "select",
  seat_vent_passenger: "select",
  steering_wheel_heat: "switch",
  defrost: "switch",
  window_ventilation: "switch",
  parking_comfort: "switch",
  g_clean: "switch",
  // body
  doors: "lock",
  door_driver: "binary_sensor",
  door_passenger: "binary_sensor",
  door_rear_left: "binary_sensor",
  door_rear_right: "binary_sensor",
  door_lock_driver: "binary_sensor",
  door_lock_passenger: "binary_sensor",
  door_lock_rear_left: "binary_sensor",
  door_lock_rear_right: "binary_sensor",
  trunk: "binary_sensor",
  trunk_lock: "binary_sensor",
  hood: "binary_sensor",
  fuel_flap: "binary_sensor",
  all_windows: "cover",
  sunroof: "cover",
  sunshade: "cover",
  park_brake_engaged: "binary_sensor",
  park_brake: "sensor",
  driver_seatbelt: "binary_sensor",
  // tires: tire_pressure_* and, on cars that only have those, tire_front_left ...
  tire_pressure_fl: "sensor",
  tire_pressure_fr: "sensor",
  tire_pressure_rl: "sensor",
  tire_pressure_rr: "sensor",
  tire_front_left: "sensor",
  tire_front_right: "sensor",
  tire_rear_left: "sensor",
  tire_rear_right: "sensor",
  tire_temperature_fl: "sensor",
  tire_temperature_fr: "sensor",
  tire_temperature_rl: "sensor",
  tire_temperature_rr: "sensor",
  // driving
  average_consumption: "sensor",
  fuel_consumption: "sensor",
  trip_consumption: "sensor",
  trip_fuel_consumption: "sensor",
  trip_meter: "sensor",
  trip_meter_2: "sensor",
  mileage_on_battery: "sensor",
  mileage_on_fuel: "sensor",
  total_mileage: "sensor",
  speed: "sensor",
  average_speed: "sensor",
  efficiency: "sensor",
  last_trip: "sensor",
  trip_in_progress: "sensor",
  engine_state: "sensor",
  engine_speed: "sensor",
  // service
  days_to_service: "sensor",
  distance_to_service: "sensor",
  engine_oil_health: "sensor",
  "12v_battery": "sensor",
  "12v_voltage": "sensor",
  engine_coolant_temperature: "sensor",
  engine_hours_to_service: "sensor",
  // location
  location: "device_tracker",
  altitude: "sensor",
  // meta
  car_reported_at: "sensor",
  last_updated: "sensor",
  connected: "binary_sensor",
  refresh_data: "button",
  find_car: "button",
  unlock_trunk: "button"
}, Vd = {
  climate: "climate",
  lock: "doors",
  device_tracker: "location"
}, Ra = (e) => e.split(".")[0], kn = (e) => e.slice(e.indexOf(".") + 1);
function fs(e) {
  const t = {};
  for (const r of Object.values(e ?? {}))
    r.platform !== Ta || !r.device_id || (t[r.device_id] ??= []).push(r.entity_id);
  return t;
}
function Dd(e, t) {
  const r = Object.keys(fs(e));
  return t && (r.includes(t) || Object.values(e ?? {}).some((o) => o.device_id === t)) ? t : r[0];
}
const gs = (e) => e?.name_by_user || e?.name || void 0;
function Xd(e, t) {
  return e === "Charging" || e === void 0 && (t ?? 0) > 0;
}
function ps(e) {
  const t = Ra(e), r = kn(e);
  let a;
  for (const [o, l] of Object.entries(ia))
    l === t && (r !== o && !r.endsWith(`_${o}`) || (!a || o.length > a.length) && (a = o));
  return a;
}
function Fd(e) {
  const t = /* @__PURE__ */ new Map();
  for (const a of e) {
    const o = ps(a);
    if (!o) continue;
    const l = kn(a), c = l.slice(0, Math.max(0, l.length - o.length - 1));
    t.set(c, (t.get(c) ?? 0) + 1);
  }
  let r;
  for (const [a, o] of t) (!r || o > t.get(r)) && (r = a);
  return r;
}
function Yd(e, t) {
  const r = Ra(e.entity_id), a = e.translation_key;
  if (a && ia[a] === r) return a;
  const o = kn(e.entity_id);
  if (t && o.startsWith(`${t}_`)) {
    const l = o.slice(t.length + 1);
    return ia[l] === r ? l : void 0;
  }
  return ps(e.entity_id);
}
function Ud(e, t) {
  const r = {}, a = Object.values(e ?? {}).filter(
    (s) => s.device_id === t
  ), o = a.filter((s) => s.platform === Ta), l = o.length > 0 ? o : a, c = Fd(l.map((s) => s.entity_id));
  for (const s of l) {
    const v = Yd(s, c);
    v && !r[v] && (r[v] = s.entity_id);
  }
  for (const [s, v] of Object.entries(Vd)) {
    if (r[v]) continue;
    const i = l.filter((d) => Ra(d.entity_id) === s);
    i.length === 1 && (r[v] = i[0].entity_id);
  }
  return r;
}
function qd(e, t) {
  const r = t.replace(/_+$/, ""), a = {};
  for (const o of Object.keys(e ?? {}))
    kn(o).startsWith(`${r}_`) && (a[o] = {
      entity_id: o,
      platform: Ta,
      device_id: r
    });
  return a;
}
const Qd = 1.9, Kd = 1;
function _d(e) {
  return e === void 0 ? "ok" : e < Kd ? "flat" : e < Qd ? "low" : "ok";
}
const Di = ["ok", "low", "flat"], $d = [
  "door_driver",
  "door_passenger",
  "door_rear_left",
  "door_rear_right",
  "trunk",
  "hood",
  "fuel_flap",
  "all_windows",
  "sunroof"
], ev = [
  "door_lock_driver",
  "door_lock_passenger",
  "door_lock_rear_left",
  "door_lock_rear_right",
  "trunk_lock"
], tv = /* @__PURE__ */ new Set(["unavailable", "unknown", ""]);
function rv(e, t, r, a) {
  const o = Ud(t, r), l = {};
  for (const [U, ve] of Object.entries(o)) {
    const Pe = e?.[ve]?.state;
    Pe !== void 0 && Pe !== "unavailable" && (l[U] = ve);
  }
  const c = (U) => l[U] ? e?.[l[U]] : void 0, s = (U) => {
    const ve = c(U)?.state;
    return ve === void 0 || tv.has(ve) ? void 0 : ve;
  }, v = (U) => {
    const ve = s(U), Pe = ve === void 0 ? NaN : Number(ve);
    return Number.isFinite(Pe) ? Pe : void 0;
  }, i = (U) => {
    const ve = s(U);
    return ve === void 0 ? void 0 : ve === "on";
  }, d = (U) => {
    const ve = s(U), Pe = ve === void 0 ? NaN : Date.parse(ve);
    return Number.isFinite(Pe) ? Pe : void 0;
  }, u = (U) => {
    const ve = s(U), Pe = c(U)?.attributes?.options;
    if (!(ve === void 0 || !Array.isArray(Pe) || !Pe.length))
      return { entity_id: l[U], value: ve, options: Pe.map(String) };
  }, m = s("charger_connection"), w = v("charging_power"), g = Xd(m, w), y = g || i("charger_plug") === !0 || m !== void 0 && m !== "Disconnected", b = $d.filter((U) => {
    if (U === "all_windows" || U === "sunroof") {
      const ve = s(U);
      return ve !== void 0 && ve !== "closed";
    }
    return i(U) === !0;
  }), A = ev.filter((U) => i(U) === !0), C = s("doors"), T = C === void 0 ? void 0 : C === "locked", E = (U, ve) => v(`tire_pressure_${U}`) ?? v(ve), ae = [
    ["fl", "tire_front_left"],
    ["fr", "tire_front_right"],
    ["rl", "tire_rear_left"],
    ["rr", "tire_rear_right"]
  ].map(([U, ve]) => {
    const Pe = E(U, ve);
    return {
      position: U,
      pressure: Pe,
      temperature: v(`tire_temperature_${U}`),
      level: _d(Pe)
    };
  }).filter((U) => U.pressure !== void 0 || U.temperature !== void 0), fe = ae.reduce(
    (U, ve) => Di.indexOf(ve.level) > Di.indexOf(U) ? ve.level : U,
    "ok"
  ), I = v("speed"), B = s("engine_state"), oe = B === void 0 ? void 0 : B.toLowerCase() !== "off", G = s("park_brake"), H = i("park_brake_engaged") ?? (G === "Engaged" ? !0 : G === "Released" ? !1 : void 0), re = (I ?? 0) > 0 || oe === !0 || H === !1, je = {};
  for (const U of [
    "steering_wheel_heat",
    "defrost",
    "window_ventilation",
    "parking_comfort",
    "g_clean",
    "charging",
    "scheduled_charging"
  ]) {
    const ve = i(U);
    ve !== void 0 && (je[U] = ve);
  }
  const ge = c("location"), ee = c("climate"), Re = (U) => typeof U == "number" && Number.isFinite(U) ? U : void 0, Ve = v("electric_range"), It = v("fuel_range"), ct = (U) => s(U)?.slice(0, 5), Jt = s("climate"), Qe = s("trip_in_progress"), bt = Qe === void 0 ? void 0 : Number(Qe) > 0 || ["on", "true", "yes", "active"].includes(Qe.toLowerCase());
  return {
    deviceId: r,
    name: a || c("doors")?.attributes?.friendly_name || ge?.attributes?.friendly_name || "Geely",
    ids: l,
    battery: v("battery"),
    electricRange: Ve,
    fuelLiters: v("fuel_level"),
    fuelPercent: v("fuel_level_percent"),
    fuelRange: It,
    totalRange: v("combined_range") ?? (Ve !== void 0 || It !== void 0 ? (Ve ?? 0) + (It ?? 0) : void 0),
    fullChargeRange: v("range_at_full_charge"),
    plugged: y,
    charging: g,
    dc: (v("dc_charge_current") ?? 0) > 0,
    chargeConnection: m,
    chargePower: w,
    chargeCurrent: v("charge_current"),
    chargeVoltage: v("charge_voltage"),
    dcChargeCurrent: v("dc_charge_current"),
    dcChargeVoltage: v("dc_charge_voltage"),
    packPower: v("pack_power"),
    dischargeCurrent: v("discharge_current"),
    dischargeVoltage: v("discharge_voltage"),
    batteryTempMaintenance: i("battery_temperature_maintenance"),
    timeToFull: v("time_to_full_charge"),
    chargeDoneAt: d("charge_complete"),
    chargingSwitch: je.charging,
    scheduledCharging: je.scheduled_charging,
    scheduleStart: ct("scheduled_charging_start"),
    scheduleEnd: ct("scheduled_charging_end"),
    climateOn: Jt === void 0 ? void 0 : Jt !== "off",
    climateState: Jt,
    targetTemp: Re(ee?.attributes?.temperature),
    minTemp: Re(ee?.attributes?.min_temp),
    maxTemp: Re(ee?.attributes?.max_temp),
    tempStep: Re(ee?.attributes?.target_temp_step),
    hvacModes: Array.isArray(ee?.attributes?.hvac_modes) ? ee.attributes.hvac_modes.map(String) : void 0,
    inside: v("interior_temperature"),
    cabinHumidity: v("cabin_humidity"),
    outside: v("exterior_temperature"),
    scheduledTripWeekly: i("scheduled_trip_weekly"),
    scheduledTripOneOff: i("scheduled_trip_one_off"),
    seatHeatDriver: u("seat_heat_driver"),
    seatHeatPassenger: u("seat_heat_passenger"),
    seatVentDriver: u("seat_vent_driver"),
    seatVentPassenger: u("seat_vent_passenger"),
    switches: je,
    locked: T,
    openings: b,
    unlocked: A,
    allClosed: b.length === 0,
    allLocked: T !== !1 && A.length === 0,
    windows: s("all_windows"),
    sunroof: s("sunroof"),
    sunshade: s("sunshade"),
    parkBrake: H,
    driverSeatbelt: i("driver_seatbelt"),
    tires: ae,
    lowTire: fe,
    driving: re,
    speed: I,
    averageSpeed: v("average_speed"),
    efficiency: v("efficiency"),
    tripInProgress: bt,
    engineOn: oe,
    engineState: B,
    engineSpeed: v("engine_speed"),
    averageConsumption: v("average_consumption"),
    fuelConsumption: v("fuel_consumption"),
    tripConsumption: v("trip_consumption"),
    tripFuelConsumption: v("trip_fuel_consumption"),
    tripA: v("trip_meter"),
    tripB: v("trip_meter_2"),
    kmOnBattery: v("mileage_on_battery"),
    kmOnFuel: v("mileage_on_fuel"),
    totalKm: v("total_mileage"),
    daysToService: v("days_to_service"),
    distanceToService: v("distance_to_service"),
    oilHealth: v("engine_oil_health"),
    battery12v: v("12v_battery"),
    voltage12v: v("12v_voltage"),
    coolant: v("engine_coolant_temperature"),
    engineHoursToService: v("engine_hours_to_service"),
    zone: s("location"),
    lat: typeof ge?.attributes?.latitude == "number" && Number.isFinite(ge.attributes.latitude) ? ge.attributes.latitude : void 0,
    lon: typeof ge?.attributes?.longitude == "number" && Number.isFinite(ge.attributes.longitude) ? ge.attributes.longitude : void 0,
    altitude: v("altitude"),
    reportedAt: d("car_reported_at") ?? d("last_updated"),
    connected: i("connected")
  };
}
const hs = {
  door_driver: "car_door_driver",
  door_passenger: "car_door_passenger",
  door_rear_left: "car_door_rear_left",
  door_rear_right: "car_door_rear_right",
  trunk: "car_trunk",
  hood: "car_hood",
  fuel_flap: "car_fuel_flap",
  all_windows: "car_windows",
  sunroof: "car_sunroof"
};
function nv(e, t) {
  const r = e.openings.map((a) => t(hs[a])).join(", ");
  return e.allClosed ? e.allLocked ? { level: "ok", text: t("car_all_safe") } : { level: "warn", text: t("car_unlocked_parts") } : {
    level: "bad",
    text: `${t("car_open")}: ${r}${e.allLocked ? "" : ` · ${t("car_unlocked_parts")}`}`
  };
}
const Xi = {
  door_driver: "fl",
  door_passenger: "fr",
  door_rear_left: "rl",
  door_rear_right: "rr",
  trunk: "trunk",
  hood: "hood",
  sunroof: "sunroof"
};
function av(e) {
  return e.openings.flatMap((t) => Xi[t] ? [Xi[t]] : []);
}
const iv = [
  "lock",
  "climate",
  "defrost",
  "seat",
  "ventilate",
  "trunk",
  "find",
  "charging"
], ov = 4e3, oa = (e) => ({
  domain: "button",
  service: "press",
  data: { entity_id: e }
}), sv = (e) => ({
  domain: "switch",
  service: "toggle",
  data: { entity_id: e }
}), ms = (e, t) => ({
  domain: "select",
  service: "select_option",
  data: { entity_id: e, option: t }
}), lv = (e, t) => ({
  domain: "climate",
  service: "set_temperature",
  data: { entity_id: e, temperature: t }
}), cv = (e, t) => ({
  domain: "cover",
  service: t ? "open_cover" : "close_cover",
  data: { entity_id: e }
}), dv = (e, t) => ({
  domain: "time",
  service: "set_value",
  data: { entity_id: e, time: t.length === 5 ? `${t}:00` : t }
}), vv = (e) => e.ids.refresh_data ? oa(e.ids.refresh_data) : void 0;
function Pn(e, t, r = !1) {
  const a = e.ids[t], o = e.switches[t];
  if (!(!a || o === void 0))
    return {
      call: { domain: "switch", service: o ? "turn_off" : "turn_on", data: { entity_id: a } },
      active: o,
      confirm: r && !o
    };
}
function uv(e) {
  const t = e.options[0], r = e.options[e.options.length - 1];
  return ms(e.entity_id, e.value === t ? r : t);
}
function fv(e) {
  const t = {};
  e.ids.doors && e.locked !== void 0 && (t.lock = {
    call: {
      domain: "lock",
      service: e.locked ? "unlock" : "lock",
      data: { entity_id: e.ids.doors }
    },
    active: !e.locked,
    confirm: e.locked
  }), e.ids.climate && e.climateOn !== void 0 && (t.climate = {
    call: {
      domain: "climate",
      service: e.climateOn ? "turn_off" : "turn_on",
      data: { entity_id: e.ids.climate }
    },
    active: e.climateOn,
    confirm: !1
  });
  const r = Pn(e, "defrost");
  r && (t.defrost = r), e.seatHeatDriver && (t.seat = {
    call: uv(e.seatHeatDriver),
    active: e.seatHeatDriver.value !== e.seatHeatDriver.options[0],
    confirm: !1
  });
  const a = Pn(e, "window_ventilation", !0);
  a && (t.ventilate = a), e.ids.unlock_trunk && (t.trunk = { call: oa(e.ids.unlock_trunk), active: !1, confirm: !0 }), e.ids.find_car && (t.find = { call: oa(e.ids.find_car), active: !1, confirm: !1 });
  const o = Pn(e, "charging");
  return o && (t.charging = { ...o, active: e.charging || o.active }), t;
}
const sa = {
  car_title: "Car",
  car_12v: "12 V battery",
  car_all_closed: "All closed",
  car_all_safe: "All locked and closed",
  car_altitude: "Altitude",
  car_away: "Away",
  car_battery: "Battery",
  car_body: "Doors, windows and tires",
  car_charging: "Charging",
  car_charging_action: "Charging",
  car_charging_label: "Charging",
  car_charging_now: "Charging",
  car_climate: "Climate",
  car_climate_action: "Climate",
  car_closed: "Closed",
  car_days: "days",
  car_defrost: "Defrost",
  car_defrost_action: "Defrost",
  car_door_driver: "driver door",
  car_door_passenger: "passenger door",
  car_door_rear_left: "rear left door",
  car_door_rear_right: "rear right door",
  car_driving: "Driving",
  car_driving_hint: "Buttons are locked while the car is driving",
  car_driving_panel: "Driving and consumption",
  car_electric: "electric",
  car_engine: "Engine",
  car_engine_off: "Off",
  car_engine_on: "Running",
  car_engine_service: "Engine service in",
  car_failed: "The car refused the command",
  car_find_action: "Find",
  car_fuel: "Fuel",
  car_fuel_flap: "fuel flap",
  car_full_at: "Full at",
  car_full_battery_range: "Range at full charge",
  car_full_range: "full =",
  car_g_clean: "G-Clean (air purification)",
  car_home: "Home",
  car_hood: "hood",
  car_in: "in",
  car_inside: "Inside",
  car_last_trip: "Last trip",
  car_location: "Location",
  car_lock: "Lock",
  car_locked: "Locked",
  car_locked_while_driving: "Buttons are locked while driving",
  car_low_tire: "Low tire pressure",
  car_off: "Off",
  car_offline: "Car offline",
  car_oil: "Engine oil",
  car_open: "Open",
  car_open_map: "Open the map",
  car_outside: "Outside",
  car_park_brake: "Park brake",
  car_parking_comfort: "Parking comfort",
  car_plugged: "Plugged in",
  car_power: "Power",
  car_preconditioning: "Preconditioning",
  car_refresh: "Refresh data",
  car_reported: "Reported",
  car_reported_at: "car reported at",
  car_schedule: "Schedule",
  car_scheduled: "Scheduled",
  car_scheduled_charging: "Scheduled charging",
  car_seat_action: "Seat",
  car_seat_driver: "Seat · driver",
  car_seat_passenger: "Seat · passenger",
  car_seat_vent: "Seat ventilation",
  car_service: "Service and health",
  car_service_due: "Service",
  car_source: "Data: Geely Connect",
  car_split: "Driven on electricity / fuel",
  car_status: "Status",
  car_steering_heat: "Steering wheel heat",
  car_sunroof: "sunroof",
  car_sure: "Sure?",
  car_tire_fl: "FL",
  car_tire_fr: "FR",
  car_tire_rl: "RL",
  car_tire_rr: "RR",
  car_to_full: "Until full",
  car_total: "total",
  car_total_range: "Total range",
  car_trips: "Trip A · B",
  car_trunk: "trunk",
  car_trunk_action: "Trunk",
  car_unlock: "Unlock",
  car_unlocked: "Unlocked",
  car_unlocked_parts: "Unlocked",
  car_unplugged: "Not plugged in",
  car_ventilate_action: "Ventilate",
  car_where: "Where",
  car_windows: "Windows",
  car_climate_panel: "Climate and cabin",
  car_charging_panel: "Charging and battery",
  car_service_panel: "Diagnostics and service",
  car_driver: "Driver",
  car_passenger: "Passenger",
  car_seat_heat: "Seat heating",
  car_scheduled_trip: "Scheduled trip",
  car_scheduled_trip_weekly: "Weekly",
  car_scheduled_trip_one_off: "One-off",
  car_inactive: "Inactive",
  car_active: "Active",
  car_sunroof_label: "Sunroof",
  car_sunshade: "Sunshade",
  car_action_close: "Close",
  car_action_open: "Open",
  car_ready_to_charge: "Ready to charge",
  car_battery_temp_maint: "Battery temp.",
  car_standby: "Standby",
  car_hv_telemetry: "HV pack",
  car_avg_consumption: "Avg. electric / fuel",
  car_avg_speed: "Avg. speed",
  car_efficiency: "Efficiency",
  car_trip_in_progress: "Trip in progress",
  car_seatbelt: "Driver seatbelt",
  car_seatbelt_fastened: "Fastened",
  car_seatbelt_unfastened: "Unfastened",
  car_climate_dialog: "Climate details",
  car_schedule_start: "Charging start",
  car_schedule_end: "Charging end",
  car_auto: "Auto",
  car_not_found: "No Geely Connect vehicle found",
  car_not_found_hint: "Make sure the geely_connect integration is configured, or set device_id / entity_prefix in card config."
}, gv = {
  car_title: "Auto",
  car_12v: "12 V akumulator",
  car_all_closed: "Sve zatvoreno",
  car_all_safe: "Sve zaključano i zatvoreno",
  car_altitude: "Nadmorska visina",
  car_away: "Na putu",
  car_battery: "Baterija",
  car_body: "Vrata, prozori i gume",
  car_charging: "Punjenje",
  car_charging_action: "Punjenje",
  car_charging_label: "Punjenje",
  car_charging_now: "Puni se",
  car_climate: "Klima",
  car_climate_action: "Klima",
  car_closed: "Zatvoreno",
  car_days: "dana",
  car_defrost: "Odmrzavanje",
  car_defrost_action: "Odmrzni",
  car_door_driver: "vozačeva vrata",
  car_door_passenger: "suvozačeva vrata",
  car_door_rear_left: "stražnja lijeva vrata",
  car_door_rear_right: "stražnja desna vrata",
  car_driving: "Vozi se",
  car_driving_hint: "Gumbi su zaključani dok auto vozi",
  car_driving_panel: "Vožnja i potrošnja",
  car_electric: "električno",
  car_engine: "Motor",
  car_engine_off: "Ugašen",
  car_engine_on: "Radi",
  car_engine_service: "Do servisa motora",
  car_failed: "Auto nije prihvatio naredbu",
  car_find_action: "Pronađi",
  car_fuel: "Gorivo",
  car_fuel_flap: "poklopac goriva",
  car_full_at: "Puno u",
  car_full_battery_range: "Doseg pune baterije",
  car_full_range: "pun =",
  car_g_clean: "G-Clean (pročišćavanje)",
  car_home: "Kod kuće",
  car_hood: "hauba",
  car_in: "za",
  car_inside: "Unutra",
  car_last_trip: "Zadnja vožnja",
  car_location: "Lokacija",
  car_lock: "Zaključaj",
  car_locked: "Zaključan",
  car_locked_while_driving: "Gumbi su zaključani dok se vozi",
  car_low_tire: "Niski tlak u gumi",
  car_off: "Off",
  car_offline: "Auto nije na vezi",
  car_oil: "Ulje motora",
  car_open: "Otvoreno",
  car_open_map: "Otvori kartu",
  car_outside: "Vani",
  car_park_brake: "Ručna kočnica",
  car_parking_comfort: "Parking comfort",
  car_plugged: "Spojen na punjač",
  car_power: "Snaga",
  car_preconditioning: "Predgrijavanje",
  car_refresh: "Osvježi podatke",
  car_reported: "Javljeno",
  car_reported_at: "auto javio",
  car_schedule: "Termin",
  car_scheduled: "Zakazano",
  car_scheduled_charging: "Zakazano punjenje",
  car_seat_action: "Sjedalo",
  car_seat_driver: "Sjedalo · vozač",
  car_seat_passenger: "Sjedalo · suvozač",
  car_seat_vent: "Ventilacija sjedala",
  car_service: "Servis i stanje",
  car_service_due: "Servis",
  car_source: "Podaci: Geely Connect",
  car_split: "Prijeđeno na struju / gorivo",
  car_status: "Status",
  car_steering_heat: "Grijanje volana",
  car_sunroof: "krovni prozor",
  car_sure: "Sigurno?",
  car_tire_fl: "PL",
  car_tire_fr: "PD",
  car_tire_rl: "SL",
  car_tire_rr: "SD",
  car_to_full: "Do punog",
  car_total: "ukupno",
  car_total_range: "Ukupni doseg",
  car_trips: "Trip A · B",
  car_trunk: "prtljažnik",
  car_trunk_action: "Prtljažnik",
  car_unlock: "Otključaj",
  car_unlocked: "Otključan",
  car_unlocked_parts: "Otključano",
  car_unplugged: "Nije spojen",
  car_ventilate_action: "Prozračivanje",
  car_where: "Gdje je",
  car_windows: "Prozori",
  car_climate_panel: "Klima i kabina",
  car_charging_panel: "Punjenje i baterija",
  car_service_panel: "Dijagnostika i servis",
  car_driver: "Vozač",
  car_passenger: "Suvozač",
  car_seat_heat: "Grijanje sjedala",
  car_scheduled_trip: "Zakazana vožnja",
  car_scheduled_trip_weekly: "Tjedna",
  car_scheduled_trip_one_off: "Jednokratna",
  car_inactive: "Neaktivno",
  car_active: "Aktivno",
  car_sunroof_label: "Krovni otvor",
  car_sunshade: "Sjenilo krova",
  car_action_close: "Zatvori",
  car_action_open: "Otvori",
  car_ready_to_charge: "Spreman za punjenje",
  car_battery_temp_maint: "Temp. baterije",
  car_standby: "Standby",
  car_hv_telemetry: "HV paket",
  car_avg_consumption: "Prosjek struje / goriva",
  car_avg_speed: "Prosj. brzina",
  car_efficiency: "Učinkovitost",
  car_trip_in_progress: "Vožnja u tijeku",
  car_seatbelt: "Pojas vozača",
  car_seatbelt_fastened: "Vezan",
  car_seatbelt_unfastened: "Otpušten",
  car_climate_dialog: "Detalji klime",
  car_schedule_start: "Početak punjenja",
  car_schedule_end: "Kraj punjenja",
  car_auto: "Auto",
  car_not_found: "Geely Connect vozilo nije pronađeno",
  car_not_found_hint: "Provjeri da je geely_connect integracija postavljena ili unesi device_id / entity_prefix u postavkama kartice."
}, pv = { en: sa, hr: gv };
function hv(e) {
  return e && e.toLowerCase().startsWith("hr") ? "hr" : "en";
}
function mv(e) {
  const t = pv[e] ?? sa;
  return (r) => t[r] ?? sa[r] ?? r;
}
var bv = /* @__PURE__ */ P("<ha-icon></ha-icon>");
const Av = {
  hash: "svelte-134lb46",
  code: "ha-icon.svelte-134lb46 {display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;line-height:1;}"
};
function de(e, t) {
  Ar(e, Av);
  let r = pr(t, "size", 3, "1rem"), a = pr(t, "style", 3, "");
  var o = bv();
  z(() => Gd(o, "icon", t.icon)), ye(o, 1, "svelte-134lb46"), z(() => xt(o, `--mdc-icon-size: ${r() ?? ""}; width: ${r() ?? ""}; height: ${r() ?? ""}; ${a() ?? ""}`)), k(e, o);
}
const wv = "data:image/webp;base64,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GHcoHYMB6WzJTY/YAPxp9+KwEWN8LVy+sbYNdPBR7U/NBfS42dj+cHb+EvKl0JQW2JTxIEOTgDYKg9ASebPsz7fymcprBFcoLARwpTI1yudup3cMK9/qVbo1/spFsT4kYQEV1WFhK2w2xJoHW7XU5Ln0f6LiH/vP2jCd0q3hOtH1P1vTRpe4+HfZGhkIm2L/N6X5s/0akZ8NCPiBMLLy4FdO5r1A2usxShPjPD9zvoL+Hv21AxG53LH7BCxAwGVQ6FZ5y7uLOHlr0+c2zvf6gnUIn8cmQlnK5+1He/qVergefaLfcmwXZpcjtlCRvAxOh9aGCaB/9gv4xdstzK3DyYob9w4YS1OQOC7y/llJ/d/caiKUMA3RvcdtOWh38uteLw4Oldh8Ui9p66rE/8kmOIqbnzGLd8XftRwUENMhCdP2CH7noMOgrBh8XmjfmRHfrLcVZ4+4qwksbwTAciNpUNWe44NMa4uzpxv3gxCi1so+s8DvRCZeMl0RBu8OhS7uvJrQ0MuXPvSQmvj1TaJjTaJjTaJjTZam9weR27LxHkb5C77NriZJgB9xhBI5Q3K01O0NXAlxc8dRvadY1EOFtChV5htp96XAlhBvnx45zgyeNNomNNomNNomNJZ7EEuN/UtwNMJerk1c/LyUWiVdMW0zihTdT7OORYd2g0Sr4jnhseLBJhtWCKVsBX2cH/qJuHo6gyeNNomNNomNNohqTEg4/K2sDr89yYXWTl3sPw114PQDr704tmVcfONgmU83+Dwu4MnjTaJjTaJjTaJjS56Z+pM1z371VJ3q1LurFFNaHxqImXqcuChVog4xLponhv1xnc9PmTxptExptExptEwsvenY+Mafx+7+qbXp8yeNNomNNomNNomNMvFoGZ9PT3m8tD9ME8abRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMabRMaasAD+/++3agAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACO/0Rdv/BvM8lq+b5zX3qUhmSCanpVxsT4aLSRPW6LZD1POvDNZTRYsdFzP2Ye2FORUyLhtoWJKm3dlyD9lwoCPK+IY+y5k5/K2uP0GFBNfhTmCsbYKuwu/uG0MXZDgo/qUM4+a9eqWmFeTTXp5C9Bwgm982JoQQALqm+FNlRT6a2aPBg+U7MasFlSl8NhqUF0XcV1KOrLYA52NW5BjJ5EhvZW2jo37azQoYrsIlZOoOU+oSzcCK9JLti+rjYv3amb2OGZ1+/A2XmN3x3dueIFvwj2ZaQ6SBZaV+sSYM158mC5KGp5KhKbcZ94QEUSV66fCOaWbEZ/OV2mBZqzMYKohxVNRKWDe1xAN7Bj89PqKZ9WlrAj8KifKHHMex9H6fFg0l5CUv+jmadK79z9oK79N0COLfL0GeuSZgp7h7u+Z50d4TmFNUWLw+6Vh+avjznTYF7MfT+EMJTnpd7jDjOabwXuMVgmTSQAsV37U9zzY0q9DOVYwtp9L25GZc3bsVGhe2up39EYHWN80/stf/G4DxHaOCyB0m+CXhVnZ0Nm+nBYuglapCLQ/b/Hq4y1lz28OCwCUynVqMbfgpm9At5okyPPqIcibcffMOuZZqUonA8sQTq0B2E3O9tXEpyqqTXj3LffDTj2s9boe5Enai29aME8/VEw4ycn1wjM7K1gDKbzgLpU+1k7gUUvtnXPwZjwfxZJP7/HhBLcRGMfS10+dc1TQfw8n/Cx1cR6zYsTUtq7okUODG9EPdufHpVBjygkiIFQ4nhBGUDsSBFgdFfeXJDBsw0J085Y4Kf7O+Bw/qjqdqrU+BCk1+yWu94FIDNn/whx8HVO6zUv+4+8wFG0XsfakrApWEt83hrDUH4X6wkM7IThnMpXdj9EgXR0e9QJkOGLX01E7ZGaxAjZXOvFzSrmB5/7SMdpgCXATxCMc+BwvywlG7u0y8qDab1/SXP3iv80PC0bzdxofeZDWptRYvLUD26i6fYMzv3m1Ga1Kth833W3AiEIBQjbFRK7y3q6f4LvcvaPNGSscG54YbPOluULVjiZNvW9O+5pbnrgLRih7YOzVajbDJsg7wcN8DOvArlWps2otHdozoDAJpLrRhVePeq2B5massYqYOMoiOGh/+0YTjq90vmDg2fwa9RjI3t18mEoi5Dk3tTz0KoFTir11RJUjjDsrBZCogqgB+rcuGu3nv8gB1xwACE/7m5J8xPxdWqtMUQlKFdkzwg/IviTeu5CuNSSIx3O96I9h3TxpSn/svk9azITRu4GjTFYfYNM9a/9hIcbGyHhoy9EDGuYuoiUy2U60Xb54Gtwbz8rZ5GmUXt8t/visMn/PBMo6xs/O6CxjJ9Gdf7MsFGd9LVLLR66Zihda+1Yn6j0xJpXvksT6cnNQsz6kRKAnrNUjCStUa7YSNxz2XlS1WgvMnW2i9DjhxleJzqfdvvrC6b8jQs8uXu4mai3aqET6Me7OOPvuNQhgrdJIA/2bYcoNEI+Ax8YnjcS4oVaEqW7m+nXvhwLHokYj2sT5AibMcenRRUOGtzQEwXP6jbO8HtXinCplRfdC2U7jWyNfSMsvw/+W52zpvThsGc2ZbgUr2eEDWQjvykmO1ahlhHvHJ6uFdSN+KkqVgejnySnuNSGSvT3dlWJoF/8xmq6sCvR/mzWvWNDUSqf98yJ42ZbZOBSxXB4bpf//p0ja0GojL4gbCyG0DR1HtrLN/T/Co+6Pxsj7cnHzKjDo80vqUENgbtZ5C4gQWdYPJTL9H1qYkUa10tvxmB0nCVOYXXTKuUXgQOvqwa+Ez3cucZZl9d2Ozj7m6hX/Cay851tQywYxl6WzToyj+7p8nKYNbvhXJcSO0vDUSe4wTKracftyhOW2eU5yFLhsXR+84kSajyc6EyerGliTOfYqyi+eRD/wf7obSwsmdfXwqhyAEGSsGyAfk9lpHg+qb5LUigBw88M3SIqGKctEIdzWq9xbNwmQWVFYcZIFI4AujTAhw84CoS8JtzcNbMBem+3QF+EKQIDeAkCYeWUp2eyzhM79fjNJfXYjsxugz5fOoXl8yM1cMPSBmsF1K6a73lKchR4h+bLEFlGw4BNnkV0J/OFMkxaVMAoLJX0m62MdaZ2L922UzF13cX0xmFcRdrrYjco4oaeu0lUpe9wRG8bk+cqRqySuJHqmrOM5+3KFKZ0VGasH3Jjq2n13qHm4bjPzLFJm6bcVGIGmKaNVoLE6zOXjIGga3aCleXJ9CtHBPV7rwrHVRz36cVztpefonegxahiLolVjwK37eBxW5aPOVrnB7dHO7ALd+HT1ImQpFK9Uaj73f86oZwPEAaiaidEv6qBfMVIVuyGw2My6GghtCSr1OXsg2kYkue1oXaniTZFnqo2hlgSC8GkVuId7CT9YgBxvDaHNbLXRL7JkLtb/uLh4hx7RiGPMKEzZ441f6qXmCV/iRnsKPnKjOeMdyoiPcx0cjPg3PGc8PzgMkY+kl/eml0bWH4fTC7zvlqSJPVNgicLJiUb6gpeLHy/29F4ym7rzybMI/bGUyBfn7DB4ccqCD73nrSnilS8GH6j2jVBvzZi80xBhp+8vzgMPiGQn7My2SK4hz1/j42DmlEyS+OMZcApnQSjBsO1e1SaoFRiVmfA8L8m0QuPsTMbfElnVOwct0XncQHEf6qsTwL1W92bZ4ozw6I4SB38pTKAIZNuXcJSd6MAxlCq+QbYyL14jUG4pSriKjSCnkYO4bt/mZ6ZwVBT+cC8gxHVrYDfcugaGmECNcFRy8FFDCuQfZglW2lE/uI4vOgExhAo9wD35dEPX3LX/iFknqjDEKzw86yGFvf8kfnhf6PHXmiapyZh1sREY0HRLF1co9y26cKifZ6WTek+PGueXnAlxf6jx/ufvKTD6ASM0ef4njGyQN3AP7an3nRqOxO0QamwAKRykvFt7jNPVjvHhcoIMekR86bKSsy8j1+2ZTCIPxPaAjYKrRGijScua8e8Iwx9PByRkX49dA5jXG/n05P06P0jeuHLJKQfahW6A1FFR6gHKWWKY5GYVvJdBDC9SRAMICOQuf/pEATs6afn1S/OFhlBwjWlQfHEfd8y2Ix2vX+0xkyovdukUTyTflEpK5wAP3MNElu2r9nkaafhF1v+PiWCd/KVobxVTwdQi77CjWa11I3LwKXr4RIS+VUNBvBwkbi/UflAp0sKZHimqzJpwMM2O/2eBgkyZBpBYlBS3BYwYBsLpv8FsNx1SKUNT1NHl4E6vEcdp+y42ax10f45E+ORbJJkPlzNKv07AS8NFt6JkQeVV3UTf3iVL2WfE002/4JkRwWRNOr5fweWCFIKJ3m4tjvK8WEaIcqBKqzs124pPHmRuvqacf5TCSH8pWwfXyFQOS+1s0lDfLjGqdy8BJiZOS36IV2W70mCZYlze7wjjgYpRcApnOUNmLwyAmnE/QpB0khr1OCuJyLLG+UPNUsI8xEl11bCF14YC7L3VuMjn01drkxow4zXGWa1OeWB/eFTO7mEQ34wPRY68K9E5zICnUsNF6KlCD95kG+aEu890DXqrVRfF4j8g7o5vhcPk523VTRp5b4a3ziOGR/uFKpyFwfW27tu85GRevRytrqFt6XHx8dxSOBfGQDHNKK/ZwY4WkXwH+gAC2t2NvzqCkmSlODTYZIX4d9THqw2PEHYYisaZj10YNb8YAoF9xU5CEmxy12ZQxQYCh3Ue9obcY5OGR4tdLkzIP1eu+BHMZlxMsYpUpCzpqMq0c/2mhKPllzLIzABwTA6xMwbYlLt4JFzGoxhbe2lHmBzLNqunxUZ1W5uCFVF5u69rl0m2GBRfZLMQFczY63z0pZ6RTWgQcMZciqBLvKk8kPIhcdRbPO0Nn8w/3q8DwLjzDb3xCEHieaMD6KW2Dq1jzkTMTXI4MxD3RvEheuoDOd0J5RKQGL6UVp84HMEAiXhz9HYQzILqKmpTT5/8uGTfunzfRLMxHDisNEgwKxiEHHY+ueHbrkakeMSn8iKId+1AOV+SKo/ZV/0RrsA7ZkWWQTv1BU/UiVVP5BY2ne2i6VEc3OCSTsahJ2hvMdWb42x5N+vp67LWt+t9q/q4p4rmgcarUPoXu1/L8ioNoNey1MPFQTu9axHQA4nQ4ob2xcB6SQOCd/fJFr+I6JT08Z0/20dFGhAiOnQL6BMhum+k21wgbgEmmEOZ2OM13mZUWLVLlQj3+j1omqCf8ncE8fXxFx3Vjj2zjw9n6qn7cu+lh4O311IDsbY0jIa/RMJ0+qM1dwYUhatsrWBscScUHzMJbEFrriIReOsbdJ/mgN5Zw8pl2WlIbXpRI0UAAQFmJ8CnhxnmNxczxxEFhkEpWYaBw1TONhAQNpDQUV3Q6BcqFYW5ce5VRcKR9c/hvNsV/7/TTN/Y90HpV9c6yXIVxnFG69EL8qrBDd8OCsO2m3vu+rU9gNZL6V1EDMlvq9RjjdVr3L8ux/5EGZ7QVZQVS9cEizeu0po8CJAQqASp9fd1QScJmTKL3AXiaOmB73Bos0H9ZL+JCbkoPRKElZ3sfTPL+pGKLOm4fSDwlckIBpNr12Lx/pPdsGOW+3p2IPi3XrjuGa4Uk+OQYlIpWp8R5meWRMT1uR/kxw4bxJy06+m4nsH1YvtAwXlh7DFGe4unUDCG00rH3hoBs8KtOeCTyQY7A/AoDKqY4vm/HyfejbZAYWQp+Djy3Kpb+AKImYs3P984bQhBZKIP6HIchT0OrClgijrnYf6zzjaoDbqQLzaFkqH3NQWAufGU0xsMmvASArc30sxOtLNRB7/wAH0PYenzttrLAVXexNFEflv6o/42L5z4pduedSxpwT+lP2Deg3pyuV9KECxr51fOWe40Dmkyxj/Zks7uoDCl+c+u17cYtsc2Yc9Gmp4dK+3RjV4167anYW6VxwYrgKXyLf/ZMezdNURLml5WlBS8sl90xS5wP91auED7mRz2BkAmcWeJoeLklRKdM5fU9eo/GT3m2/tLyvAXGMK1j+EOKTH31mkX2ddxPv6kRiJk/Gd4xJT0nvQfuUXm3UQnPGTb7u9VNBAx8ntFLZnOjWUOlLwRgZ82gfrg5V5QFHnFFmhkzhnteHkC8KTv6lKOKTyK5NDjHaosqE+fTwj5z8HQuBA28aDWLKC4zZzYqMpFhp9e2o0tm6PvHoBABqDd9i0edQfGFzrOYjraHBLkKEK4+l+mDghfDnyZ/wcRiRW0ZFYYM+Lu+hDmaJVfm9iNNpG8R1qT7HiqaiVPkwQ+M6kC8l1T2rkC7ApADaFUylTw0T+/RSEQE8iFrRwPDAIqFuwlANkXooDa6x9H2owVijbSyh2PFQDb/x/tTnDQ54zFoVBo5p7mcowp4Ig0IayzToFPH+gSl2bq8H7OBZc5I9tqh3RjysqnOBU8b4booM6+atUEl5ejrxg3d2XptDrM37A75hwPclpaFjo8AnXN/Mq7YsDaIrHtAw83hjjlFQsu/eM9+noZbbY0rTTHIPO8pTbPduLi2W5odefbVLy/gt+UUWKPHLlVJMifqjUDxlVCECm2ixLnHzbiFD7nVgYrgDK6JJJI5e1K8HRAbxLCMhi4DEmf9RoqlePD1vmkgYq/HYseTO5xnkTbyHJltkJPwUruTFzLcyyzIk6gii8BvVxLVp2afngPN/B5Yy4dNHnwxJsYqALQjsFW6dEFqSan8Dngm5JB71R01GCSwzvckuDGz4+QvQ/oh5zLuQTvKEG9MNUL8g/ZYUAYEMwQ7BFgumxRmygWOtvd4J7bR3XskeJM0y3lfKI3YoVWMZkkth1d56xELGfIjjjJ+fAk9+pK313zMK2Wmg7smiuCTuDZ79RJtSjYHs7n0N+2zSVE5VqYL4Se1hrZSgcMWMAuNRjFpoIuldQViKNIl7lQG5XpDT5XJxHypucmm28yPiFtYh3aUy1QI0b6gI0ncp7qyn/prvzZELS257bhYeA+xb1ozHJs2+ncHQZIi+9PR+M0ANwEHeALzaRlpCo5GSsh5ss6/xp4Hnw3OPJFmSmD2hvemfMFtpkRCvmQcxLx0G39MOdf4AJKFfOifLxw7IVhF50zN6NKWKMJxdg4bsW7ne+we6Y79PJbA89fbMgofSMR8qEmxisyphwpmTJmbw6a7IsZxSy84NwjNcUHN7GZH5kDhnfg/XGNUo8bfc/wpxY/LlbHdU2vMwFxsJaTNMm/oeCKntabZhQKOdq14oIUMp9CbC+O2Yw9mxqMeS7kNgl/i2fPkhfJHIm09W+f4eCDWs2DxQN4rEgujEEeD3mRhgXybqce3qRUhXqNqZ+b/Du724Uq4xvhdsuUZRQofXtECvAzhDmfQQC2mT/Da//he34W0U+BykcTokh7XjVHKrK73EBSDyEVd2rMnEQJX2L1+rDoaqTulTUGbt1O14Ch6s+H9ASG+2ELX1kZGUbzLiV3B1ATu89mey4d9UZ5Wdc/0eRJ0KlFq2cTvA1kg4nVWoIrTj1URXJeg5KjyEkahPulCpzbXAOt6wQ6W8lenABuuO/B0Ngz3qth+aVo4cmt3z5fkuG6giRb6KvCzmx3sb1+B0qWHi3I7Ka1VqGiJtzl3GPJUduAeQgceXSntle97HXDyL1NJHetwQnoqsHJHGBvAhvHqjucNAPq7MPpibM/RbA/i61xe5HxpIib9Y1CbhAJUacbOSlu5+/ip5CqwqaUGGTlnmGGMhZ+W+8A/gLLXrH8pmj2LP4iVE6Z6kzq3ipaRZmvMMpH03WKhOyIN7JM2cg8oWhmSimjk6hhLLbfN53j/iVI0CLfhdAbYVm2H/aRJjIeRbt7mpuKNX/Rh3u9US0aEUsbzPLRYdCA0fnrlzsBtEmA1+E7yWwmPI1FfsNFTYUXKGJAB2+mtN9Uh4+8GVGBJtfV/F+Gp6tDb9i9Tks7FmTm35W078xRBhIUwq3ypvN8TRYjvHap6AcI27GLGh5oAxK7dCdCpzXRISYfRW2XmP91AlUp732v/NaJzytRPzJZzt2EivoNYwoLqV0BH5s1snZXVVDdX8wCoeJxjHQtLQIGQhy+ZNm3gmlHn6VHEWet3X0Z1rcIaFPx2nGLswFeciIAADJ9uG+v/CH2By9IStGpdQ5udlcKvjuTWB5FZaoeXxOg00CE203iTGwz03AS5uWUusfEn1jfVUkd1ffnitBEo+TRjUxUC8UkXWuUJw6cuLYWrtVr43T0oQ4JleWIF5oJZnkJ6FmWeiW9JpyQUd2UrigYOJVhi7qzU3w8tUM3e3a/GZmseJWXwEluPJafQA9th+7lKNfP03ndhAqvw7TRvIGAKgxfWfm3LTB4eWDwxsrKfjQMKsBqLqpDmJsmiqqZcaHK1U7wG2Z0Matjz56PG/mqrNiMTGxOS3+QQ/ztRNPcHVuTn2eHPIx9KAHiaPs7yVCEA6DGefMRZtgk0crdn7CNCDgr6fGfoSPymIw463cJB7PrXLrl11vb1vUfCJtwOKiusyvUUQy/fmHCj5Z2Crh5uRWJdyQW61+94n26ibL7u4ZvH9OJO3E4QuansxScaFf3waRiDvYRn4ow9+Jsvg3qP4n4Ph513tXfGlMe7wh4qLF2nQ1ymlJrQ9iFLGI9V7JtA2jbZO2GFuRdx5d4X3d8uBbl0DqyEo71bBy3gcQzrMBhooj+/gxoZn+FKNQGN5HEoJ345XNsY5dnvQIXo53SuB7pEQtEEA5vaNDSmkVyEUKyku/oHJfktLhcEKq5fWVanyX1cF0TOH1RjJXSUBhSx2Xdvtqosyu8tISseTp6UH6kvmihDBpWHgLBs6zKABFmSYlCANgwExJJ8BCGLaT+LvqkGexHd9TFGCtsGAAMvcXRHC6Xfaxr+u2lRdDrtgwjnAhpHT6xT0F+XqME8TC4k8Ey/jxhujKGWPYz7sVL0y8d0jQPh9DuMaRaHXJJsOowsWBXOLJ5f3Q+iIaWTo9SvCY4Qv8Gu53tdeOO0jKqmDaK+rtRehdLIHD8u1JYS5pGSsXOJxfpse5IsVizwfe/+2FJRWnn9OmCmJLr0TSamvDHjLtbvxLvV8GaKC4vKNQeHXjgQ8AcCOUJJ/O+NMWWgCtPiHVBPbOLJY0SG+MKOQvoFXnhJRHpcvBc6f6937du4LSeb5KYxj/dzVxkWj2+PDA0kzXnCIpVFKqRQUbx6g0aJLeUTz9lxeQEUGmElab7ECrQYySKprUvZWsp65U5lYf34u2CTFSjsxTF0ALsJRIxt240talkPL5WxAKG1xFJVKJG3yuYSEJG28EUn00K9FmsWwvBjHbKlHNaR9U/cjWHEoVnuiZQR0mCqCT93q4mo8QDFGnRW6p/cvYKq5SXIaUGP2ejk/q0WuG9fssm43i/CDuO4JGRDyQ1EmFr646leYfUQ87w7L9c0VZ4UIrIU6/9L3rBqShS3ssXoLjWRUCBIakZiWecZcQgMIaMCdVcgUJw9HysZIQLl/HZ+YOmDdodYMN8/wBjyVi0kbqVRG/D6mfNMAUS65lTl3yeshfJQMlAS4MfrPVg817DpYM6LsuzsRVz8rVCxzdZrrDp/5KpMijxEP4di6toWxbH+/6w8BQNc0NKqWxBuZODAFygTKnPsR31Gqpeshs2g0qwTxP23UkdjA6K5BcePTSPl/Vuhc4SgDEaFC7nk+BzeTzOnN9o7QHrecDbUpGYFwQk78qiBvNhJZIcDQAz/d1wJUQ7huIsKvwJzVzs7EJXwhrCJ57ObQhrhA+uHrY3oBs7UP4rz7nc4xHqJ44OjmjBMvu0kHMUMinKJy16Okb9q/jS/W1tGiN1BHQ1L7GR8AezBBoDnsJPCKZo1MNBLUVIWXFr6wHkNWnY+i/0xG1wHQCI9hyhsswF5nZddhphCjlrdquPd1sFsGWopCCFj5A7Lfhh95Y5xSGcGOO25kIYtmRQOCZpqtOvcpcEoab2L/KzDWcGte25dsCTuVEdon3OHz2hDINeXknroVjQnty3UQMqQKA1ZItALipKAUxpCXkPq0AGbrPs/cvZ+yc+Kqa7yADDq+yMDwh0Gmxt1QnoeEtvSryn7VW/+zRqrrkzVvJNp5IzpYoQnYDmxEzRSV8zxzI152CG4e9iKvxVYa9SQbgiVuZjvU8cB7ZfXhNhJltH3DCdLPIgH9Ygah/VdUfB9TlQ9tH3yuEDFbdzObI4jEyHKtOE8m2MQKa5U0oFiI1VehLWn7tlCHX+w+75+sb9BWxo25CtAE+4mGazuIs3gvXKb4F/NwLm5UfDiJJVPuPo9xdsL9FWv5ZtZhGEmpIjalCd2x7/bF6y9YfHBBdRBYd9+YC9mvfaG/9qI+XZopemX/Ulj8DWEZjXEoBblACdEjhjEf45N4EOYxDsMz5rLeM1s98XcG9ryAqtKdJ8HzTd/ZoQFlPsSoAehUUlAoULigL7AVmPBD3KBaTCPC0VTng/x+Qx9/n434PuG4Vgz1x5lLwPZhN3fIK1AoWsh2KW5ALuv3Mc2wBAOQvFbJq3+u0dX1g2CHeEKgJAZCv+oU01k58JDaDuFC7K/eLDCdPnFURqF0TBjiS3J5hLeEGnJQpBKwkIR2f3TSGCPoS5fPk7kMfmSW7XJFCM2pVYfjz3w31t8PkyZ5lAF+lE6ndJJFTlH7UQ39tlChMX61QKnDL/SjbV9/WcxdXJ4I/OPps044g6PHWyqlA6P+sBA5GB+ADf0Rg1pJ5lmKEX3UVZUmeOEu3cOWlJ9EQ4EnLBkmhj926lmwPSfy6XSb2KY3Fr0GsnTQZwa88OxmbitIyF7RdX8YZAGUDbBwiZ0vCk0kX57PmVxggKs2Yv6eVhXwtJwm8VIrtlIt7mIwMF0N3Yhke5RpJlpsdU/tRvB+rZTHOeLR+MThk2ORGt18VXVUsM8QgGzgiuVKdEvpEWAd6hWDyjnPVer0OyX91QL/Nv2rrtnwrtjH7I64DOe17gBiXMr2juxIIVd1/isF3B6F8yY570Jb+PC/JaQW2udmyTKAkRL54DkFoXX9bqPCOdJwFqPrTOhhIU9ieheJSpcUzkCEjzsAH1Vnp4aYtuT11zucG2QuucTubnjV7OE1frvjZwdcyKq8isFhSFjH6iObQimHSSqQH6lfJouTPzxK8jHV///6vYcIL8M41laGwcCFTYde3LQkhx83OxJnuqCVGu3RjpSNM3y1yuqtF6A4bDCcB2B2fbk+OzhfzW6vsEBeQ89EiKqSjE3Z5FWGt3HxSp4xvPlnBElR2wOntivwfqToAIjozpwA/WpGJH7qtw+I+zWfNkx0ZgDAQU88I3TU+ajYB9hCM3YfvMgSUHGYqGGNp6MZ8TMPHnv2HgEmoEJTWHUjR/hrUuBkzMPVQqIpRvEXRkz2OaWEC2zkgbhuWGyWlbKPPxfm2NO9YKDBOBe4shUgj5Nl3RQQHyMkgxf8AGasH1Pq1Q8q5Laz26XAowp/478ng8ZtYOyKdatH/CwlDx25wCEa9jhk4usK5NMLxpxnh1ftEWvtCTH10jrJFec1uHGALjdkeTDaaPkQp7LP1Aa4lwLdQ86wD8FiXLzABsC92WMwJXD3Jpkuaqidx1DcvvNa4/yJl3RnZMP8rzwMivt+vNs4MKfMLGRSxRbKP0O8GHpyW6FTKao2R2u4+z8NmlQRW0zg9YzEprqQbMGDkeO6fYHoGkgwUT22/sKFJTqkqvfec+gJBjtjFOnLjWAeSjZ1zYAkVauxgE7Zmqq16wxD85q4n/0ggjFTYd/eTNpfaSsvBN6G0iFdaP+ifXyeLpshR5liJtpUM1VGIlkbZ9N6VEqFhI+93RYeS8F/ZKmrdexL8LSlKpn5FxcjxR1gqgq3rEijKb/lupJoynb2g4uhVlhUn7FuL0cV11ypBNe0x8GV2TciSnkOOBneywZrAh5fqGYGRNIAipE1cAjVvCuu9gzUfZF837Ga7iZLxqv89+n48ZsRh7HGHtu8H+QWwdG7e0PG74q0cujPDRGLKgXz7xDStBJkeYFO6KcYq3wmD015I7UWVGehREJDh51TeE50YtnpInQXwf7IL9QoU+5vFwLI73tURgytKKsv34aVSR04Uc8wtQG3AFeuIru8wKqOdKhLrkjLdzYTJql5FZp/orfd+isBnq6H11e73O9ngGZVgDcM0V7bWNCuoqxXoHkq7eEhwAdadZQIeeQmhrSU/Zg4fYh6Oj2bXBqPP+1I7W+Ss9/wsZj2PuE1ejh24lZODj6bPSC4AiXsU+B+1fZxcAuLK5aDiOsGJ6R/6Gwzwsq7e3/6KdHA7X8qMU+q5fgkrh6wIjM9nQXBkxxIsKOojP1W+ZBRIqPzj9yzfiBQaeGVBbXfwZFryAYIzYVdE6TkBKWkKIKyHlaoHdsl2Oj8hRg3DVra/Qr3UvyKPkNDfAjwTrYwKhA22lnwFhA8Gg0Oz6MOERVkI5tDmhtcbb9thosRulnjn70Nw9IQHRmoAZ2kYRyg2rp/7RjK3vePqI0QW+m2zs+AaHX/RzqtscbVhpCd0WCHwNcUTXauYQ7bhY2qNL2v1HEs8kdPWiWlHw2Bo1isGR5JHUGPsCzvXXmtl31sp46UR4j1BVGrPJtXtPbG6nDDk1yf9OHiLF1efMlELerjLEzRXLaySAcM4EzmyQ7gkoKXcMd7yOiA7fPLyVMwWSpUNH9ganRIV5O6PammMlGd8lELYsAMFbZEGKXaRkN1A7sXjJHFC7jR2sZH0WkauxvkSKdREnv7bPEkBgXmbJ0KSEJC5n1xkCbkRzcTu8FqJggpbDdpZq3Hqau2fLQFhP45GWRFNl2yd9EkeQV2Q4/3St+UdgWjcJsxLngzUn42sMTrGoFJOMsa0+ovwMCCYJLqIDWpA9PVeXjLEHyCvxhM26jNnGBgq7WdI+cRmAeJrJWk28P2+ZQ7FvGKFfQTcdaxGH048RxDLxZXOAPmQdfC2HfGlZaEQSDlUn8XziLxqb4s1DuQvDk3NTLGdMZSg1g7VMBj6ZEJHt+MnQyD2jtE5Us6W4+2rI44UvvMno7g4n2ErP4sT9E3AXip0axHe9EcmqePqVYwnighOlXfJWm64nP0x6hgHWHEQbKooeMvgzlk8YPXcNVJYpy9cDRvR1T/XQBkoL5zgMCXbe6p4CPQy8PLOvZGAMg49cOiCx/vfWDLTDbdYLb1BRGfqhfEIrtp7KRwczVbKAr8prn4Q+jEu1FP6TluNU1850DsOCQ4Ge62nPkoP2RVbEU1aXlsm2eLLEmDIp5ysiqqqLbtkLtaEgpaZedZ6m76fIWsC+kAOV7VrnrRhYBVtb1zpEsov8S1uEoi5DiPwzQINPM88Wfdn1Nt/nWxXFt4e9jqyeqO0lMaltp6e58HV+PcbhOa35gEQzsYIilwjNuqggJzGkoAffwZ6FscC9Q1vSKcg2vb0vX6uTYj2lV7k3gXEVTfm8kd3IJcYJ5+8VMN5+a1jvUMi50KifszdEjh1cU+ML+uduQbVv7ByN1BKCV6kc8d1CypTgAvwHbfmWaeZJNmuoEhAgyQTtBliexrzNROV0tGqhfNQJOt/E4jPib4/f+3kIcyd9E5mZBlqeWDgkVrPRevrJAPiEf8wHEZ7kniyFmT9Tv1YwEmHaEDtBuIHxD/il+bptF7kMvuInMA0c/EtwpFAOz8DnwOlEK5AbM0xrICHKkmcg729U2wHbG+N/nbUgpX8wRzOhZAqe7ICPpICaavI5+O/ZNH7XFLGQCNUMxi4CZzieAfsS6dkUCvLEDEIIfk2YGWPc0p7DmzCflorWqIFcadfqVEIVDtCBToxPLYj+HgHcjleMq8JG1lTJxjnnoVP4BYssi4ZH5F6EujyCUTR6hOCdnpYXW1cAPIkO4kT75UmA4PyuuiZMZH7NYK2Fvb4jGQAWDk8IVcP91SL1N6iEFlbXVqsqk6z9ffracCLcA9Ytwn3N6rNnl5mL13qObURf5tgcz4tMvxwgZAABN8991dxHojQgc8gqkkHk+ul84sRoaXxEaGeHkhFnKnYYAzWbY3K5fFPeO3qwVczBspF4Bk1WAhRl287SFIOIVNoGhQW7tNjZBrMPGWUE87E99kwWRT8oAuk5cL9jKXG75cDvWjZoSsIKnBNqY92LGqGAFUzkBUDsUW9lAgI+JI9IyYVXoSEr4b9NhbYcplk2aQne8pEaDKMvsLpraXrVHWqPjqEmvANL40f3PVAgAP1ATIVQBylcU/VpaP0AvLafgetdrfa08Gc/3tfe1d9vQNjl8G2GOeoLH/SnVLp3u9MTo/SOU/QtFLo395+MLnIHXA/Hnx53mhS5RAdrqV299xWUwa3iJEcThIEpq7/p4gQoO+g6Y+ZFUaA7zSoWQ7BSCBG553QeSsgT/ulk7aGAyfDseqPZsY77rCvZzAltPqglqHRy+ojhQvcDuE9P2C1CcyxMlhWagq+OyNOKSjCD1SdjPDcsWl1Fvx8CH0RuHUQ44Rqumi8NTJCE+pCLAnEGYA3ekrJn8XCaPfcgG1bjfhffcW9XPD5E2h+YvzltmyOzCl0JPsLcuFUHvcbjo4WSIfqPR4bU38PsCvtdXgkwO38vWj7G83tjK8TFTmC/DPBZqNG2vZGsbrtN/sPlXWqKAakc2oC5VpEVogP1IPy+FifTTgwwJrMwPSuqXv0lOxRx/1imtXIVZbCi8VWBPVNWMOXZ2d07UakWP5X8uyVfmUmBuIJo79DhjhA0L6+vXTRSvOUYMeirbaxixAVRqXBUqOv8zMUebjEtBTZ+KNWrAvN9FjAAoSiSVXFasIaq0UWE0EsCvBBE9iLTl3vo6qzyqNO0HpOknk4loU1mHKt/Mx7x68BOAGL2XdGTdFMb4jq1dJBUMK6axMzUnJ+cd9eYovYLvAIpC25ddZ3BV36nyA1wJwoPLPZ4b0q/CwG93WeTKK4UdOu1tH5iMrYRiJL3yR9WNaN4LGhRiTbeM1rErbou7L8pnG426QaiQsFiOVxBuymBlr+JqLA1QtonJA8plJIgLrYnqC8taQvEws7JJVK3kfLaheQga01BBLyKOpqdA6GgYU8eqtwH4QcsupJUf7+SXC7fnSkLhclGqy7913u/BhS1wcMLDmKHdLzIVpNjiLmlTdHcvu14VNzgbRjNaTMPQzeCKQxTsnHY+Dbku97D+RgGLMj72lBEaVRZQefkEUI5o8EHef/NV3fCv+tTsQh84aDBRORpqbW7fdZbvH0gAX034G6mgYGnWo/Neq5b4vGyH6DWLeXm7C5Cmtxkb2ZkvZZqq5uQG6DmojCOyPWOfEme40pqHvPYx0nxii85IAqlOepxAVozaQfar/MurOs3EWxTHcvaywIzAVC48jC+njLA6YDm/aCVnzFW0TQhhVexo49ixoREWp4NOkJrmBT5RfxaaH6vXaxAXOf1c2elYJuC2thqo7ASiIbKvJkejwsZRye7AswvX//npRtP3DJHrlPShqdls0cYdaICbWh8V/59oOPtLV1tTpwL8Qxo5BRvWQRKPphUQt4Qv/d0naEIMLPW7r4OFtTFximbXqv6W0qvWzOA5xDZeNpxqVQ2oXA4SZu6+PIdPoUxVg8pYVIggtNAi9DQcIjLY3xB7Vr2tjSfDIzQe7RQnybrwygaeh51B7jGZp5t0+H6EHSRk98yisk0UV6oMrtmV2mOrmyu5Cm+XbKNvi9qX1cpViYQ6n5QaB1WrUWJqdhcTFb1pFBGweIeJ0Ty4UkRqIDJB0XAJbJoJGHrA8ih13cjQDa0EuHlPW6oAgECXN/yBvGOj3GEzf4Xg85aAzrz5fBWXNiFYfYVq71hQCL133qtsH27t5XswhqMT5glPkcE+50JSQXqaKQmjkbUl75Zgzt/3W4TqDvErvoPdzvgGxTaor/1gneaAMGL4YOcsSdm6f8EVz/nbSzGmpa1ZyTk8ypr6CVppKTbOE/pbpporIecXEstUjCvjpVnu8bxvgx7b6hnLotN0L10ycFSFbeZpEF31uzxrMwpiklNL7yik5ad4D9vmKr1QPO0IpG2a11/amBTrBbzsmUzl7Qw77deb+hJRtt14GAL/OSZjMRWVhJ6rDLtSVLdzKqyEX8XtAx60uPRjqch4g/hjua/Se3+RGEcVRUZZu5eI23ZpBjta0FPqmch/17R+vpcKx4qxvdjbuM9CktHBRG0r/gZeMvNEsYMrUaLGGgvX4N6MuxLpTv+IQOHHJ0bJ5r5qrQ80FSQKpkodZFYuAxx4VNznS4lwbHA6Cby44cOBSr7GQ8sKuo0v5L8j3VD/k0V9GXLX8YkSnaBfIVKzDmMuZ6iymWVLWAP34OR24/pQqqd1JOjaFfSRBx8TeQGt7i4W0AzjbLI+qySCsK/zgwBC+DDUbWTmtFSYhyWZjXX4XSnsx9gL6meFUHLLWlcPbN9/In+3cPoP9Lk+Crd/erl+B5OXPv4S0lbF0jOluR8iMa764E71HKxc6h20I6Haw3FOs8Ru78rf5QtYtwSupgzAAEPIh757MoBKSqvLOtWxb4Wx2wVOZd6/YRSwNBH/jgtGHGoA7TScBfCnhODE9WALIfUkFHZigHsGombW2Z430caMRZ49bXlW8qhMwaEKhHnKuA3DDsRX7CobKDXOIsgEDNmy4GrRXOK+KwjB2ZJ3/hSz4ogISiuARoVioJJlt0NC12QytSFoBIwkE51Z1sXK98JXimqkkJobfFI+9eufxdGG2WokKvLALwsu1n7GybYskEWLVI4DT4snIxD9Kt9h9Af55uELmYKPt1IeamjH8a8WDzCrySinB4vfNqBaKsVal7BQ1LA1eRwxUdnmFxef2yGWfUgC88TLU3mexbJYg2+XMNb+7Yycis4cJZYWSK60vQEC6rjeuKUNddfsEtdim5B5IikWHqG8ciFo/Jfu+XxomVDMyeLbiUpNQlu0Eh0IhZTSiCcZsIjA7R5zU6BPmA22FXMn+1J8R5Q4Ik+NefwAeF2So2VQt6ZbAAJAmdM1gE6lHpCOuxPHqyhhbbNb3WQEZupc394YoFcmmdn3HBCKW/DfHBOjbUIkN3VCoCTuRQVyBRddUGiQWoEa5i/IgkMPQFAA8u42B9YdL7puaiAi6vGtBlONxZXL4HNj47aB60Ui92EdHCamgOBxcRmnLlRkaNqQJZof2xxiU/e+eo/Tk/LTVh2/EWczqnTvOv1XW025cVO77lpH2gHUB+7XITnbwfmXiSiHEQXSLKeuT5Hr7zKu75bN+Z3BAeaUESlVp/bxFt/ejgX74kvTaZLPuotO0E0eyItHVyzavmf7+ewErWhRiydn0nvk04F+uM98rM0roCtgddoM2HOyVBAE1adaKLPFeI0C4SGqw6b8N4mDpUAJTGQ3axvGYH8mqICFQRFrlTuAUo9HPF042+t7HtXCPph1uzlLrggfpUf7iDh/PqXk9Urd21ztuBGsVa9e38LfY779U4PeisdNVhKClJPzmwBRDV3Cj6lzkK5AHMQq6uAhHljBOOlMgRbBV0jSWpsiN/zOnP/V9yTmUXRPztkSd4HBlkvdeBgT2RUqz7kElFle+dQvwJoI+MPFfciSjkGkQLnFJ6jhwXQlg26934qyePtPMOkAVRzOl355t3D8pJEvHYGTLNtCvVosR/n+3rrlYH5YKonCXux6ELCldSJCd7Amn1jupexYWgVglPvF1+SB+O8LjMEhopApvHZ7MUYm4bH9o/phvzIKf0WrjJpK3ZUE049Xgi045H4cq4WrNAIyReuryFyvegn3ZXososzKBW1+NvRZ2f8ZstLPLIvR6p66kmPt5j1ptVb0rRuhIXvCiDxfLGZZM6UBdLIw1eVOQX5ePLLFnd1AGGSlVO2upAO5HDF4inygn6qx2hhNkeF1IoaSgMgGKz+khFiqpcC3fYD7daN7YIJIN7Lb0Gjc84JAhvkFzx0+BMDc7VptQPtvVJ3LHfGHedBECM4PeHP9exWA8QLxV9mVmvbim2unLSJUeOSy6cVzwFx8ld1mCY/F8dECKInEpGurGI2ePb69ugkQPZq7mB0k9gvL2ofE5xHRIQb7xmBsBGGtzRwMiQmY9YiJLU+Rula+ExpAAKtKbsOTJbnTqv4S9YJSts1zD61zRFxddSPKO+YG+0L3HdbQMvyS1awdO0V/ry9ikVyAliCXsa5MwW7CdCbB2VlkP0zIPWm6KU7NVbF2s0n7OE2HvIAw3/7sHpWeL3EkdXztmymIe3CWWmXQyX64j9CoRoE6e6A9OLZQrtZPiVs5oolyahuwWktTO90nq20hcmogzqUfmj6mlG+6yrsKhizBTA/lXNxqzaU6lMXwzKhAfdO5ds2UyjRXiUt/7+2ZbRNxYZWXxvMamtL7Mm0E4W7feVySOlZKajCHVCdKT+duXKVFEGN3lE6KRhLgjY5b8NRSK5rKKaAdZijKQ1zaiGs0JEqRRBs8rGwQTRtBXLi0UJzEk2+n2B9liueWg89uLiTN8Feu4noALoK/tfpiQPrm4w0BMAZL/5cwOchLMZICKteqNsj0snDyiSysr2mdOuszIER8O3kdB//Ilavge+wD3aqzb+nIPajyEywxgOXBlPoccQDR1KBhAPy8XoaA2NZH9nPNrQMffW8us49Vv+czhdjMzVtOxBIGkE/KaqvlzXA1FkuqltOFZKDms9wNvZz0CmgaivTtLP1UtW12ZX2pRj5K5lx1zT8jYjxV35JAfgwRGOacCwmpXJPes5P9NUlgZt/k87k92fPXwBGnl8zOc7tdbIZWxQPWzlg+Q9lFPRv4YgRYQDrM9n+MEWTQMJjhx9w/sSxXyYVM24JV1LvRNI+A+u1348lAmiAw+wxJsgGDvOjoHeQVAOGPhpy2r2IrzqkkMkTPQOhNT6zpEvwz0yUtWSE8PMlWsbQrir815nHCBvCOnCfTmZrxiDlIPxe+BZpMuKugdiij+IDSX8ANqVD3aUgzQzThaO2PQkzoSXyF2bCQMldT2Ug0qGkLuHj/4zhZ2aZnVeVlysHjkPuj8bfFCsjc3eTEXc3HbiSUldRPpaWCHmop1DnMBPseNuRAK1yLmhqSGpclZWPSKX7xlwkenFns6rM+u3wFpnBx0Aa5fhI2oZTU+sPOaR9rIYgK1nctlkPSUMJ9ZHOcgdcbrTVtpd3KvPS2NQJzC29kf+w5PBAUV2Gdzf4uPbaJj1tM3uYBE4Hcf9iGwBhfQLxzc7LADBuuVGMz4Gf1jSV3cJgfsJpU2u5M6BaEDuEV7TNUI4aU3T4ulzKR0rDRDkGu806Jo/AIOlNOVBjPTwY5SeTH845Gc/zeS2AdKT8xkLc90MtQAFDzef+qkG4Y5zh+FOKfYMFCimqrderb3oZqxosdYJAKI3CNA+EsBLa4Bs4Cmy83V4lF6hhAQUHHuIY5oYAFGy125oYfajIA5aJn/kDCkY6DkG/b2Ep5/GwD6QjmMbu6s0De9o+4BI7KI0KGW+wCjpLruI+VRgfvlHGqElHxCngHKVUlwT80gdR+Alb8Wpcf1gv21/ccQkFvfvU0LJnBYE7wb4M1joRhT042grHp7jg1LqoJV/9QTr43OogmDa+O70Su7QoKs1fGz/0tWvFYqCEjvMHmB+7/ULy3xdCCZ6t1zLx3Ie45nW9ZKPdX1GbMuLd9HiIBHRrMd1O8fK7WrjGPJbnvGWi8bIW6znqwNdcvPG7z/Qf98BPpe2HU04C1iMvQ0ZfkGmN2vvngaUVKRQ2xNRHNKtgoF8supdEFGqo1o/wzfeSQG6Dkr9EVWAt0/Nj2bLH3Q/k0U2/nQKpP1GXQMntomES/b/r6dYW6CuARUSGfTdU9bHArggulTspqbusn76xL395H9oRPvhqqsNjcLHIsfu4IOykcuG/JCTFQ/zQpT7zw114G8pGVmyrPWWBRJhTbEuMP80sBSUT73quP5af1oYkzGssem04QH1K4Lbufa3ChLe/xUZ9krS7oL247uYMLGZ+bouplbh2Wfd2/ehZxGeprcQ37BrGGfFmm39TMWZoSOzF76lu2GijxUcKyS6qek/OdUMwJkkKaRw9z6sYU82KdLd1XnPeCo3hIX5ROE9bdEaCJ7+IJPXdtCeftdEmipYLeIDO1vfFdSPkR2HtAo1LMukXHRbfp5cRTdhev16G8zsfg9mYbJq6nNstKZL0ljOw3mhgs6cMBI9PomHyBYJQAlFvCf5p0agUf+eexWBHWBaQaHj1lOQ/etX2IXf/4xJ+2SnNKPiittdU0QrcFTYh9LBlBb5rATLLVCuA5D6YllsMmADoqKpLXF6oNaCckEf/PpUVeaNp5i23QxEG8QZ3sFo5rNmwzlB/0/cMnSPEb2cc1of8rUbWZ5YUZUAgKdXCzsuMZ3A7YqhMSD8/qanR9iaoloKyT+xEqtsZwBwt5fY5ExpQdGRMBSPHiIdYM2jAD8lW7Z1eEDASTe+E/qarrJju/GUbxKNdM3uGqv8F7yALdfgJIlfuzgVOzLyQ2e/lHog2SVYSskhH1mtKRSNYhw9tGj6mdz+x82rQanSGPqnnO2CxY0XzrAzefMuBbwRmVQ9Evp4fTZFV45XiawbB79R4L+dN5ldrWy/hgHQ6pelWXSPNf2NIGOLb7UWFY9rRnSxdWTOSorr3ELqbw+yEVa3t0iUWpQT598+1TVZNRZfSE5aPz0ZrTP+j4WnwMfj59/qNU1a0N5P49SV2oQ19+Mo5TZ9NWwDfKWoSbGFP+ls4CUAQhmaV4h4OC/XYfS7mRfKedzCZb1Tfag5yvkYfgamQKOHPs0nn3G0keei4Jun2UVvEs1ERgX4pqoBBRITU1AFzFDitD72nxeXuLIRYMt26H+gilZJHybs7N+EYhTZrx4NXOP7d0DDyV3hp4fSE9UzhnTy8MgVi03hZ5qD/y6vuoGHJJB3znROOYTg+nhWmvrHMVYE5t1UuLWGEZNFgreraHR3dIUJ6tlF3ibA2ZolqX7RrwBSfZXi6Rb8HZUT9ghA18eDKzh64rP4rl9fFmj3y/3KS3foMKeFJbCXlJnAIPkGY7/V9m9NIPJDkKUo7aObs88CQZg6NxrbbTz2o+U1L6Lf0RwUP6RlXISTpgVhQG8me75vipVKC320p24izjjjeK0go2ZBCk8E8ITNOxLPCdoTr6Kv130m+Y6gBfNzYndq1DWgO5poRhjtDhQJu1q+ZYIB34wsSUu0aOWL5utZ6uzk6eK0e51kLJJUe0w7fuxaPKpL0Y41UzKwQzow79AfFolG3cNtmQZ1MAORMd1e42mA73+BaYjxkKGLXmuzTtX8PEeXlz6LqvlCxYiuvqERNMQh46J7ufNmt0HsxJ+Li809coTuPunrPklxh/yoX+52fTRYldF5ly6FVDrlDVgWZ9d8bEXAlI4pYhLPbnl2ZM3dFNgNs1IluNPtnKFCtUVjx6c4hnYFMwymdSy2zSE0tyJeKwN6P74qMQ8eZVoqM0oPkdygAvvJBFkh/HWH2OQza4cV4vcU8qVWT3pF6+Ve4LeKcqxor1/9SnUCJGDf2H/oSMEQtVbj2s8SwXyH99vIdCEI1BVKOdfYxmEtaDp+SJcu0aZ7cwbAYaZtCy2SA8J/aIfrDk0gsqaeohQ4gSrxMYmA1BSawV+2HScV+bNFcdEOFfbOWENcLNI6hjfncrNFFt6MYc2E3gXHak3UIAFUL2iNdZldkuyzAlsF4YR0DLESxvKFYMxTjxG14wDmN2SrgimSalFxejhQEE0BBD9S3wecyy+aS6RRfb2aMxKEorvS89TDOZ1ikwpRF8aFcBDkyrODNYUYFYpiITHgmsFo6554VfY4XHlE+AMFYlqKL9AcjrpzZahweXi7MdHJvArIAM5JGN1SLL9Q7VDFzBr8gL3G4ZCh4s/AOD+y5NYqe4k7MqqhsMW8pILaAHMz/4mO4n5hwDY6K7Z/+mEmgWK+wZvwleUTnPaYyWHOw/0F1Nc4508umuZPbkaSiPzuzqmQwlmz2G9jJOxKc8ae37mvqI2H5qZcM39d7ghzkPavUu45o7enTPLP3fQf31w/wxRe069A8M4MfXGBeWc/MVeLTAMdRyLtKuwWi2Be9eEn+cqMrOgkX9b5vafoqIPzV5DpYhgza+YPpAgSTjM/rO5ceezuwhKPp7tK+DsOO1oRuZisKnE9Bm0uBfqSVurKDpn/FkmQdeWVOVtLMG3/aUuRCH7S3aIFiP6RzBb2+SwxcEiyYfQvZnYZiH0LyRU6tlFu7a2KAvVDCaVgMtVv+iutW2oU5Ot60TjQDiD/coGjDoOi7/7s1O2ssFm8gVdE+lulg9n4T2tuwP//cMmbQwnoPGJJmkw7zHDjjBXfY8y4Zo46I/zrZtZPFxGUHP68ElZI9vWlh1jZmMXg4TbzxvDyuQc30VpzrgbkzgPwabthUa/3VUTjcRfJOpDkk1BGiv2OW4GmrMlXjkTvJRwzyAZ9IZJ51VBYv2oERkt+3DuwY4hT7oa1rwTn2wEg4lbFAaiyK7FMofDAo9XtdaMiWZavoBZCfqMRc/o+CAP+szq7D+MywtWWH0LlWg+Qt4m2SdSBmsx1z8v4b26nc8DUydAOv++Hy0SG6mKMH2jUHHRVKSL6ew/63wRSIVTMoFHgN3WB5ziTq4Da61VqRrBAokclk2H1ohNF1dSUdbq2ZaDHjomCitrc8wXkqyVfob60CqdyVdiONtBlbHgxCaFLhckTL6GYf2cHOapnPhkboPmghIrr3D4SoFNZWORremXJPL2sjXW5Jaw3McHONu6ciYDPQgS5QZcZYK9z9c29tbhT7U/Cn8TlWJQYP4s1PH59ClZOUHfMDxXG0bMDNAmqc9pLQax0CZSJtzxkvJ6kPje3hIEbDgbfqUHzjKot0+S6E/yjeKnVb6LrStIUePuFFV+P/m+Mc7LqUtCyPcVZLn7hmuwVZPwkpZyxPZr1JiL1mmFxqVSDEnxqAwtYA/E7R94autY5EYvddE/3fGEGhIQEED7XrcbooFxfpGoOMjg/nrn+iJojt7u5jXo8GqHNVHqHb7cxkZn/m3WaZUmAhr5OzsMhhv6rLN849ob9ALoozhN0kXAnq9yemUJBBGNEryvovgV9wJ6SSf/es28XnyY/Mp4OAwB8i9Uik6X8n3YRSsOYNsSskzfANbdwSnPP/GljCCGH5hpz3ba/WUfyk+yXa1XoMdlBU6f3TtRSogZe8UvL3q+bZ4E2aosWravZUz5yzRcKi/wKGfPOk47Pz8fHhzPUe1o1CQ6hEFCMIsG9L5JbfusLOjYRmGN7mptuvdJ1eS7Wj84tqE/+Tex9IPFj6c3HaDDpgDO4m/17Dee+RqKzWmaoL1pGyIFV4vgS/yeF4R9JmxRHSoWWb3NkNI2nNblcO7HkcQ5/KQpeu2tAPat6gRMkqGRMC2XhCjKZzjlU1j+TN/+g6CPonhSpoy9+NqwXl8ZzP8gckpdsbM++3oXPFcKclp8hW1QGL8OkxWkrgs4g+Al57mdLaOb49DpdAPLO1pOfurjE1bl7cIKnS3RWDkw3erXncNkV3Bbv7oyFAfjo5liPEBvMQVfDC3WjSTgH1xEfo4eFaqprWPUG1IlighrklqZL9lmM9FbMHXq9n7RcPjejvJgBoibeqt4pzAqZ4fBfxFTVoEp55PvYhS/i2jMJcOVM7XRaN/nGNfozlpcVaxbcR4iJfbJBXgEFmEAz/4TPkMwmLvlNORX4T20eADwooxpCMqg9vgEcUn1cN+PzX3f9YEib/Oq1gdheJQm1nT3oJf6V7MepdCWTS5nbmsC7IlHV0b9BzGlNgNLXzEzTxEc6M7i1nOjPXOVK8ne0YphjH//GcvlTV3Ac9HjpAcLfUSTsA1yKb3G3fCde0qpK8N7mx35olngtGWi2shjLn/rX7zMVEa/5+EgBgMm45+Us9URPhUZKJ7RcxUKf6ipIp4zuc0lYGJLDJ3FmKqCjuszIBJbcPj8nR0Q34kZ/BVyorKMitpjCJUyOYrZyj93zK8GgGH73EoN6qRz9BDSaMjSywxNbwoK7FnvUstogfmUKWdl3AfKyyIR5FNnutvdXDX+2zi1V4YbeUs6k+abwP2/lZ0LcndxoBwn5SIST3ZY0lATkKM/vISNhtIc+winGoMQarFj50PdrtAgiHA6I4X0klbzfDoVfQ8zpFSLfHw4v0REMUzIz2UKq+lNj5HvF+C1knGD+WfuUcBChkVlDjmz3NHUlXEgBWOj7zRtzCjgVw3GNH00hdDARn7/vYfS6DzCSPLYLL82ZQ1jOONNf1Gc8BielUpzX5RE6DgS3zvMuiLOfKZPHO6ByeYJ4dupRd/l3B748rtj/vZaSIzjiExTHymGIuoxcDHZrQTnxKp7GIpaXFi8Qg7n33ROEq68L09yuXRVUyyuCKMZimzATZ5nppk/e96s/aUoC4e5uNflznJIJKYDT61ftq7F8P7Q4ylL8Bhs0Yc4/cLW2IzxyJRz3WH+8GY9buJpQ0lLTDlZE7MmS0pUJZmqFAkT3FhtyML8zQ6E+U/EiKbYc0iVLo0RaXS3u2Hmt/joLv4ApDDTaw3vWoBm/4f5Wkaf94PbYJSP4p/Wg53mBuyl1YTXPMtALB24SssPZWhMSmrfpy33DrlBK4AP6cgyDS9Zt+4pUwFrvviMQ0fpXmWX4R43bk1SBarZhArvyU8unx2jKmyE+2uxcHUCKZg9eJJ8PZ1O1hZxsyp27FTD7qsfLjWL0g8HAmKiiVcsnXymAXI+8K4dFI4gSNYQuZCU/fq4suQnEAlKFY0VE79/ng5S6bTc9qkbTn3yKbHgkIlMjngHjXZU/i7QK322DTENboYuW+sHUhIMvbs2PZOzKAfEJDNvG+8LZ2ZtShr/VTKeX+iGAX4lGKvdI0ACtFlJWBkMtDM7kB99stX8ytB4PItMRfSq5qIW4ich8Xv+esz99PlzJvaBWLuhx7AsstQt/eYo2YytpSVu8YORZGPVccTy75DVUGcsbfZ1mSGBxC1ZIu4Y/zjCCIK4TMS0fpShHTLpr+1nIfiTXGSfYmeOw5i4+iYzKl09AzMlpPB+F/zEazxcLPYtwBCBgSxyftxJDBlc/OKzzHc57zHilCUJmvvwZJAF9meIAB40HwdJ0aN0a0249E4WGx5B6NXeztli3JZd77GG6sYsaCp1rpSZjuawm22I86UmQB1HxSp0V/Dtwl0/C7tPSMxcTpWOMTgq76Wfot73BuRHatL61DxXbhGZa3u1HUhOnU9riPgZgx+5JJiNt4dyWl15XOf6sVUfKNWQ5p03LQ/1R2DNctZI5sVtXZWX7RpnCzNhhXekfxGOEL4ptbG3DP1arwUyOZ8j+pDjQKDRPcHIObYRKw9KFUrvz1l6Wh4lgVcG1j87/WJmemet7+yiRxUYohFkG29w9StiSMr3zsUxhQOddzMwlzOw6shq0CJEnffPOSnPbJWjkNZVPCmUx+4+yFceHfdEOqLSayr4J0HskkjZDSsikTZZOw1vR9zeCM2fVvc4A+esiFRg2nbYB1Fb4guFlUEhpOmv921ajBkRCpT24AurBkhnWqmdgqWhfK8+B1l1D1Q4DNH7WZLk/L505xbc+iOoh7EwOSXlrSngxvWqzF0toyFzY0dvdQL0i0ofHYRCDl/X+a/x/pSd0fTyrgHdf21QXZMNEULOBmFZVOzEQpWrng48Q4XG8HEJ9fMkAw6x+dmv00b2g+zGGbsNeXskzdyvhnu/qSMMFm2R0deuJYtgSRi0epkTYDRpXXqfgnRecuogMdocAXF8qGWXboN+fONJJVxcGHOI+UKKuRVcFMAE2V1PXIsMjgAeqcCSvd7bqmBEDEdIFoYnm5mV6XJ2O5h37FTgUFXYDD/yOMC+xh5cH47Gf0KZ/gc9qfRzRequQdkanF+u+2ZAIUY8aSDGDRtq+f+phYVl4LbQxS4DcQikEGRPgwZ9MMdmHViqJFm8odR5e/VE/x4IaBwDa+bk+xRt3mUdtmWMGi691FPVvPbqkiNDjCG99nY50jjgxG5PPmRayFpIZAZ4m1ycpBZC0YplBBY9wCgpwWr1K1hI0CsbtJo0iKTe9z6GIHlJB8vHPU9YLxM1p+QLPbrmKk1JRxAnW62q+9Wr3VToG5muRSMIhqR/A0rsp0u9NXauD0rp5Ky+KmYA7qzDiOcbp5ASWH+tAmPGu0aTZ53pSRIE24E0hEyWBODObreDasVfiE2kORkuk5P27VqclP9/NrmlHInMnNliiJ0qmcu6gRzXhL0erThYMuyGuVoc+4iEDiMTUuUmc/uq+m4kVydxzr5zsQR9h8b3Mfr1lEvcg/olWeaUiglmREVDARjBRPPn0MOiw5qFGNLd92QvFgiqq9ItXfe6vS2BabgaF9apRgvi295M7c5FM2/X3Yqf1xoSAbvU9j2wxpCt4NVHWmcsydPfeoEMBqFBN32qmbeIx/Fn82rGEapZX/YFFz58AJNeov8vrU36ZpVP/mb+ZaJ0oOMprXnbCZlM+QbnunjkkIYTslKT4MWe0PBIfv4m7y9pxlOQLKMCvacOFdeRhmxh9ae/XRKpGuY/epbQSQ1XbBkTl3cI6G3UKoWy/mxI8gL1U9zCg+3EF7L8tKZXp0Mqu6NxtIu0Uy3gGNJ8BFFNP0UiGRA+WOzWZv3Pz8C9T5q759HHlP5/+9gU9bRyGCUhZn5CTUI9zHVFq0dB5hreEmJrphEQaCUF0wmiTAxcQTlDi4C+LZxqdk+y/nAhun410r3aYHH7R9Us4tJi12r1rxI38o8NRjbQRbbeQb1F+VgBCTPsJ8+KFHfgRGRbqAPK4uQ5eA/pJ9bfu5ujl4faV9VPYSoDi5MveGPQz+6r8f2Ln5q+/JHixsjbcoBFUa8X/HhR6mq7WNLP07f6EEhJSnMTloChZElyNAbE6LOypyp8194ocLSmJn2G9wUWfjRJOls0rLVT/yaibKtWUNXYha1v/it/tdJmFTYN0RXHG4N8nky7ZkDDd2xer/g2ESZO/5b9cXMmHKuFl4Pl4FwWafR/+PJRpP79d//uWlB7dbsJHr2DXXVetCMzwEgZighar665UvUVZ8k8vY+YNEUdyeyOskwA+Y+m5+uRCq4iudIiAQ8JgoDyq8jdsl34cMJsY2iEKrx7zI/Q2LAzsTuUDgkvqt6j3Rfn9dhhNhsV9II8YnSBwEVuyWTA2KrO8PzkgGMNfHb5r3sCxA0/stuv8EDeDTDDd0yPrg95DEl64H0UGxp5KIYj1MZ/Y46A+6NHKRkbS14wzXTTdBCHT7GrB6eB8mL4VJI8OFfHJf9w3AZc2h0Ssj1nYwDqU8Hl/PN7lQT8nH0tyyt+Fo22YctJhOdmQ72dIjDWuFJDXz5UkB7OE9+ob5ugmbWlvh+zwq25oMCA9yakWV7UHHlcmpra5PHYyZ24sjen+uGrq3Y0BDWvd50lvBvrmYJxvPVilRAK3uata2+v+dhO8I7EQafw9YN1maMNZAVGF6eG8CdqYvhEp7qyviPMU13/VnnTn7GqGYhXR3IIukVjn/gC0ZuEJSu7niaJAitFzplOmGaqgJHlD8NE5PragYZwBtMr9RouXljwKrXN3WmTpgA4/9iyn/3/PAyIZPJ7FW5h+Yhlss7rgnf7ySBghHb+peCZYF0kI/ynMa1YZcZnZ0/IImVsVXbuYOM3om+qKA29PJ9nLKhTgJQH+LgALRFyBNrLEjZ/629z/P/MMH823tOQG+cziYREVCbmRdlD19Mk6ucsgvZrbMBZoTqCADo/WclpW/aTaqgcGE8mUjk4ecOnFUZzumwBIsiFXrJMWoUkjirQfn6pROihFLYTe1gE4XLPGKDUtpdgan4m2YYNJNYNgE/JW9nN4sis31eZHyb9KYtanBYQGtIJ3bR50gusaZwf46SYDd9Lo5JyWQeU+f9KrC/fVl4oFa6QriWSbSVAmbXsd2yzZb9WWFRnKohBq+lIY/OEyG2JhhQHn7Hbgku2WhQrJ9g+DeiZ4EXhn+THjJk3HWMtZOcn7wsmWB1PhCvozDoyiWO6bIWzCEnn8nIiU3EIsP0LZxjdMgG94fHN3SYCmh3kA7M9xxTE6yuINgZ1q8NkTd3AmGJYPFYzJnSmOIRWtuAse496c6jo6qNU3eHZ0YFJuNIlR+Kzs0UkHEayt+Pc76IutzEh7hAcBe0+a17nd4e4+VH5NnTIX5BLkjv5l1g458LO5DYkFfHT8bbdMjVR/X2xoJtSpWEoIP5DVFvONN5YJykES+C6QR8JrNicVY3ShfTidx4LWfOXa6FUBtGypnIqV/j/xzLv9nqY87fmMuF364jSudUmIgSX/97RuKIQkXrd6nBCIYZgxZcm+H5DedWawqTLKdXl977Px3uugobou1TvE0SzauTuu1+ZWcw6Z8LSX6G1lGnHckF7N0mGnrLKkMUuPEuvqaHN58/t/Qi1gFY1jmyrZLa2WtEAFCtSZ+UGDsmJUKiAue4TMoaWNX0Beo75TS2j3VTIrv3tHbnEF7+FOTuyss4ccrOElPUnIZe491ASoJ/CZIxUczRREZiDwoQuyGOtkjgvJHzbym8iwN9zH/oVIWP8v+0qkcAJqziUq/W+e56zZMqRuf0qGdeG1rZFB9w5Ljg2q+MYes9NMn9dAOCzM+p3G5Pw/mAqKLvMotzJX9vMn8IlG8ShOGZ076ohH4Ok25wB5m78//CSqbg/SeEG831FUA2MNqx/e6z2xAviKgX1HHqGMdZzNlnWKRom28MkGk5j+7rJDJoW6V89yGy+8NzuW0jOb1IRg5sFZ8lahe2/VE0fmo+0eOpwFbNWfY2YT9NaUcYccrvDEt3EaNsg952eNLDtYU8kuY/AV8P8TF3+BDGgijW1NEM6SMhGp63jftRhRELUy6ilvh0u21SvSOIzZM5VkFxtp+vWyqShVjJpekhhBH0H99wo09PhJgxinfHzGdCn7TsTXU32QglsGrWDo42GRsbJbsmZUeDoaOjBTSwsygZldfEgOl1C74GfSmZ4hlBVsBOKmqLmOhLOPMMX45R+NIjTKCxKilCHmyhJAUECaidSXT3ejSp1Os4imp5kSA+iYTCjRwGGFx3b6kJYHBvFrKNanTiqmz6i2sdLlD35ra7XRXI1q8cQSieyx1n1le42iNCbYj+StFb55FZv2g0xuLlVH322UcXux+0NA/WypOxc5YSI4QPBS3w7y71hfXfeY+kTh1RXCASUD18ZCxUwV4yWhoViE1gd2nzicxd0vrmgXIHFwwHZIcIMiqsjzNd/B1e6Dvz0KQGIRxyfMsEbq6pc0wb1MzvD+L54Y0HxcFIk4cBxdsoVtt58wlEpJFIQI2HGg9WLeZN7J7zwvLcWh//d7MRN9ukHodyGGC1he4QyVz2sTHZNEVY1iXgbF5CzYjdI1WMOgrfSZU/YJ0OoYEyYvyThIYzD8bPZLOj4oAQ7yHFeXTl46uygUORjmkLaXgriyDUivbMPPZLG1DrL93skgFqU8g0nrzpHdcDIWPvMZDFV/zsX8w+kNE9/ctNcTkH5fE+fbIsxL38PvU/q/plY0BKrrmd46hWKMFsuoaOy/u4zL9HwaX38v9uJ8LIyfkFo2OYZ/aAUCVLQU5IoeBPdK4zjexpNhf6i4CsPtOVt3GcBtC7/26pYk6Fur1YzuoME/0wA3Gl3gyEfp64ZPoYMmMLRrzkkdRbS4qS0q4CLgDiaBRk7AgJ2aVrMqt3zrTtUm5LxezKWzaHNrhHbQU/Vr9UpdnOQ+HOd0AD3No+JuGv3H9Hzv3ImBWIjpye7J5Rwg+hMWwoP8vCOx57uYAVVljCDGUufwBhuqlpyVIzKzcicCjGFM6euI74eJiVjQqQJVR7CLd9GwZ4aPFjOxA9F/o0XMIlQ6CZ+wv+WCnsLVFgs4EM5Yl6mc8tfmsCgCGUVlfkXpEwlUQQIvosbYKSfIpZ2NiJJXNTcGrboNZL5qrBfqffCJs21HpYnAiyH7ts9JhWKYyHoDw0AE0l7X34ZhYKQwv0oagpoNhawWE2lTDe7hYTu8UoUWxaJjuPMSuPP5yS30H9g1MKDAu6fzr3Kot4vAuX9tO522/SPXNG+K5rSvm2k6v0wnlz1rDrCCcTzlev/BqqxTbJAz+Ng+yspW+5OlMx4ymXIhm3F4Bg4sWwIKyzQ7CyJ3lQa6VfA8Ae8F21F3E6V7czcbJShIMweKaIYO1ictWMxDpz3BJvbmKfUXM0PJZiNnsPJMmtggF7JxgHMQnsTnROpp6ysu3SuNXc2m5NhI1z7mzqaajJGyWsvpJRpxtOAVT4Eti0Zje8dtNi/wowquS1qioQX/YNzyywUO29AfPcftpyUyX8F56tCw8OOaOb6xzBTobgcLi7TWQMSHqIGzqgdY3fqo1VpiQYDlqbd8HFC6wiOY/CDxDLmh3399/dFpxl9daSQq9n2gOcclHnHMO9lgfqumAS/2mK3zc8gpWUBtVJ5ck+xDbNwMxsMv1GXVtOP918nmR16ULe7XRoVL401JrQHIM3OomPzdRVjCKFgBskHX8X9XRO3s5I7FngnnCmngEeGpFrljp7B/r2UP24LFxtnmkMLIuTHMR9cCtYM/boSYoPilHNGHsIKVOO9h73GzWkYx2ax9Oh0az5wfUM1y5r+K7dZ6tWxh0/k6Ouhj0uemJRrJa8LtaNykVmw6mWtEKO4uVVtxgoAkGtiA2Gws3kuO2QtuW2X5IPWQNVYBtOSVmuN81V4pDotPoL6g6DI013JFT3rqxgfOf09aXXcoXQ1Fuwm2SqoIkXY/aJl56ar1RchNU0JErh59CclwZ64if7eLIT80RUCzFdXIlToXcc37ao4RxkQfJvZdHXUpw+NyQgTGv36SDJ0GJD2ngSTlnYFmbQq7bkB3r3vb1/CsyUHk4dOMc7F5P8EOcca9beo70fzQFbR8JMbYm8h7AqSIWZG9RuIt4UQ1Qlky/zg06XOvB8mo3PsguU7C9s1nDyAQerY9iSZkVuEJNM5cvcvq54+cwGaEQBieNOup9pOnk809kJkDPSNPW30xwzt95jbpVDlpBVDFfuOmx5bO43plsUpoU0I5ipMc40+j8fDHvZT7TCky1pKpZD/v0KA9B9w2fhyxsRmilrhP5cLWAPGf0/lCJX/qKczeyWc7tNdCRsnE4rnZ1Tv53WTqjMhd1Wz4i+cwCgCoZXbhTwRgbuRiKvh40T8wKWnkyepFpC6cIJJGuhh4///H5YvrCQm45iSB/Mnr8D73grT8B+o3XC+AztAqJnIKKLDox/R7ZlZZjms94WEAZ9uTfIhbpk6oRT/KKZgY5lMk9fN70UaG130qsxOs9SrjmQAuyf/Z1TSFe+HzKAnsSXyBJGtqsjO9AjQ2IccKJMaS+hK4Nd+I5kea1tnuv0N+qOFmOIbrnBd7dmrZkFM1v0PAOKYCKr7i3teigqtqDPgPA40ZOnf/alCbmHfHY915oRE/xYjU73VhNWv5qG3GigfoU/0Ramd8OGbBVRNPVQZE3f2sLHtBou1SOXwPSVKhM8pzR6tVNR7N8BWqaVKobPfgm23AIdGeAwhMyWMCxsWekplhgkIrayTual6bEo/eWgUx5vFlMXTZ3y881beejZARkolFllahOELAKFDP8J75sRspTdEmfHyWeM+zweDqA+k1XJZFiyZfu7Sr9HOdiiPvBSkNdgXHSyv++PkqHlH4lKVMPrFQ7Cbd2/ZTW+snV8/iClrt5IMrY/hlfPbuRA3DyLoRP3qtGSdI34t1R+84/louG8+oAHeFyMClqlP4FGtShEChCICeZJTr/BBIdpz9/27DEM30DMJygTY7KcC2UDggAp1o9kqEKgGWTqCZAVAPCY1nd7h7WtE1Vxafmk+fIjFC5jfeuUljDLgqf/m2IYYmbED9MtrNaHpcfkd7Qp7j8BMvjxMTbu2NbxC1DaeCo56Fc/2aEfA7TRARSCPYbYHzp/TynQntnpAmdNHBipwqY/czEd3YYt9d0c9YCpf/N4R2JS2ynoNfMImqCJkrmknTnq+jB3My0wW7NVEKT5Jr8Bc999DpmrZfMGDBsr1O+AINdcgat+tCYlJ9ANR1/OZD4Jxb+awgMV1kPx5kKrASmhRlSwzJMnL+5piwRuGvK8Mw9X94wePZZdO3f42Fk23h4vWqT+C8n1olz3T6MjqI20UPH0R7BGqNsaLunp3EW9Tsml1Cukyqq7iML4ageioQ+QoEJ5JpFaorVQ03NK2KZceYPgrGwSKuNvp54A91nfPpsTmw3B2T8D9PaiilQK3aQhE6EIDY3HKzWw3IguE1NR6RdQX297LFoae+FNvUGkM6ubECPmgSfD9zoCRBc/OXbMpIQFHAkOsiP1MU7JdiqPAH1qSMVtjiMXn384ylPYlfdjvsGvMD73p7e04yA46U+vvEJJEo65k4VBHqfcrGjkLGqfLJMMy6ZHiTFAD3/xwJbTvBmLE5xOAMg1Nm30jHejN/+l1bpA4ri59qKXupCR0X/TppHcWyBqEYToDc4t6MqDHyey9aWfb6qRV96wMYnZDm39y2vX2FijEvHJWM/59Q59K8rQFsLnUbIOeG5f8OPzbvTV1AILyYcns4kMT6wnsYg4ZFTL+RDOTd8SKMXly2CifT4gCgJ/m9HTXqUj0YMYiK1NRK/QTliGjZxq6L76/Ix38XFRKSBWjNIPOunrEveMwWYrdPRsXqMWN2H/iDin5XOVglwadb25kInxPb1qzd4a2LuectJUz+Zuo37zeoxgmnW0mhfZtu4iXOZdeTIpEndOTT0982+9IrTOROoAH93oEbGonhbIL2xHyvNSvby1L/Q96xhz1ttU71FYjoAm3K5ktLzJLuQPaLPpchvt6Yr3Hgk3nGikSez7pt7oq07x03ex37hubLjatV5laDVMpQo4+oePn5bufcyqvoE7aV3s1OiwbLxLBz8K1RUw65k4zuP1FmgkUhKRZQfU6GO6Rt9I+0F/gYN5n6P7mFp24rVAPqDQGugVZPcu5j1pHkIRXod9cY5gZi3U3pxWUInSyaeoPNPkQM46myYWLVcK5S/UEqGQ5+VyiLwKia9SE4fLPQFNEU0o/S9FymfOyBCxIheXnRA1soVCc4T5lNiMixNYEwIpGoeSjvvl4bEEL94uU7L6mN5llygSsND+GtpFVgD1NicJQmrtDPFMu3cGMSN8eifQa7N9mlLy0BKBUyYm1W7bzDajY5AoHcYoHYj+ylOFiEgxaG7fGXNWMXxVZxO8cAsfqyiWvqcnlNwt1ytoh/XsnbZS3VSp0NEwm4nAevi7LVNG1VhT/cCnrqwPnORKRqht6XeAe6O86KhlieIC4Ld2RK4R4mosDMhRW4qPFXHqeVApm/fQ/cOIIUqXFVB2f2m7ZjvBLynn4NBhxFt015EkYN5g4mv2FyuLiJbSPjZLyZwEPdUCnuWS9jZIwbRWkaWXgpvh0qU7aClQ/TAtG+dBo4DKIsoWcoCgA9jccJJS+bcSx5W2d4P+ZLp4iAYbVItyJz8ChsQMQ8OX19F6gTCHHHPQ39V4FhFzuak4AWAuipFMo4MxRmq4UIzV/dLQXD/3TVk9asacfInV3D9Q38rAgdkixeuDZZnMPv3EOhkzbKNRth4n4ZoeDTi2f3gn6rpPkwctfHOQtqq/0v57drSSzr6PPfAwvjC3HLp6PsLvL3I/xDZOPRieXPy5PpIfz+ufzjtN/tqWFojDN7uCwyPWxY10IkX4yAnoOdjYmSayV/ATMhPMJ/IMDQ77fbEhG9tW5QW8iIkMUA9CxjwGyGKlW/NKA1nnLETazFQCMU/RntZHrEyplygb8rrvLdOx4DGo5XMKVbAKeJ9+VtEwHVHgcWNTlhObkVET+lQy7bBBFhU53/nmCNVDMbaJQ0UuW11xOVP7s5V1dgiJJw1US82xhCzzIfhri0ImUsLAVj+qLT6Pat94ZLHf/mtiRghKZiHramASw2ZgV4iqrR1l/LDtE5pgb0eXzEkAyfyIiQBgbAyYj3IcPh+1S4KCrboY5xTY0mP0j76HLQM4qWrrpXozosUC/2DArWfLE/xImDyWJG8bygkfWSYa4ERZil70DvEyz8lBlJtrOMeE63vmFcsokZg8UJ+XXww/6ODKTi+llWHqgwqmYuq9jMwpKkm/G2nd/qOsDkwitMyoTcOW+zm02v26l8XVDidRoIM2xA4ht+2c/Oy3UhZgd7H5zqAy4NKPkZmWCSB+p1E9DcEvOEzGOUg/XKbBxbQ/V7qozhSw/yJ6yu/SNhlcFcP8u0FkW11Pjb5I8ij3kRxt2sJPDn9bw5Zse/wYUOiuzP5HACs0XOMFxQvaIcuEuq6HhVAF08uZJYbZNdIZ3Fd7nxZD/STghABTlzWpXiMAS8/aBP7VephEJYBywAAKOT1xmeK4bezQtbgEOCXdmBlCBvRGxsje22sIj8A5JI9/1BO34CdEnQawxpDHbL+zmei4FaW/8byovkpsUv24V79SaaILTxU1crD2Ux/Fl54Y9IE6oeSVGtiAdGk5rBVRYE9eUstMqJ62Rs9kLYZ7epm4mMpXul11b8FJI8v6qD7xdE1ZFkp6Yoz3hdLBBN3oxdR92l6snzNfwdd1NlD0lyEbOAE8UyClQq9AVWR382skhNlrAmx+m5djGQyANYwsJRRyqGg7yv1GKV+UB/Mt41LAXLDoIsUf/RpCIdm0kobi3g70tH/P4VuFwhMtRN+8MITbzswhI2nCS56utL4cTSwFEMD14qgU11j9zlMyk5g4aEEPpJstQBtbcFDZQyA1pfQqry/wsbGr61o63ZEzmnd072f0u4BcB21t35FlDXhLJ4BTDbaK+BTjTSnMvAxrzW7kuzf4Ud1RqLS5nEl0n/PJLb2nciOJuTIqBoTd4galKLDVVPTrtDK7W4BhJ8ETlizvpu5jxUcQ4HlXnGykcfgbCzpSOQFFujG9Gq19L3B4O3mpoAxaJ4C1usWIdFpQ6k91W6IXTsu9QasX5Syr/P6XM9I2TV5fS5T0/UzPkwp8eR7987lUWwOMlMi4mdfS+MXtaondxtTlp9DFdoJhrFmSriy1hymqyVbHR0IV+Jc4i+YZjsR3x2fse8y2qvFb4f5tBSOeecuPFR6N0UXA6TEOcFdHXWotni/kFQn7jOjGlR5aE5wDBx5+JruqzAKH0SAvrE3MpDg06vKJIHGSW073AI941ei1Yml+zZYXM1y6++w+HdAv0m5/aW37R8/yGyjcG/0/zChvUagcA3qhjLd8oyeazP5VMvw36Ri+DNW6aXyNJLlISqo8caKs6gULN1hsn0HrkJ6SotanQbz/v1BM0eW7W1+ZEEN/idwpEnxuHtY2K3c1xEL1Zy5h+JAAQDJRHxFoa8zSKnuiQfnzK7cRu8FSsx3lGFvwNhwvASHeSVhKPT2ph+Yi1hYWo48E4Y+pg/4jfFK1fvTSJAHsqL/gQIUsM9vMr24cOh5fVWMDf5EyC8lkWHQqQ4fSP7gBiExKmtlrumHt+r6FPxkyOlAFdIIBidBBLywztFXl0IJ6ongiv5I9bkn3oVxvmo/i9xpQ0mxtlRCMezaO9y7hoRt+e9vNHbl5rGssOVF99X7R2TAC4DondD5AD7PFodwe2SEqwPBblHC3x8B8AwK3UYn3jbAyiW5+SCscpwI6MN9Z4sNbHrWPNHI1705a12PvHKrSNpNBQ1FHJnWtANkCHm2mh1l2SBI9UEMa56Y/JPKVJeBhQAkHwUy2dv2V+JuW3H8KMxb5MmqtoCrxIsJpJdhBJEPOPM4+gfzn9E7rSVaTbUa6MDL1b1Lq0zopvxYETXQKgTDC9WcQd32OP0yCtup3247NEBEgQs868CSedl32mr+BcFQAkuIcQQjRa1u371gxO3YCdCtvCJvzDS7VuHJFa+0rLXK951ZVyrBiJ44p2JZNCLIZiUMpY36E4nX+ndpXB05nvHNahO3LgFiJWhsk9oSccYc2t/XJChcTnKbfUm7CStY6ibeYpTep8PvRRn/jikUzO+yJjj7yPf8Y6wKWMsFKlakJcjjR6cjATd8ava8GjI1Qpl+O4wyBeOMeGHbmsDuMRnhDoeEe65OHfHZ6gQRTnDI3hr+lOQXsCyvWW0UbAs2OYb3vIYp7C8pXPt1YwMYc5InHto6RxTFi3yzpJZV1+RQ61R42dWOZ/7X8eOjFGLhsP9K+kUnEGR0F6+8pnUb7L6R7J4V8gt0a8QbagTSfHBdeg9ROs/ECjJQa5r5SaueQ6j4+N5UH1gVoQpodrv5KUGAMnwE1mDP9nO6N8WXVONXbj4GjNjbnF6myaYOwMPwwHiXQKzX0KH7hIBsnFjcBgNG/nPUoSDsYR/IUCYZXAxCZ3IYkuucei+Ju4iEv3G5aBi18Bgcd+WJ7/+rKKV3p0F2v7xB0ArSnkoCick255ma9twmnvaQ/wltq1OK6q0W4AYANr8Z0bYQziA3ZQs09pqVwK7xsP8jlB9Xy4HsDEU7xUMrf+oZ89SNzkfSWgbOA7goQJW5fw9NNjPYBHi/k3FamSDj9r7hHHbEIBqp7EZOibFY4p9IqAm61mnSZfZPoHB3Wy5twU042KpcGg83ohDeupje1zf8jd+kHcUXcfHEDdvZlAbZzd8D88CV0w6/BAeHtHJoso/WAqoFcKyLM2rR8H7DsSmCkL3Wnp7gYEdawq5nj1zUHo9U9BoWIc0lR+MG/CMbqVSAsjZhAmVfLx4KcF3TxjrzSVuPvQ3y1R3AMQ6L0pPMFF7r9TbYRgaM58p3wY1RR/mQyQm2E7vPo+jIVWDgC79NexmkI/GU3vk+nm+7RlB1RsU7HnaWtLpmFGjXJuJtRR5bSPlbtWUK+JWqBZlP5RZPg28VAhq52gqB5tmgB2UacI01GTn/TihkPFwHEwDTFrRhoYHUu7b005s51b57ccoe4T4OOqLx/3Y6RWYEhjJcZ3X9MDWqiEOIbhIfBfgNjZ/+Zx5qsg2UwbaMlQO5YIB/3cNWVNSb4aFLfiuTg3iOfE8p6cL5PdNeROMds3MFPwFpcMHEaNCqv2kD5ej7T/blotn2jS3+Vh83P8Cx7fMkQ0QrmojCpLY6PywHirolYjr30BFVg2+pXww/NuMVmEAbjlxSiC+96eyFFCJKFG9m7fcg+oJio0F+TIkc5sbcMAVYrqaA5kH931Zzbn11DbWfjxFNbvLNitKtZpb2x/WcyzhRdTFWs/rDXUrc5iQrrr9CVGglg3eU7DkkHMYGoKRVfYmlwow1Mj85v2UAfhqFz3MAamePP0gX5vLaULolu7GXleJSgVyO2+Ztz7IC9cj9dvm0RWjgieB08gF+i8W2Ljf4YZubThrwfmdfrUesA6Tcm+O+jT6W8dr1seEwYwWZ0fVzI0rgOqWqLvp9MPvK4zBsxakXXTNa+6crXRArd+eQ/DI8h1yX+b/qLIpjG7B0WJZdFAtmiJ92sUrm+L5btsfm8OZCNSGE5nyBTAaQJQEaawEOfeBzk61eCyAxa7uDqYQHhM4g6eX5NIJWRJ30ms2g6CgO0KtG9+On4KSh4cdt1TZhPI/GLUJ0ezUlqW2wrNZo+aCLT/P0sOGJKT5VbvXjKZvQJQOAcqCGLzzcd3RC/ikhv52zCcmIdbYx6jpH592HqtSnaMgOlpr0POYRoSyygXIyhzMJaOvgTw6ibdjNL+EYVga2V+dAIQIoTXhC16seVo2RfSoT87mTuk4sGsgoH19RlTUZl9NCc+5iQNEolmQEKAJWwXyxHX8qdoiGB0oDYwUjOHrb0bawlg91geN6jCwwXpWIpIX0xJ0nWx5falxtQJ4Iq/AcB+JF/vxFO+QTWHfdmWFeemIIGeqThgyYQgO/Q3aOxK5q3qxifaRV+eVn54vmlFgh7eENn5h+Ca021aiyIsCUTYyUXCcyZPzLQBUOYr3kx3x4t5ZaE1gLVVvXHd5CNpB4mu+IL6Esllat7QKGtLY1OXAE3R8OAnYaOT+bgG0Nr5t2VElFKwUUaSUBrBg73Rt3Vmg8KOprdrWkFpqVEONk1qZgP90wlZhxApYiM8gBshpeFKfnFYQ+pjTvbewfk5D+oasY30Qd/vWs1sTNPlk6PJX+JSpQLIx0cUBJCP/4Py5nI0Rx2J2aHtTiTfbXHkbo3Jlx6JWnOo3AKo7oaq4IvVUR+dWwAE6g3XJOvs4iWXrjh8UbJvAQ+gH1vH7L7dS1x8PNqyXgb6GqpzDnWwtGOEmKsNnbZ3EB2jemuaiQUOWZBTR8HLMWRd5gInS9+LQxSiE5zp0tRgYrvCpapv8pYO1OprwxzV86HU8lv8SJcWnHaXKUVckVYTBu+LlRDedtunGTleZnW8YhG2jigTsf2z6sH4zVYCgyHsYCFuVwCzM2d9gC7XhNMcdqp7VPX5LoVgCujqVLxkkrWmbcFjdb7BJskkVHad40wtNnTYlT9/uYbYRK+SgPUHNWfIVzo61SsjhPa8nVMIDxMAwP9BTAMhoQX1Lq3uxHhc+SEvSnKllHG5c0MhhmL8Jl414cLHusYczEA26qCMQDIwCo7QfN8uI6xVnjCEreT5QNRqOTD5n+q+Vwj6MUiFUlVpgBy4sxeRJ/UdMqcl6KAYcQyraT+yYh20aCwZeqQWyVdeump4sZPGNxxzeTsA2hHbZ4yiTa15EWhVKj/4XUD4zaGK44t3gLLakgXqOPWDV4Ap7rinLPpJ0Mu1DN4z4LvQvSPmnrIsqARxVE0C9PHWuUCtl7YtaBcKWTcOJusFdD+YywRm8i+5SRrOgKo/QSPdTHC1VA0zgA3Ehxu/4dVYwCSW9+k1FVFUMtQgGtksO3yYwpPyl3F775wjfTsuawqYwjr1TJHu8bQDGkskxny6KLLUAgCdocP+C3tyDr+JmsFCGaMmsfc1s/ZbVapiD2ZXBwkFS2XHhu5s80/GA1sLcs0KQX4cAYREWwyzkeihSwrUR4XRppp2w9cO3/4Bw6scUPGLCPYEa20tr34YiW92cenBBa9Y/GCqED1zDuCB1V10k/2vF0IoWcTz1gPlElHMqm/XbaMeDTpFMishAR7+MZWNGkfl89yLqB+ZmqPdbA+m/wGX/ThUEaZPLLNHuqrIiXyasUTeBSf9o1gpbcMyTiXApK5vwB2fkNg6XomfsRrEgCiDA+eM5KJPk8CbCWK1kr0OZrKeUReWnynRCqH4MgS1KBXITLqCYw8IzFBDGojPRr+uwBh2FXFjOBoPCSVM9f0jnLDWotkCa3yKPJqXN4w+93xfFd0UGJx+8F4Lb6ZJxRcFfwFnWkf2KOQzXGUozDzE2WeTeFDMzfvKqWYUvvxz9MruAXFGFgpBpy5VP2cMNb9byl+aez4IwFRQfFFZuxaDgyRhH/mjKsyJOebUDqPdF7sxiFwF3pGddzQhnvhS1BE+aa1Lh3SZBqass1j/2gGvAhFarM4Iqwrip61VC8XbjpCSbYxOr1Aww+OojB/TWiJ0w4a+mJYoR713DRq2ZMLEVxpmvDGiHQtX5hcdBX0wtw8vlrJYJzgDK5HhMrOsYJULZF6VjWau2zSAXYqqYhgtDgYg2DkTJ16cqnndSXZq6Qt3CvvzedTK4WBQkyiarHSJ8dKDiiSs8l/5X98jrl9azWAC0Fc4VwFqKKQiNAn51y/czTx/7HCQYE2+mjdCnD/qnE0w63bEbamArMgCTRbObb3wxRK2QWAIqMpO4M/C64IKQ9skFZJlU2jeADNOaUTC+OrHblGouxMnBmYQxWQfBCAiysjTHAes2SM6hKi8KhVQvzi2sZz+a5RFtZOTtqn4IcJJrD8AquqrvUkeetV9KukEAPCRzP+pLvONdVXbwz7nC+JUzCF+e6OH2fI/D7M7EeWBimedcGOP44VoQI4FIQAjQRwVe/mI8XhyQDrHaDd17rWHd1sqa9hX2+BOH6vM8WCVTpBjPrc7I5aArA7RzTegRSsi/b4/0BQOj9ksUPKGGI5uSeqFSzJtf3UPCpN73vERksToiX0xjls3Lne0XzN9dqdOSJ6gwla4uTqo0A4C4SLaUw+ZQf8hg14bMLskzpqQz0BxDAOQg4MSLEvkU0FEi3w3ItzJI3iuZYlrmHjnp0oUCOU4nvHTehjkb8Pkn3709nJwzVY43K2F4S4ijP/u88oag9KSHxkNl8yTBwvyeAMUuX8D8qMulHLewPDYgGWXZ05YBfjM2SWdmGCwxs6l29pnufyZTqS7zmDY073ryv1x/Mzs8rrAV0n2OGR9WmX616ZG89kwpI9a5cTi51vajjhSBJhx9qUAi4NrqEcQwQQLDpACS6+Ar9PerCboQ69U9pIPLBuk181EL1DHW8/0CelbPi04FzmkNpyd0TNQSHAMWcg4XSoGSvopgk5Sj92oG/fBMAuHnZcf+ZryThnjrqW4i1uviyIIlJNq/Vh+gK+XrApp775NS4jHiU+BJgmxoGlSgsAWhPiF+BYWoiij+nFRfBlHLl9RVZj5r6h24HDxpJK+umZQY9qRmGvXO3/PH2WW7/Xw3Hm5e85hVlSeDE0EyCTDI/lpeNjIwoqs2htL+cXQf2zRLuFyu1Pvzfo9Zh/ifHJ29veycTYs8hjw/Q1IS6PEczvN3t1jA5b5gvUH9sGztXNQlhCQIGQT/VIqwMvVg3ltuBZnYRvCKhOusZWfhFjYsSLOpbq3ynicdrmsy4sD/ROvhfKO+3p2bp2mQMhV5xbV8xpU/UDBXwuP9AnmCN1hFO6KXcmPVYXSTEk/TBCgaIkjUy0mvxuBGplakopLMrCBgJAQd9PqK0YKAlTpnu6Y02es6goNW9fg8Df/moYdBvi0p2dCqRSqfE7iDDlQxddmTHQ0mpMWdt4hP6QHjvJfl7xMTtMajfSRaJtUD+wSZatxnYHalTxmIqBsBWaVFOXvd1b1YtC8QjFU/vQxFCV4JOkn3qutsH4fAEiHrvJf6BnJxzkZt74nxYjwXrMJnNY6TfpL1+5k2pn8YVsSS4yAhCGp5lZKBuy899xtETJ5ygTKq8uouiAsdUNncbNNT8na58+cdg/FjrkSBNxo1Z5ES5KpnZCXQO1MQYEZv25iL2NUyTzpXsA2yfsRNlGAx85AphleWc0R7TYjwX7ILzRvGTk4wP8jtaKK7xBg/6VNNVDCuKwedKAXBLa6/pTZ+2cj898A3WYXzztEzThQujvoFSC7qMYFVo8NFNj4F7yHPi4f5wv97ZjoALihRpaM6tW6+RTUCpmhNOGk+hr9+jWKwlwdayqCiRNK9qc71OvPyc6QGkffwg+GqfN2LU1WVxBJtSsbafzJGdUCJ6RQBhiU8rdgt0NuZvn/wJb2IXY4BTEoBFolh2GjU7feQEjNXhS4r2wiv3/YUT0owzBbVPnJaHTSh+ARvtBRV+JGjbU4TbzxX0S9B+/6PCfeI2XCJCeTiDsf/mQs9KfW/K7gnX81lw4jxwOiozNvWY1XJCzZ8r238EO14YQqLItDgeh/0FqsZlvu/hQrvohIyHX/eYH08hrBGjWbuA7ttrEJXvl9EzMeQfVBnUln90wm9dLD8mGNpXWFSAZ24NUE7EIQwYuZSIqUE3i+T/uWa/ty4Xe0kv7Wh9Dft3yM2eknOo9F5vYwmnMyXhllR8IvXRxINcPr295BiuYIIIh3RIArtdbhJlYkaFdZ+tGgCNORWHK02aZbV3RYQnMfrPezspmPXrAnnXt5F/I2Yg24nxFXJJvqUFczgM12RxZY2g3++zNrB6HQE8CfWVZqZSBUdO2pROKfkgAI1cyThOQOVH2y5IqBupgESzyOVGdlrbHMPP4xCU70ZX2M6LUuqALoRUwQXsv5+9og0nh0xG2SZzuMzEiCbXjWLATSoRo39wCv1KGek4krQgE2V5NVEVBCyOf1HLD2wS3TMldcwPCdHHXb/DZZ1mZRjNynFYHhuMUgM7RU2k7GFG+f1cY4webp2efAvRGAVw9XZc6sM0PgdEUlYjyqoxunv0KDOe3IzyeKAuhT7unKM6plnXTb/5NiLIOqHdI8hJPW/X1N1oczuE3of4KnKGy3Wq9x5AaFNJVe1FWZa2UUjrQ9ibrK2HB948qnuzQJ+OooPRZ+zQhhkSo9Zi8AvTnUAMaJkyGaomoqwaqZxomaUp0i6pFYA4hv59I7XR6npzCYk5523MAsBAM0yCMy04DkkYKVr5Y5YrGMzuuPG2fog27DrqssVJ8axPb5Na6ERKb0x1UaKlqJG2JoBbuHaxvTjMHWGEiVgh61dxszD9fAr94vzbWjo1tnS3U0JNBDE0PpbGzJ/qSlYvUy+HMmUfX3/aJn4bZk254dzwZdgx/P3LFSgXSvmWum2Afy99W7eBaxYONfpmTFSiypEWDGIhONqNUfu49q6L9GTmzUGJjdofhzmPWe0Y1wjke0KlwokSLgA9GXjsJ1SPlApxBgJRpUCQgskKxHTffqhy62PeZMx3qn5sEmm3j9AO4vPXO4W6Llym5Y5428dA5EzYRCTwis6BN8dok1k/oFmLFmrX+eo4GvxZw69RWqXRRgDYfpw8mG0gf5oNa80NPWE4++mIYzk/FgURBoTpQT3zjXS+ism7AqIwJASlbeYBXUnfzIna+9+EAP5DBSglrQY/sds6tB3Sv15TIj+ThRJPY2h2/tjmreGu+f3XTE/ozOl1eFXc3yGiI7XdA8FC8sY/Gm5C6oGbLrbe6rTx4HkurX6FAA6JFI0k2ADODm8QBDEYvOh5Nilsx42xRpVD70o/hn2L8X8IhogsAqgEAA4+KZ3v1XcyAyj/wWoZ0xi7qJAAecWepKf1kIN74JXCh0haMtnZ4HKVuyjY0b8tACiXqnEIrZpD4Z3eeiao/BgCdRziNioGbJqEpswbI31rib0GUdwYbXkFDnG6GjHgKIskVTJ4YNibLAp/5X+uKI674A6Q+KVXe2tAAyE0uXuEdtC1ExxOS2tvQ8dJVlUVpUasZmRqOZQ4csOYTdeVUdK9ibBdFpTqOH6V3wGROq89b//SCdr2uEnndDLbmu+f6BWAYztBE601l7Q78PPAdr+0lmv57puGXEnLUpTOwkLp4ecPbm6RAZHSgyT4iowO2BpUASATkSgm0ACKOuYN8OpRSgzbf4UIt3TKNVTbV0WJtS+KyTrukalXuaSQNSEbxtILpAFmlZEcrgxdvJANvki42Q7Ebvn/bJDtd6oqf03q8OoV63wdKoiQoTfU1en8Cbbtr1yqb3Ihxg/N136Cbe5hs3Oy1XjLk0wwPgUbTS9qJnsMJL06Xm3uOxpfYPF6//DJ2eHWoYpxJNSB9bx1Gy/YYfXjbV4PvEmXOHP4mC+Vi5dhsvWWbcC0/PhYSA8jRiJz++IrpCNv5py98zgqWVQpuDpGWFh2JZ+t5PNfCSmm7bKJm63V8nNk9oDFZDOsE1AZgeen/WVgDuQEWL96kJSJ3Ww+wFGGwDl0Lm7xdspdYvgbX8+TIbiy+lgxAmGHfiQ/tLb5Epj4lIYpwL6cJIUBPgyW/yJf2ycAYUWR3dA3SbwR5xZ4Xx0XF/NrweVXc3WVI0Ppb00JgARBnDJs/6VUomIVX8Hee2vJj0wzqgP+AfH1fRzg7UzuADZZPnlcmYASoazDbh2DY4EfaFZWi8haK3wnatQjPBxxANDshLKJE+WkCZYay/yOgGP6vvgU8Dbcsmpg7A3w7ece8wyuhyscOWJ1Tw9tQWSUfDAEKOypLBkdfOQIzcexYvm7p+Y2syF2k/VJeCY+P798nddpBJSU7XOSU8eA9BCAqJyQScvSESCCy90ESAie/7QVmdWw2E6CK3ZQt/o0pWqhAztAvdZs61iNJEczqh1s1ZXlvjXGWjG2eYSSiFp37ILwe5nIt/alJsYTi3xQ35uXAgVUTe84vcd+wu73UcEdkPp5C3ptWMW/FS7ZxZhD4QFKOxY7m71WTNDo10NOL3iRDfou+hXNdU6XswzofRc/qPJ0Az/NzCDuLoLmVhvh8GMBHEPmMfPAajE3am9QsznqDkhhRgcZBNZqhDIQq53FDyUAEKbgwG1prcVN2RJsGROk8lJcBATyLOSgh2T5coOlzbCnQyENf/cQBXADWfNFvnqTSSEB5gF9fFuW3n7y9TeQZdiQPxOwkvmDuLm8yxJyI83esVKqrGTS0EPHoVfA4XZvQ1p3WpN3Reirt1rSsTNBgBOOpjZ6aRtUl9fXq86QJ3pxIn2j6ZObziKEPqv+0vcCQpQ2pAJ9zS9XAh6zh3cwFnXhiDaESlu5dsG5J7yO7GjIs0R/Lqim0sycwQbPyvA4f4THKLxQX1wvFMv95cm1m5V+3Simn7ldug3WQOzGp9D+cboMgXkZ6lgKZ5jmozWDnA4zKwT15SMyQEd10cpuXaC4ee9vsfhGXf1uX4AY/zOp7UvpUcjTWDlYJGa+F6PDzeH9gFsWehgPtdUuTygRVTJI4apFNVxTKODM5AnbCFQIG1ZQwrKC12KoitcSe2dX+epiHfXO+VUDI2+IO2XnMiShsN3NMggrgYUFSGPTNOJSOURehNMvxCE+I7xpMocj9C8g75GlL24Hs9ARk6NdhpgC2TM4bqhzB8UJlazno2sg1xobKw6m/i8lEu23hOH3+ZM6q6wzA4egmWcZj1fXBqzoUuFO3fzBlrwnN0I9VhxqjDkYfwdKvjd4sY35Yc5Xk32vki+dujEiydN94oS8SaJd+IAhmvYGSA/zyJMALz/MNFivooMl7TPFQNcwM4ZfHD/Yova7ivizzkSRT9DpNN7mXvjmwnuzI9AOR9rISgKU1TS+iF7Sf6thxlThgxUj79xSGr/3TtNUsbz7dV0WevZkhBDNSTFjIQsSBzZmuusdATXh8OqH9LT7WgRdQTnw9ECdmD/58lGirB0UI14dYLOCpZtTbnjNL39mZrljf0/VES+YeqKjNUIc+0x2fNVTRimA/expbljAOvT+RIkTf/kwj7IlUoJhb07ceMfLxqfHCgDS/CmhUeoblVme/ymGqGsuHeX9UdTAQLQtE/gk46cPCmvz93s0/QPZ9sg4o7JY1UvUO6ccwQCumDDem0k0SaYo4v3nvscFzRoo08xV7SBC3Fg0sdz2ro3ENWsKzUMbUZdxIU6wC1XeCgIywNPtHqiVRpwcnuszBmcLPK5l9McAd4yk7ldtRYf67pzGUD4EyY4FEoqWkbu++g7c2JL4dO9vOU7bAZhT04ZwC5XLZ2UrnMnEYrJR1QDBWzXPDODxCaDss7SUumwifhszDVhcbNj/rfkWJ62RSi+pPCq2ivX0eRqVGZg1kAaiAvxm9Gec0suWMDQjiSkJQ6XmH7dJteCRZOOxK/Hy9wrAQOEpKR0tcf8PmsZlasfB126iYMpCH3iZXYH8VKdkkBRW5+OQ6T5Ne99/t/aXepE5IlCt9F5y0epknwHriVdlljXKHMQke0bGByN6SqS6UVS2PvAOJy0Fnwsq/ws+kXLUcBe83HLWe6JtfKOjJLEkEfyT9sfAETebpavCFlHBG/BWrddL0jLb6sAtoHkNFmdij+iKBRIp1vszALtUJusvShYbrDChw7+0jGv3H/MLrOU9V8Uc0VnEFhPVuk46BoRxgDG6GMbh0EWHc0BpbNVSSuBxhG0fi7LezOurPzWPwSvhP1tqxnxvj/iLgsB/lUBwEqnKDNRN5Db+8K8mqkrm+x20dTu/tjfhBV8cnujcPVJ8/cbl84/ZdUBpsnqJPwf7Reb+teJNM/KbxXmnHbOvDXU4tDGpCX4kB/j5HQHTpaZAcntjGimzxLk9A77Wp41eCv0n5Gpc72US+NXZueq51yARgyHTc2G5N6CicVINPEj/gZHzCBitMv3H+T3dQs0nIDuxj+gGD0f6nu8HXy239RduHcYSRhjq6lRvXsAq8UYLcEpzatFZ1plbzch0Mde9Fbu7/bvxH5gR6uADB5wUFuQXctC8YgQPuIlByypxhzZcvk69SYgJpZQyjvNSXdL3iAKevL8i3ofQJQRG5WaTdyRir5I2ECy+g8H0qZHdtDig2XYyeCpoRGmnEdHYYGzm2HoCdjU7+Xp7vpNq++tBRNYk2yFASLCaI9WM1xoxPH4CyarRYDEeKAmdFGcyTYCTXNCurlynfqqlfXGeMqHhvw6xI8EKpOosedcTIHLDuAFDh2WfEgkIojlIryO1qy6ok0kyCuYvNxeZkrv6+R90nRYTI++9fI6Vzs1lu+mIlRour53Y93SLuwyQXa/PMI6GNV3RTLVKN6LLmbHsfsvMBC4W8XK6yva5Sf/ey75BVwjZG2wJLdOyWcdijAJBMdZPf09FpnhGNI6NRbg2h5qAykGNWBraXVQVF8PrZiSHZSeb72pjKzpmjetOY8Nppol8h6zFLBGv/Ap6qyqITeni1yQhfrXwixUm/AAvyqfRouw7WAAYrgYQykqgUvSR0s6vCtQa9rrhRhBIRhbu6MvV3bxOXeNX7MTjxF1Xyv5Lgi8IrBAbZTzWHfbrLEWbjdpJfIqyCEUO2OZzQ6elWXsm8+ZHzMHEdjMPk9yYwODCLNGMBOf+3FH0IB3hNClPOgJIjaGYRw43guIms+/yCiPZYeW16+/ofazG6ujpcoJoL5Y72WKYUlsvQJO+HLzBTuJSnltaLoR9GRQeDhzQplPsxHOlyiTn/ChpZf4s0esXuLciIrpSCIe3Pr/aJ0UBxTGaqOPqhm2LEe0ucWaekXSI9W3wAmPCHpWFhKwpNPDWBNqVxMwYZYJK/hdesIx9cm0t4eHe96LE/OlWcNrw2bISG6NqeUaLelx1u+f/NR1jUJGAe/DFqP4b73vhq5OKo4GDoIcIDZmLhDFEO5D47iI5Z6Pk7gXKkypH507LFjHIiDgzp2iY2qa706sC3HrUri6S3IlLYt9PTR3aE4kG7uZopQKd/6Eucm108IJbu+fxbz9yu8/8sc8+gTkPijUZiU4jR0b0YlO+5a4vkEmkrT0mWlf7G9LSWYTI5RoOpYDBzdC1Jr3BZVLWzgxuWtNZnom0OXhYD8M9t/8ZegovDPGSbTjPN9GhIH40Cjhe1ZZ2oTXay2KUxm1g06WRuzjowNSAbFWIkHmM7G02M1ZXZQHhI8+fbnFRGkJQ16FqluMQndrOq37+ezXCiokX9NPxUKm5QGvxkIt4YhYXXoCLqgqO8sb1TxeBSw0srHpFW0ox7DqQJveFPChoAf1oSZC+W4cNkmdQJAzZdsxJRaVmF7S6Wg0og9LxMiff8h1Y2p735SZOp/q6p70hP44/fAr9zOxySmoXeLB5KOpjHqseUiIlCzp9Py6YqihCnqiB5KXxLgGe1qgNnXpQTONbzXA2x8fdxf3pY+ovPBTlcQc1v/V+2VQEjqjvRE3Mf7XkPV13vH1ZEteRL6KVcMoj+sMosTcA44DIXc+gsSULVqBhmOgC3Q/4wDmMHqgAkcC5GL868wRIFwWxb4dtTNeJhquewbY74EOzZg6IyhJ+irhLYqTCsCIRrKvcsAgqo83JHAsqrWAECCifd1vM5MNuk8kTze5KXSTqXO06ueTq0sYSsTT1ONCvI/QTaiRW/hF+NgzNFIihmgHDHHxuqOj9Q+BDIY8Gr2OgfTBF6JUkHvMkI35yzdWjascfFb+gOv/3BzIgMLL5kzedq45UGS9cBY5AK18EIgG/ZkavAsh+6G4BDEk3KaqQSA+CwZm0h7JeR8S0yD8Usx0wK2DbZfWjh81vlUOsCkayF+ZiQP3VVIwOLPtRBPNsIwFoqL1KjuI4/SQ/6w7l8Q1qTAK5KdockkC6OImca9MoXiy2/PiT62XKtXZC45KJsZSs17b1iJGt4nZ9yor/YcYoTy82s3a+EV7gryu95qSSVAfBL3V4C6P9dMm8ypg4So+7V6PoKz1UhJpDnW+7NreHeBmHzkuZuUbzEkAR0p+VzeMYQMlOi3IulwUVLT55wUo7Qa7h9UxRBEm/bTQYrPPBI/56HXFX1yzTdyyK4CEAtyUwsH1n3QYoa8BRI0Qxg+XDvLfasEh4RGjQLsgf2UAQ+e+1VQ97upWOL0bCVUFf8nvA7n4FyUUoPd75WWpShIpUpR+pJIMeEm2CAy18vb1a6eNcWzdOy+eqKcsYSJJ5pufyS+jC1Kq7kAiQtxrhYc6kwDLMxHyRhfqCELWyhhz7BgL8FrrtfVOyH0OzCF2vc+wDY2VnUnq5P2v3vbNqa7dEo/yrQQ8Zjj4AbJGV02Ic+dZzpVh086J55VgRRi95dXrJGr6oJPf+AuC18zDjWO9MUE5NY/OrChxoR/AmsxgQxjuvzU7xB0n3XmzBhYFxjHshU5XpAH/RYu6IhmEw+NACYasH4P0JaImOlaW4aDDknOErdwWdBdMqFdX2lNQNcVAZ6RZ8HhUVyaQEEjmEaC3A+v6W/deQ5qTmmlhXfImJaNO6OJALulNV/hRCZ5QnbjEUVsb0UvmT0fbyMI0F9Frb6ajYPzqDi2aw5Fump9CB6Xs/7pAp9OTTJN1dTnm4o06sLrnzrLjw/s79aqElZ3jHUvUdsH9IPS6NNyyMaf7lyiG5rxbIY/7niXTG3YEtLWh4LOC0oY+p/oAImaKQHmH6dp6PbdIaIVx4FIgICTYPA/nYujd76u0nL6wwswLW4akwVy7q8+3ec/huC1LZ8eXoHSMI6QIf9MgWHMtSQCl/wVympA/4AT7xswbjqeidhIOaJkjOwIbN56/bPAOKSJdZKmX/vGBw1lEqDKHmMnHnNFzbz9BfCi8rmOo9uvYzrlChYl+XkQRcMBFQoItZkhovUnl+CYur0LXw0m7JX2FzbT/GT7Jtlk9HtfSQ5JIIraeQFfhNtWVVixxYqL9TIhqbCxDfk7oOMy7JaaIiXY775SK+vEycELVJ/itLopDCRs+Mdk0Hpt45gETsek+mTRlWNuo3RQlzpUsYrpaQXdFFfZlSji6KuurpnMMVYeVJEdWiMVwkP86AavaRCaujJF6L43CuMzkrlkIfyYYbRsuS+KPWijTCG6sv5ZwHC8plPohOA9cDsFixH/vwqAJ2i3VsfKG+vKiuMUDaXWtATDlrndssRmV1+oY0AlKG2UD9RTnopbvO1SDk3PnCKs3Syo8vrK5XZMSRv/LM3/hrRc+u8bJbzdWj0AOuyj+Cq8Pfzp5I6mKHHVqK7zaLDfc1CGijT8akelycjTrTlx1Iz+oHy4SfGDyfnE9PuwGF3aCVcLzUFR6HYTxMJx4L+JEws/UgIevHkdlsrLPRWe/+ByEf+nICcCzlH/78EbfbdinrA8DvlrnSZae42YpCeN/9aWt42LtIZpf+TOwSbXZojRkujtgBQb4T8VcyDwCROgPtGtOLcaq9ZV4CZwlpz9D1AoEdjSPPVDMxWQ8O4hkws4TPBOFshMdenAF30WB5P6L2Vp82v8V7TsTx2uv0Bmv1B+tLMlXbEGUD6sF8t/IbwIsLssbqlvic2OfeXaBuRki4BpjZ1wAGkqDyhYcLX65EsM6A9//gjEtSTo5mqm4XtIL9BNzMm5o/S3OnZgZQJWEMd5rr+jdx0Nh9VVCAryzha5BEFqynz/We9Ai7ula9jpDDnAd40PlopdA0RVBx3mQfatE6S+QYpMN7oh1SDNIb+Y8soueBYb3PypBHPbnodHmtWPWBJX/GCQKFmMGzlTJKfl90TXow+/pGOZC0qrEXRvD9lR3q6MgCrVfa9oJHqmmwbMMMdyfEvXmmhLW2Ju9E9O5XsjvAvHK7NLLdYlgzjmxAa9EHl82yi/hTOTghM+JO1RC3gXdZP5I25BQ6TS//Fn50CnpJl2R7hviavS6TnSrkdKfXJuUgaKbjg6B8P02QA/TiqQwsiF4Y7I6cs70AA8RG1BjfBmV3stUeUa13A4ucj6dyExjrz4sDzv8ikb/l9U8uqsOQNEkbG56sMLjt3C63/U0katvmxyl7W1w8fhK+viMJ3X1w9ZJUpeCF1LBhxitMlfYWfvzwQSUsFAZFRCvrd1vKSxeSj7gK/P0eN8mMEKTWZ49RbpE6ComulncMm7cO8FnviOAt12nxV6dMa2zWuJuRTIUyRL7QkQsb4urdBLJFbrE5LqlqlJ9EULw/3zssiNmt6MUhgPjIsBuhoDJJJiBKXBKs3XGIOACEZY7pnskS2pTchBwBPR447/p6rtL2v636JDnIejEXiUMyhgTLU33jXdkWJG690xdSlOiCFdaUclrB8hCA+rIfWfPZfBWQ0Bt5nFqjLYO1r2pYeHsPPscMiRFXJHb+/zrjOitXfrbiO8yf8mfRRDk/JfMtuh2pMlcEAUc+M6akwTVWXlW6hh7f29WIPAGngDia+GidSjAc2Xwqss32GM39l2H9hOmyyDRI1gLDvJ0Y6XvvKxDHq6RHr0mcWGgDADPkI0/5WR1xMi0AXbhgAChd3o9JWXSY90E20CKlZ1EPduErgNvv3phoEiHiZdYW+88XnDl3RF5jLWzBKx/Fzbj/8a6JvWW3izvMqydisNleXG+YH/RoKNY/FbOuaWW8LKo7KNUcLqmczys26j4D9he4HgncHbTylvCRDVFILkEofgXIA/tRa5y7asMvigO+WBIVrGFXNbowNU5HDvFboQcM8ixQ6xzfGv0jY3+B3aZPSOn62OUr88CXZLW/6RuhDTFBlx/s11GZsNoacb/o1QUTtC1bGCFIE3BUBtT3eQgXNq5V21IwE93Lr12zASJv5f5VtiJURxg50weTbiCopArGPaO73arygDE0nTF+UPRFiRx/YE5PTtz+NjuxulavQJ1RFv2vrwTiciYYqE4x4vD1WoEMcFEHsG3eqLCUIAW6wGDPIVrwV/hsYPgACv/9YAU/bno97VOHDujmjzNoIZIqvbXumWyA0r+9/NLckyJB7htsg1nCegtac5Gchprnfmy8tsMQXS5Xxwx6eIOKvqPh3En+U4U6lYVH3/2CfITkA6uihWCILeS/Wegn0Q/QT+dstO4udVuvNNPZQWQygD7Zxrkoms3oHArsrVEce7n3MbAt80QA9n5WxP/Lvih4NLT4srlq6NWswNTbOBGtZGbcl87Q9bDc0pi8BJEyc+nobZ1XSf+1o8boB9OkmhlERnTSY4aXuukrfSFj3nwwgKB4hUmHe1vPju0qj2PECgF+PgMgB8bxJZhWO4z9lIJN3bGkVYXczFP5zTwZy28MEK3hn4uvNahoZwK2vu94iH/3dglbnLCeo3udu7M3Cp4aE26JyY3qIRQAi4GUg0Hss3xs2/c5n3JLyxDohMhMhz4S6Atg1/6WKQbe7jPdc2grdy6Af/Z7+HXkt82YS1I93qGrFBfUBOrlNRI46V+lu6ZE+0KGNqL3taU1IXYdiusm/e2i0aXmFKT33+FHr1KQ97mLhEmQrdkvEDc2x7v22/Y284iZdaCrcN0GJ/N3J9YzUcXVvWsvxa0aNe5224XfP/if54MvThZRcqATseZXcWwvbcH+V2+eoMZv/berZfJYLrTyd88GdyUcT3KsRElUqAEmSww5fLghA8Cf5ExRAvpC0lwS+zBH5/rIJzT82F9FR1OSaKJLKAlk/CW3fc1CxK/zxBAxH17KohLNjgf8Cgbe/ONIrNVLyvQmFQqNgD5T7S4H2Hwed+48tK0yAnOgVOtNjOG4X74aTwqK5nVD1KNsmDJLw3dFQCRHAdb+8CsAz2oXM9po0C/qtAqXLwnZbi9MLecWxG9wTlHr4zUkZVnLecbKVg1+r26/1cpBTiPnqJNsD7bESPQqQ7UrmIDgB2aO4HpNAgJzAh2WPOpwGpitzSbF57k941tYIUMF+atRGiWI3kGLBK098XabvmdQJpBoDsXqkKvjiDscdsVzYVtrIhZLvx0rAzsFqsmFCQ7oJKsJGc/BXfjBJhvUTJ87OPcGoyjweJ2OCS5ukfZzGYLmYWQKc75Ho8b79rgNl94yrP47Qk/P7XXCf2JVZZ1fV7+h+yPK7+Kc37AG2feL6jkT6lFNxFzJPUD61hM6eMfTHC1d4AxlF05SP6UXEPqjaG1rRzluwa0+bfWe0BW+jRd0vD7GWN2Fg8g2KN0tXvv0bkYeB7pYQKmvauedjbzqMXJeO+jmUu4JJ4DxlMO8RY4eM8MNoKImjXPgZFG9GqwinNMYrA4srLZUpZiTG26vjR3JFqXc88sLcJ3De1dDIkiIATHE0ZPc9ooLopPSUxszSnTu/ylpGCUl7SUxFEQiLXIXQe4s1WGcLWGc9ylpzKO7ERIYOEBmtmxVBpM6X3Erq3M6aatyxnRZRqIsVnIMCELy5cG7H0aW4p78RaH7BT9fWeSmx8H0wRh3FfNBkK3AmeTXm5nIIZVslQRpAJ0zcbYpAWPBJpyUMF/kZ102Ce0RkJLe2NfnzPxNdOEj16l85Q2jWmoOmX+0uN/oHMoMf1tIvmV/LHkrgppRnwclBhqsuoq7SwtNDwmQM7nrzPJmaQcoE4A6zgnjdSqa2+OZtmSPDKq23GJQi5ASQPVhZzdvmzB/O/VFb7dJ8LTNFxwLM+1ywvRFPCyNDfkhq4ipqG28F2xLXHGwOZia609BlWyoxSVDKekGpa4FZVWuvgmZqMOsLZKJmIQrOZm6GAv7XrdkfNj9sqNFLyc7Pzvpybw5Pb00dhdcgJezMn7nxSDsWXdDrNFtMBFzxvn/0W8ncSph7Ntgr11IZ+vEcvb9SePSEok83Kpwvu6QDqLuD+0qQxgPl3D4JvrFIIwl6MkC/65PaJ0O6RgCl3G0CARtK+rvzqcP1FMx8kcntOeA996AxvrGfDqZQJliMsGNKuRiqsaoAE2Xy+Be2sDe/oePetZhSs4maqAnhSg83oacon8ANTexkMHd9/xbuVltpceDoRFncWtfWJLUts7V5PbyPpJ2jQdbxB4m7NWUR0+SBDeP4QVv7d2kmt2aBKBo/d6mDEtJESIiOnmubiKXP8yF+JU5i4TxI+SU40LVEefC+SQLM/Ng6dkMGg/JIryR/FuBfss6EZUPuLt3+3eYSAhXaBEhjEIIqO60XPKVvZl4kwmh5fcNZgmS/sY+DstsXQ5hlXDKyWgEmS86T+6N9DFaKy0is0jG63Ku/szcchFDRuwL9O+O6dSa8Is4JGjYiASW6c8qu9yI/VH57i3MP4AcS5B8rwGvBmW0ZuH5BYq0iA2A6GrFWaQ+KEKcK021B3DzsQbP3SNohSsVeOkRTivRn4EqViM2Zny0qEAK40JXRCuYJXBlwja8JTqHzs6aFZp7Q8jiWbYKaHEVq9RIBJg6eV2cGRlgAKiBlP7QH2re22fPpswA+o1TC9oKB463mcwp2OPe5l52OxX/SOtS5TcOtPrEcNywBWtnQ0WNypvUkfnzUiOVQsOE873WuX0PY0ETCOnEzomBzLeWBMUtt47A14qcujucmdInjKh5HaJNJ4Wmsw0R7nw3mVwZxqzHZjiq90ZpngEua/RsFBeQU8WBPEjVzIYYlizAZWZL8lnO683K9u1KzfHgt75pH+JTWd0XncsQ1TLohvwVaHqCYSk3evAzQnvqutA5YCB/XHIjtc8jV734pYRGh3I7K9Jg5TohlpCGIpQwWa3nF3ZEuqOnqJqDiuH6We7kxIrUpyN3+HMveHE/I9hFQ00DUvsTnhsN4AhzpEaoVmXJaH4YkNm2U21fMDlpuiVKbX/yZFpZXYV2kaGVpvX+d3vSdDFGHjHEQoWFrMGdcBydHCvIrncyNfR+7cwNXE7rtm2MhvLCaQ+wOFhUzi/kBUxmJkJKzDz1uMQ3Zh2tGs3mmI539cfucZuXh7IQxA5vA6Tc42a6PYZorVfvYQIT3aFIjPPN9sS8GAgzVb6cNwg/sfQeNn2j0LSuhzJ4j50mxTysFlvPYqONYTGPiItOiX0Z1hnXsciFrrWFkBp0caP2crocSgftBNSu0MQk7nN9T1is7gU5vtofGVvowchXbAGFGBkAUex7SbD46KB9oxMlOGwq5O0yP9+A9Sob13Vv7REyQWvUuE3L8BurW0YIQP4bLuvqps2lI0AEKp8IvbKVhVSNRIRO01U/nWCBJywy/u7DWeRpM5ikAj1U+F1MbkAUrvh2ydZOvkyWevHfCZKGsjT7nMsjWHjxZI6vP8OFU/lF4OAMjDuGi7SGR53BZg48bWWbNvvIHfTo31vHwo8gvqyfwouAk5UWRuw5gtAwNmABD3MLikNnBlmrSmxecJK4kC3fO/96rb0oHotPLVVUES3aCMrGBXgGZp35bmtzp+KBaP7eUaOcOWPLFdoHSndBmwr2bpWpM1GKmviP//CmBcECLK4DUtgI6nM0AA+O/SzbWs8s9MLfREZrHdQ+ccMDoBWy+26oPG/EEtVNsbEJ9X1zFXwXBzHSD/fOhQ8+lfH1bEzBEKZEKQr/fRWOIGWm33s3xml8aqW+RmmGuM5XVqTuYVRSr0IhDuwEQ0APxvLxYROKYkZQ1//660ElpVdMeB3MEIMApm/p32PLrAyVHoD7DmUIfvh+80Js4OtqdKMEptpkhMXFvw73f2LsIqI4WLGwA50LV9nfQ1eGAvtr2j03HbvW8bZOw2fDjHs33hjtCMVWrA1Az4PuvkZrCkqBw+Ha8l6/KUVZ8CRph1QJR0bMsUIeC13t4/fJS7q6VeQjK+ynauX0+1aidfdYby0ZNvpBauZGmH2yipUIwdxsWLI2JfokEUht5Rzm/8rkW6KyGHHXs42hTPHdnnS4ZmJVPJ+8Sx8yQ4+CIjmDMRl9zr7CSFX0ZeLyqALDPRuiccTv3IBJuy8t3ql6N1ACQCyNGIHSepQ6Cn8Cym38/2BUs6BFVwLupr2P0LNGw4xBIX7yd2X3KJ11dz1nmRr9s9qKZu1oQrHlROU3lKlwB7zUrz26FlM5w0L7k2CRAeNkpMXRV3wS5JnQvSWucHQu6AuhuH0bFXcruAQso1weZhzq/86w2bdnVJ0CqEkWP8FTHuxR3GR0lydYJ2kdI196q93He58BhurymZ3B4KA//ut2IieR6hw/ksAzWAZ3w+o8mWgdwVRy7CrWwjVG1EmzBhgAu2Oiq1QB4ls6krMHcBv5F5SdOm2stmT9UEbHlw3INVeGkmSxW8b7723/dqz+zCPqtw/wwRDC6oIjSqTIZNqCOYMrtOeym0hOKqXqQ/FbW9s+d4wwfdiJ2ho2yP1aD77z1SVaVBDJX5c7pRxrcAPKITXlWa3p/9B8ZzmswkSxo7ZdOogxR55+9l4nBk1LQgXgsz2R+33Dbky0yhcyPeoIpd7CUKjS+Mou0Y7mzClYmqcNVTzKWvYGQm/IuJ+JU3B//rpn2g6sZ6oMptgVM6cYARKhl1OCw9BOVGiHnujEdod5YJ/+7CqXIYhjA5hqcyXD82qfPfdyYvR0bt5PWml742Jwyz4ik+ZixD6F5OC2QLfqqy9J2AwXfMbM6WutT8dE8O95rnOTPyZ6I+wVpBFf+aTyWMQwj9hKOOH7w5MiyyxNHB8Suh30d3uXKINYd4AnvAXcI4Pmece7RIDINdrmISfdNS6atoTJjkwUpXAQUkOg4y6DmOfXbIR0K2rtLeuteYAKBDrDVssPu61GygQN8iRHso7xZ6df7qgrIBG6fvmsjwjvZ+TmtbjIjZAJ129SnXt1l7C2jfHYoIwJv24uHVpg/DDSlUxJw2uXuNJ6MKsDXn/E32niL7VHs/VPLTMJL77zl5kBdcL3WBoH5tizUohwZe6TcQOAWxkPA/LSm4EzHymXoin4E+jEIzvpVaNGtAhDiVd4s+OoWGh/k8Ct4870VCJFIoX3hlvIHh/94N/CR/PkZuTkOQIZ8hSX12EvE/lngaEV71A40xtoRKeG+4sec9B4WvQR2jrH6qeKbrS9ODNA0TTjSjrocEvCFgfR9VbKGeX5bwpWelPlkU9sHL1w2PB+SeQM3lZOOwHE3FCZ0z4wYGU1/0VI6yLNZO5PRp0PVFqGppdiEMrH7Q/KeE5AE1fm6I1KYBeBq9VbnC8HMrBsZwBu+tQBltq6zK9XxQYFayBymCCBiM1MHB3MPGMT8Ys7lzFFKW9aZL9YTOOebyJlC5jc0nhfR0Q5Lk3z4zzYYQJQ4VAhJRL4qeBaU11SK+/qbg88kt545miFkD1uxSRr78K7P42Aa/73pxAo0bFukbd5clue782M6oppEIopBjjow6VTksCHhySwCEDoLHIKYHk4Q0Zc+xg5Nysb9F0mv5DtyxPQVHVr47sQTv6G86ahDgIQVu0sgJZwwNg0Euj8bf7psBp/G2NJ2IREyDnaQM2f/EtegXO0SvyLA/ILuvJnHLB17fLRpRRDuytDi9q2RMvdHUNTZp//Glyh+BJsdv5pzJ6r7CV1XMtrjrw2AZ0trj+pyQPgJ6sQAfKuzYA5k7Gcloch2pLyDtd6k/1WRG6/fBkzh/eD0UJT2EpUD+0GvW9wxCwyadaJjDjVbQydPN0mvKkAubl05UAf+osyk/de+wqofALKEWl9iDvojf/8mxQpxRgliizysaYgDf/lqUcBd57y05Pn5RrUj2/fF2i1wyqP8FFWTtAv9VhydI6zWtw3joQG1ZBSTG9Eq3OyJ4H7KdSk5uMCVJC0a82tYO6wtRpeThOJbXHVhUWbG/ydQ5nBfyEoPFO4h5+kDG0W2jW0dCpzrJQFl3csZG296ynBF/Ij40iw4EOVQdp0aIKT8fJwwPcKVKGczBuVPMdK+Slc4JX1j8wfnRMCxRX7BsD3yMdLRGsr5c6gLXpEBjtSW9L2Xc0Nrmlr2JNFaHZAaVzE9bPnrc8o4nRDnnq94RIjxGVR93SHdJ6OCw9LNGmZuAhtIXuMtAVmrqBEpBHx3YUjt+RrZwL40DIZVjLundNeoGjsfINqb/a77ZRCdSoDkAvEkWXiegs0og3SWhkE0MWKFD4iv4S5cchBuU2tfVi5Onvk+ldyDVI5skdt5Kcj/pJ5aPG8CEFsfuDlzG12T3CW+iQf9ptSQcIzK99Y+KgOoudrxsKqmbztePgz64XWfZKmP2oWE2eDuI6Qv0GRJNaEb3oYqFX09YorcqkgpsmK1MZi827R1hXfWFsx4snn9aoP59p0BAq1gA0DTAT6ZijCkBRiTYorfIdZEHufqkD2Z1lAZUrbPQAGdk3X2Xdvyf+qqW3NZoKyeOi8EMg0MkgMuVVK2iuA1YwjRHlj+fgxT1mBFjoFSgCBsv2U6yMIAilir08se/HL5I6Bs2AeXuhlFZtXQ6oviVRzCRXWxEnxjQhSY3PxYYtf68ibyz5veS7MER2w4zK/zjrsAj0Ij9hS/KSJktbAnxImRSfUXWQrDWYPSy82Lp/cXtb2zGz+02ENwJmbF22w6bzZGRXQm5wBRXiGorZX9yuZtc7h289g2i39bKCMOa6HoO6TSGCAp5PCcJc5bO/O4Fq1ptZougJSzEoYRZCKDHxsGQPUS805dslkEUu5NwE+jDWKnLG2Iofym9ZQahOTAEiYP2GGZF7B2HiXYzNI8s4xseMxz18L64D+5gUaPFnF2Cou/+M02Pk157VcNNQcZRtRb0ekSoiMtNeG5y4Y1aBQLMW04pWVxPepMeUgqit/lgvEN6rTe+RUjq6RrvSuWX3sXjIvHVpyHE1XwqmZzg+dlmYyU/zl8nxDO8AXlt3d4BgrRpHOX3m+oD8EkH+Gr0B/INP/2cWZW6FAk4jXOlDu4qM5YYiqCyrrXbHG5g6vlSBFS/TO1KIT8oPgkd4dZz91weMlXd+Z7PcqbvMlyQIfWHY/zF7GFFp+zNCRyhNribzODN5bXGQOQXyO+CG2theXyevEaf6r39UD6EqIMfwWmBU+l5SFeOSfgMZZ06270bfrvIqEPO4korwlVJQV6DwVOr5sY6xBE37NWpZ24vJdF9i5tYp479xD8NNJm7ScX1Ff6jYPaFQhJWJMxUd4vrreYE1nvhpyjX+vw8EucKm70m/iGfOH/wzgAig4q4ZXBUalyhaC7xGpMzP1sSPNgoYnp67Zt4uDcb6ThnIJlYt4PUXfO64wK7rIl7fxmRbubII1BOf15ob2eto7zLQ9ksNSb9pFq9hJ9kXZ342VjbZvop9MrzOcTh62Xwc18JfpWON0IWmg0AEZ06DNvEeWFOCzkz8+A3/qreD2p0eBt4jeTwi/8j6EyUl0nQTMH5RJN+uPA9oPiUkpDirm54etNQm5F1e1Rl/PsaLpfG5+Xan+FcuS9mcIBne07nADdJ9djKMN1PafJGsef714PDL4z/7/K0dA41O3n8qLM9rNlZgRAnCx3A/BOPkxgJlcscsCIb6CXY88tAzu1Ot85RuKKOnIpFzVL+gFEHM7vRWOcawpWJlLP8heXYRc5cvQJdRQxLTZyht4NAKp2Qj+Fti8mAj3gsprfYO+UTBlofZcbHh2rn2idUfhJKfrScc0lXEk/L6//y8bT3r0FHxqbg1cd4d1SOmMd6F/izmDm7iwqQsT67Kutobj/qCPSEAoSgIAnnGoNejpp+bMbcT2hJPxXfSCwsyUDM14G1UUMaU7y70MefoRr05ByXF4xMBRo+epXaF6LRwU+O8I6xC0HPULI+/6fXYMj4uAHdi77HO3wPbdKmbbJTmU1+OtSWViEKctJ2vtgmBgtoqluwk1manEke2NvYInNhpmTb6qESTrA13bBvii2Ki8qhpx1oh6w/dUezm6yfqPFHyhLes5Acpzk6m/24YmfqJcCcFuDUFdb2AMTXjel1/v2sq2UQtLfTGq14o5AikqSRnykJmE6QBSY9T8SLUoIrT1q0oiCKNOjhz6YnvNodY3Fb1PwbMIHJHYZvYiSc6Nts/X82HHYVYPX3yhrpSwO+opTLIG7ZdZlGquP1sB84nmSBFblUxKqzjSpU18PgnC+7XrMzQqnsJ4s33fGnFLl+EfHhmrsjMzJAvZ8iHPC83mGg3jtX/0WadPYBj/n2T9/Tkp5Vsbu8L2gePtiGyrYLaMxqXSn6jjYwWUhIZLWNaZsnThRNbArKW1rVMPpubXTwq4nxuil4Ey8ZzmnlMRSjRtIExjD6XfsDd0QCndqCxMl+/py1UkHo8pSOI8cO1KJkTTG3p0Tr/UAYvAsIxu8kmsewOhHz3BGIcCKwwc2M+/DC21GdcEPaaxQs7opJ3pti9FKqCSh6QRvKVXrLpIy6r7pz1Fmzv8dkJzX4XkAuJJ23IEfLHARwZvyPlM36bpiBOpsBGc3u/l7nFHGLXvRMHDZ54RvfsDPSyGfy6hGisocpljLNka83YrZSzUP/4YyYFRYfHg71Vh959kc6fZgZPuwU9XqEihc4N7GyPZ4ohPwOFPaIGMiyYOXZQra0Jix9rCkyPy5lTqZKtOD8M+dRHP8djSW8vUQ6+xs2OAd+Dl6phyltpqHVNZBgwKOsOEmxC11S033QzLGsotzow4OGg6xI8jX3hd8Zr3D/5A9XjXXaaaGyOHVP5q0svCpXtgDTd3KOC6N8hev75JzEhQZXdYXD2QN6xYy8lf1fVkxH8wVzQfcGt010eADRxNJHSpVK6yeFjyAPHLx/f/5NigyMUkpZz8028JqEmvX4YjDBhcd19Clyz51BgAFDhvxrPDrH/0YHyrANWNZLJyH3cDdgu6sq1s5EE0cr0X/Yyst/f2IqxFRAzzn6Khm9I8yMvES5PVfH+G03vG2knGVnF0nSTw6gUpB8h6NLqB8WYkGYgYJMJxHo0AhLBHMDQMmTuBHNxRRkME2m2q4OoOFIHvyYqHvRjKk3Kdkhbon6HV1EZ/37uzsS6q7FNUsiH/r6AvUYtEMxK92fOOQBlvrgPS16xAwsrU0wkfjf5L+XZiM+2MuiNgB8h0SmOqo0j5rFyDWdb11WRnEyudjd1WtZaXg6v3hmT80kJYYPd8B8H+cbnBv/qM/zRKlJkVdFew6NM16/uMcS5Fv7NS3ZzhewndyYxwRjbzqzxQ37TpKGQRAmE0PS0LQ1RxAMAisDrYVFuLEJ2x1B67LemwfwaehJR/mTWdLzDnXmHzX0EHEY53OL6suzIoMcHoFe/iNmHf7n+gY1i1omssNZTtw9gTMHsZLzqA3paIm3SaJMTh0+YtPDcPIZFdFjlbJ0D6XkM737jblIqgtiI6h8+IUUtCAxxzF7r7mRLU/f6mPOi/o0OXM7rl8BL4a6Sj3n5P9rIGhV9apC5y20l471my8PQsgcEiGWty19PgnPjIrQkWsK5luvVFxbbYfou9+InXc64ynN1W8oc+g1IYsjVgxJA+50/N5VG+uw5fTqfPSbqw1wBcTk8RwHOcxzIswW0LWqeyO7bbyli4Ki8/TtaZ/fJincJsV0lVOd2R5RPiqcQO+Cw0ERXOzl3JvlraouMmxK/gbWdyyrY6Pjjmz+Ac13kSeqPfIq/jGRDsXAwSLn5YB6m+jZNr91oPmki2LLOv8vx8ExSnrNtg8APL22rszFeId8zM6o3ZzDhw7QahP+oyNKV2Sv6NgYS8peJUzRf/2LRAewtNsVMKAMAZno+lUKNKKXpcogpkkF8zWcE8us7wmXW73CuXNbXFIuTbWS/pG0pYtSOnLpHj9gcUSgYL+fkIap94W3aFap9rwTwjREl4fnNAkAaHlzwuJdmOgHkRxOFTHH9dWr91qUNcopKpmYIeJJcwBGEiBzbOcZPWUoi1Kluq/aT4wpS86LMYzjdgBIZUqmq1AJwa1TLasxodVBOxDvQJejFLglKa7BJT2ACbbY11YYTQupW1EeFE0rS/QVnhxIDcRGDJyaxISrHkrnvArPnnY4J3X1Pfo0lwQqXg97CkY5kh6EKv4JSe5UySSWqpyjEcwNnUcVl6YndJ9ko15EsivN4h4Bq+sSUUauooWvF3jj+9duPN0k/xINW8XBBUi2zpj5tEgHWxZSEqi6GN/RvoW6lCqr7Pxq8hMPcn/JQRBezTHzTgeDWqouv0ORwtWSUF+hNON2Z0t+lOs/5qkYRm/57CnBzhnp8nfB38gmq7ugrxMvURYru/wm4IHHcz0N6jHv5+TMstZBAIsaOADzlxANdDLRe73VgjCGFtrHjvpRwmhLgzHlmivzBs2VN4utEIZaXaCVEPchBZurUTLaeiyBQSdYeCg5WGTp+G4W8pe9j4OB1iVM+iqu+URsk+iIQ1tr6kxchhvJPoFrOj2TTnMAxX2xqLE9VKE2mLwwJFGItxZPHtOZeZdzTWsdmH5dJTQMdhgkcheKH10pRwD1N33LD7utGCSgYBapLozDe0kv6sLejw0m6XQU/8mjkgDqAp+hro7vPIycrDypKzp/bteTXvf0gIGgsDDkZhJsSdlZtbvZmMUzNpAm547j9F54GlXPJik3AUuHflcOlkI4HDBSPPFq3WqXKkGip21yix26ST2pKdE6QJp3jWC/5NDgD+PRV8B+sBmF0T9JnOf2xIkDJNBUBEUU3HAkrmyZN2dL55m9jjbUKVwOxYQ8moMsZBOLMLxdxxKFHwRIS/T/govDPfx5a/7YKRcv4qEt1vTZVVU76nZRxcxuWd7MJCNRebiSXtSQwP58oa+94sAfMhd/HFMiKG+HgMC5KqbS/Q0pfqEBDFE8MODNCel3IOOlQUmB/WQE6ayt5IoRqeBrFABYRVoKVDOSu3CQylrz01oj/FE8T8hfmgXXksn1Qhy4gY4Fq69WSsA8jMy49nwhJJBM+7ZKSaezIh3I4tmi+9dcCnR+74nthOhq/81Xy4pPaYn6+VmBrrNFFZLWSpAghWCIlSgGkJTmgSjl4GwmYnbrQRTpYnlxe6BUR+XDPYpiqSHsfSYkGldPufjd+B/f/fNA/cXc2Nad3tFwXAQ7msaoNHpgFKBAM4i2LDW5VoOHUgRwgDKNXC7OW4ovM8nf/t+ug7TIMRd9ANqs3wugrpMDkLf/6KY9/dSHJG5x3jnVKa+kTfgECJtPBoF52Y7+h3G9V6+PETmCsyYQwMgjmdtJvmcztCQPd1uYjEWPJoGWYcPtRl7UGhk9FkCaQ+3vZu5QiMFX6OWG/Dt1WcKwUSy3wJdT02rY8ODd3NLyivogq4v32HjcSH8CcyWHAcooF3uj3N7cd+lSnx5uc8AMaBBavDQzYG6WHpqn4bunBtE1zjtmO7+7mBu02yvxJmc40RYobCaNCr8FTbiY0djdZoveN62aMEGYL8mOpKmt4scu85PNZfEGnoq7n90p9hMWyC4DmqcPRdyB4aJrniJ1OEjD+uqHG4gJwOE42rV1hhL2m7v4oBFOveiHHPI5xEn68mzZYeX5bHbE+qBCi4gyDdiHZT4VDNF6lA11feipcj3aWPO9xUnGzeqXlR6d2d7TcH6UGt+ls/6WoFTcrOTBwQttgYikZ6UQHiuQZJs5Elo1ebMeRtvS8Inn7HaUSNd4r75BCvRVnHjIs9ER9ZpsqN0bhz6iw/1iDSNaOouefy36bvvI4F/iJ/muL0K8xKnzaXSkD3lS0Rz3yZBxUsagSEaNsyCNNcM9mA+GUhBt2ayjh5S25qA6VL6AZYlnCkNhDn5KFvNO/RUoVTVxMvWNRGr6oNKHodLx3jTO1N1shbajggCR+SAUgqoMeuMXauaB9F40HsydRCZzCJzzkLB+73ePFrlTguuVAVpGGecqozAyWsvaAcGxkXLm/1il/wImnMQg2FJJ/6sWqexGg6F9frInzJNdEmVOZfqGH5TCQyUjgMpqVnrA4K2uyZDohHRYybsrMRawv3WVbiRZXrfveDO/3IRNJdJWcWYtiw1jIuchXt6SPZFKbpmxdRlX8qiwRYxMwmyYk6kEY7+wpWYfhVLLWk+UACVP8Qv1lsO7v0v3vEwnjrtvn19+wGGPQDf2faskplJPHdD96uwf/egDCoGY+hLoIrGqhmDO2Mv83Y2KAUNNJ69nfqme89SXlw39MjezzrsQ/SfgLfa/pDFNhCDfOn9Ni3xiTZOM7SzXIE53E835oVIUZN+msfroWJcbMzcrs5KjYvx9eEupF/+sDD8f3YlTHonceAUqucFo8ywjpxKgBBu7XcN2qexPbqgQGW42mr+lppbM85LPqdBjecEBAsX+/Zao/Cjmrwd40//GzlWswhb3fghqHh4jVVwC+hLNi6McoPcNYK4/iN9f7fxuDIxR0kJd78W610XpugUzyKhQIx5/iHiusT1L8OPg6urQw6RVWIoAHURVqvXSc7VXj9r+28CPI39xT29RaLj3fiZb68Ek9fdZPJ0xtDk90QLYZi3EK4xCJx/1V14yBpSmt5AvTh4wRrAfxuQQRwF6bVlLgy5mDbziHWCbribKntZ4JZNGYrMIQw7oTSFjNKqhuU+o1nY3/Q6yusHUsEsWRpPutU8VX5cvHUNNKBllNJDot3q3hq3ZVkjI5X0rYQJtCp8ORHaN/W4G9FiRQ+/xxERo0yBt5okWBR2AvOfrvNGN555ULkxXOp3Rl2S6CNZImbX5VrBnrTIlMnN66n+cc+ebyj+U/DIoQpdCKIeaFBVV443n+qKS8afETg83V7RwH6KLdlcxLeRKJI49cmtEKnJgX8ppdgVIbN0N9XJiv0jFI1T/y7aKS7A2YqayZUiNkv9/S2PAFN10gVYAyD5ujGABz418z1IU9YHcPeK4obUDF0oeRdBndt15TgrJj1rD5oprywoZWHGxQhb0erIlI40VCVm8HQ2jOIzeL2dv1WzK7LjjcxfqdJecOYxGhZgivLzREX1vGcIz8b3KqISbuRzosx/q7BzQikY/Kz9/st3e0EKVeNdMV3OmA13Khjm746qJbCVjyfQ3I2EwWT9Z7wGGZ57LB6FEMQhMRYAAnOFwkGSShc1jU0qTvFQCWeir3zsNT9QMBUVSsPB9GEmni0t1yXhvDO1aE4c5/NrylzIzKBwoK6mQJBnZuO7QqIfFRxEb5nlA+tYg/5Y9/o1Yz0jkPoBLomfeYBdiRvG7Pi2dqEYuiMzGi3nnI0aUdDfnC40+2d36nzqEgMvmoGZK8GiJAFQUHfAwIzeqpVCpPOL69td6lWN22qXVxmp4TjfUvKoa8/N3WBZjt0n/qPxsLY8zl3JyIewe1EBvT9nZviRGtZs+OBhdmNwdCextHHNOs2UmxELtYH8SRhOgH5EUSvl4A2MzoxvI/hGq9XXXoMwlQmOUJ8lK2QjtQj2xGvQhxq2L7cpHwfl6CUFBdAH4Fg1iIDB8aRneLktBlygNQ/hLq0FC2D835+rQucwHBgqSA8YXQfqbRGqT+v6nmERsYLq06i8IPqCbgSb2ygAJtd2Sduh+UEhN1sJakL7tYAnqTukPeLB5SAOn+BstSM4Sjhgq6elTwrq6ERHc6Ct6Bw2vgNQcI5X47cX9vWog0/Hzvqq+KHBgP/nx1Swt6GSM+tDKfeSxXxLA5FkeMykw8Sc1suDuglnbwN7ewi2pb+iHYqzyCcnry3zHkps7wg+7KfwbsdpAlk+edMAlVyGILB9PVx8bPtExEIp/sGNs8wnVJ4oICD0p2DPG7PHge4H3jsKelNSd2iCuUvjwGw2Wty6wogifE1xRNxd5XS5sDsBfdtJ9fDB57u1el8bj80LS2cHArf659rkA3f/oqACA2L2qjLHUYJWb/o3Z6KBAn8oDeu8MafQqeCTI/ws6HPh/dBH2fTbt9tFgJr5/SKGWV19hyx+ZPmgKnVU9hQhRzlMTi1GwFGwFoBMf5L0MGxaMQYZ/XSY/CVjmgZQU+tmUYlqwIcIAvhUtNVbWTlsmzzPae0yLR2tewRDw6Ed3efqUBOnw8IbBTgylwNAJ0G73syVCvgZAFPJ4VaBBlXelcTo0olxjH/WfV1Ale/7Tl2H5nSwK5UjtO/mDjxREdAAp2wruY6wklaZtLAHoyeajVlUCtWInJszDyd9CM3SzAJLI1LmStG+HZ4YDnHNsSMHYMUeJcRbxa9nfAgU42I7zvc5VtkkyGK8BDjDwagWcq9OSpvRs3wssg8epJW0kfzt3seOaWncaTPBPSF55oihQAUUFI1da0Vv5Y53U5t9Dxhwj5fvpnYzkiXrKz+5vUGuGxtkc7uMvOnXezmmmnDMYVGUEH9kwMuCXgq5VnYCUfJr5BC0Ccp+7eTO4zVIQjP7p5jzLTsQ/EesmPBPYV6QmmVRNzHa9tmeSv3gjwjYRKh8SD77iCM2Nw7KFVP1PXYlwTyJQzeEk5RpqIBLHr3H7PKj6GyA0qxLQlxNtsUHpGc+YrqFYq/BUDVx8AXGzYXM3OpT9Es0U7fShg0+yxB1xzMJ5nV2yIMspB+mStYDqYm/awfZYNyAcWRdFstS/wf6b+7n96emYU+nVQrFUAnMdWWhJPeoYxUD3bkpGzITCKbhNO+JOV9OPSnhF+yML4mGrT7ZoZGJzkJhjIPoCC3rmMfyJdXjIuQPARPHxSvzf2s4VZvsytFpxPqCCSWgIqrQxSa9FgAYLutTlan0DXlDXmPOvabMut0v0Por6G75pFKFZPl18TywId+HbRZ91haf8dvKtzzhEgNSObQrHvkeGLtpgST4hUohIcRwC1RlltJxkRkJtlnAbUoPTGN5zIFGf2QCJ5iYjKCZonkJ481J7iJM7Pei1Kctt83CVzVflD+DGcn0uqnv+LEzQ8xlxT4moatWjV8xhzPIVTNQ0ZpPBhD6LyGbE2eApjv3RjyCAOS7l1SFWYMzV3YBQAvOl6wRa3rW3zF9B/+A/20bp8hMK6j06MKVYTFh6GaHN7W3Iv/S29wu8kv5ZwxVg7YzUAXT2MS7uFJt6aNLWWP3acAigLkCiurKg4mXlFun5jt1Xwk8P65kAnBlXx8GOTsmg4zpHEmUOxGF7Zh7fF1YdhIobDgSUczfE0VJE32dG+v0nq4eygpRoMOoDW0SoWx+FFPRi8c2seWY5jay6ec31B+scARxgARJYFUt4BSLe8nqJnlYjSZPGLlcQ5lvRAaffUv7GR1zOlHW1b9obA/WWA54oiYc9PTi7hNiY5VzAK0r8/EwSpkQCx3PlW6ctNCnS6GTsIHCgAdRzRHzXFWxMlgDkiTeoKGlxk3rzfmrpJDrw0j2rxsAwNAC2bZIEfIWssCb7c4dVLLjR1pbdAhXxgc6LlcZRToRzUs+g66SOCabQb890Iu35gp2Hp0sG4l9wP2rFdaCW72cfl9xsx0jFCOIp8v/3bPZqke2fQYbEEqsGzogRweHnDF69XUP34u5PYcLw8vikAPrPrx+VgfRXfVrTHc2uvK5VGbmqrqFwt16Lraob8oizG6CJpDnjK8QClqSymx83f23z167d1FR89sA3Lh6CH5tjLcyAZkRiKqjW7UD3SXOKs+AxrtEBojYnqL4mhyP5j2nYmU4X2meSHXdHAUlLN2GbtkWPq8X6MfkpW9/B35wsokeHi+KP/L+RnmelEIX/V4TiXtnX5pBG4opAMAN4/eMr4Iu0xyn5RCdFKuH4ENkAeRJxJDUohXaVSVDTzXAGuoWybUR2p4oEsB5JuHPQXGbAgQrQcKGjJatXP70u5+6MXTfuG8oBeqbAcsXUro/B3ClkJic+FkPaq7l6b+SuSVzQzfoZv1NgtD8xcarRPyFQFrDW8py6pl3r0PGeM99mhRjMZCKT5PKBK2UWNNE9aHkH4xsxf+9KiUy+WcwLRTRr/7JyEzR1WcO919Yz0ndi65Z4vGX2GwJmBNcihXC+voEEYHBRQN6IuCN5WuePgEYkv4cpjGJJfcinS3GswZHrxDd7rk0VjMSdACaprxIctsHkdCJMYMP//1cI7WFHlWi5gvBDE+NHPqf/8CyfxB9pgBhG3+jkhtxxJLGteKw+bCYEoZZUuK6GuB1TTjxxOQYLtM+rt6IGXlSSvpNH2y7FU6e/k5C05I1Vei+JZKyZxVuZJefNxqVHEoSznSpygHe36BMLC3bM2NSjGPWj4709lcnPgdJi30zlataBWhBprho4brUCBPlnUO+CpI3dIuMy8CZK1DUu1gRfJDJeOq05J7VRTsttMrHdUxOOgBbqoBFbxEi40GjptwF3djCtmdzofzYu86ubUS4UQGYhHME9CCXaEGz8i0Czc2TwwzdHwQoCQX9lIjmrZ981LasuWEJZlJagYuxafcmNv7cBWYlFSRq5U4zuRLmJb2ZjmdZOf2UWY6F0oe2DoarOXwjKR00yVEMZ1PqJV1O1jagotFTQu5Ukea6eqVFqqKU9E+ysAnVHaBP2oGP/e/GOW1c2BgfYKimwZ8aRjQMOOGsVL9QFTizsD992o5vIRZdFbiFB7/nRPYhh84ZjimcblsndHMoNtfdjdEdhxz8aJlSO+m7P54vQcrx+nOnkPIXxobzX5qotS2STVBdDHemXhl75xyZi2ziTtF4dRHEc2tpjroQwIbf1qNufwGKl/7mj5GHX2D0dEfQ7MZh6ypv4bUgqf/mnvNMF114wwNOCen+GTQF23VK5vsoX/hg3cTB+5Xx+z2MFmbRSY305PBVm3wva7y0NKESV6is9fkzWunC4tCGBvFX5PRdDQCk6idGG04catvYBWwmM11lYqolHM8hOrFq0O/ykMWEuUWyEBZyPFrMOdam4O6NfU2oGIVG7+xxfoHirSf6BTwnkE9YPu+mOVbo5AVqcqMlM3iu1JXL0vN8o3ZPRGDLaGm5gKeTCCFH5c9OnopixV3e+I+fa1aF+Cz1H6MCNIHTkivjOjtAXtGipbCoh8V/reC8U7xQk2w3l65MHFexDoywkpLF+3tkXKFwoHwD+Btsyz1FDs/PtwzidWK7YfQbz1UhFOilFJhF10Woa8J+EoR077ipLao+jCNKZ2zsozU7Zj1lgoliPqlQ3FdBuX17r2BnPnuQifAStGXjJxDDd9aLAInfQjk/qGPBiQPlrfS8lS0RRCMkwwEtarwgPLYbrKpadPipqK+HRfVoMTrZ5V2//qNpbCyohzJNTGSRkVN9+KE1y9zQIDYZUax9CyWcXgEV/KX1dbo/N2pd3cz6We3f2ggDZZ69QO10zVFy4RqozJmpD8tuYafyQTWCMfqCxZPv9SKb2E22+XBIRUvrAgHihqwPXChxV3kdf3qasBD51WS2011Lv1XR/Sk7IrS4D1Jxc6ez31f58L9zhQVvnZqgl/2yiC3Y976XwJ2BnIgiLZvb+zsDm3Z0RemMTE8IaU972UCSxeQLVvzj93sC1+a0iCb760BTrQYs59Tu4gb8H3djQP/Sj6y8RAcngHKKKFOJ8qU1z/N5gnO6NACeh19KITOmC+9I4euULkGyEkWuDZwUKwEDf/4JJ4e/tQDz6qemmXu4m9Pxz8zQfzS7E501tWl4wCqy9MiLbvBZKQpzETWASC+rAviEPSW4EZ04/74g5epDHJHidmpBRgN2SRgDw3S9bjjecdN2rpbluATEJ/D822S9YTbgX2WmMWJv+QDqNyZw6u4e69xKXzUb8wV61VTo42cnvg8aTwLKRFAGqmNZ7kjgd0ZDnH9Zq4BO8Lp+nxvCiC5i1VnBPeI8aNvbGFGVTVCaBILWjuYrZ10+2j0CvL7luTLiTvuKfX52KY8kXzj1hMT+/Ld00/ioGghPEWjG9q42j2TH9r4V0hVFBGehE0UGqbQw7B82YH7hCxjVh2uTecnMuXSgFXwzMhcWOYvcZWLegzd3DedA2oUpZDnZwe2cROWIbnNan/dikLZ+ylGyxksoiEya4YUcvSmu4n+F/patvdDH2a/yggU5+q03raRW4UXo+r0edRDBr2dYswgQG6agKT3RA45EcTBVJvM/vuL9ed3qTvJHqz833K3GQu6gn4DRyZj1t+gnvKxbGJLYuwDFNFQimYLJxd4Uq5M958n4Kn248FF/6sNKXHgJ5dTyBh9E+R/OIocxazHDshpfJ7ZzLyPwR+9e21Bx7c+hdt1e5luNbMCnZ6X/o8fYNQbIUf+J3krFe3y1n03DP2pJ/nJVrpPdmLFoYO6nGnA4/6PyRzW5aOP7jo9bnU1X3bHeY6kwA92urcoDZCJ/XjBX17N64mNKbh5wm7joE04fBhiAlVZ1x0GhQazZcjPr5BZtMDoFjzIqa9LiXWBIj9L6XnwG85doFVB2p7hBL/UTCaDxDJGmD2i6m8+uPmK5mOWvuWJ1jPjsob+s12Z36xyqF9W6nqX4rlwBDIx4F2BRmYAGy/vr+HQKgGTl/ypUYNoQOJ4nG8t7bx+EMMmllKtV3UjsIgqzJVSlav/2iU6xJFqNcw9DNpXTg5V6S8oVmNjUNvRufwgJz3O4sk73n216bsmtUh/vmZBeMxhxPJ8gD1RE31UghalEUEp8D8TPynU1eyx2ATzydjpkJ0pVoKjvyFFqheOAwhGvV0ME51M5dAxGYjC8wYqh1LpXu8u9X8T6IHtOU9I3O2w1ocn8CARZV+i3Glr0X5R5rRzgJD7OpK2C8QN1eY27EGqKSolmm+RjR/fteJl8BD+tVRjqpykPwgoekLddqWpbCSO5yvG2lb9pBXTC3pz99aI+1/vGp5yTOw5XB9grX2/AgaPZG1gcEVyZdOUefUW4xtk33eTpkSyiU+7keA2E8wsyk1hq8rjwvdbmBvm0kFtrkMgBoNvZwPsOld7mEpda35Uwut7DknIGAYnx3A6OnHgq0nqjxGZ49fz03GMLLtPjaES18CKfVy23IJdyznGhSxRKNy0ti7ogJ60EEn7OW6ZrQqXHG6tR/ZY4oeZGKtjsscJEt8Byvtt2wDOli43QaTa63MxEodjQAqmtZbA0bfsFSEUQedqdH8yNC1mE1V2nV3BtNcvEqKFHSxuWIBc8JGws5kg2ObcqiFeT3QTVL6iGNFuPwGPqrKXkt2Pi6jKyV5cCGh7TM7EyAoTAI1Hwp5KxyWmCIGGmIgWbAgejER/29jKy+A4dZEVGCdXDzLFt5DH4r9pdXzlhdWnylJfKcFBMrousRxE+LYXCFbn5GU2aMKp1//shlm1vGOyQbOX39k3VP9HdY01KMx5dtM/Y3iXOtUeWWjqgKgpl6H4n1SiCZETbDirwuCqT6pxWxelMuqOQVnnUZaelDX/O3M0wSbVQ9VPgF0V9iJs3prqA6wtaJeyAgAHfH9jvNFsgpRqunk2d+28SwJFWsU2VmmgslgBv8mp1QWVm4W9+3yVDkO6Hxs/evsInXBlQplh412XQtoOcOwmYDroOKspaZEJdnzdeB+0SYCqU4crWAstnikJC46vkeentRpglJzosTStqX1UUcr3aHLFO3D+pHrbLa6XCru4s2hARrkfPK7PWRMRXMnshOEDs7mekzwvOAbpUxp83ROqG5Le0YGZsPwfqAyk2S4cVunzgKXkFbou3qBiQdcBPqibV8XKrzAOcDowBDNm9Z4TTXYTYrXSQy8WK69kIFCmnJQ/hPXKnwSel/M8PyutuSg7pFdpYrdI+hzTSGyDJHCpAoQXksfMjPRjm3qLc306vg5g4fmge1DDlpjDtIarwNKZSa/o8KS0kQiBrnDYZ0a7zt11AAoMtNPXrkY4YjZX9RdXeK7m+sn1Logk14dlLEVUt8IMILLkgV0zGZFFQD2fsJtgTX0BqayOkBgr7R4Deih45+Qlr717GOoWwTP6PEktPbW75hWR00vXo4bQiWMfVLjWiQMduZZT8tWe7/ghMcw6KIlzt8odebzx0QrWaoTZqidQGOaK2DumLHfUAUh/7j4HzZCSthqdFOYNZO5HK68QA4qOHVQReFkwkGZeT4+3mhF04N2sB78Z7pcDGj9TIBKSz2s8dv3gwhYi542HeBiro5kEMiXR7UmQIuStiwDcW3IQRkizjyV9izTJYt9+Ki609vV0tZFufLGGmoP+NaEBSCSSB7wgtbAWy905/zmSJCwZrujkJM9we4061z4jdzKgwHoNfQ/1oCbAnAqvESrej9B+LKqJyoAgBoaLVuu/BEYn/IZY0jKkD95W/khK9rbhfCTzLkjtXpmQGrt4ruZpNtz6/Jxeu7SgrSuJkmWU2UVEwDuvYvMTzyB8vbv8oAj2eOq4nojPDuEEuwNHM110C6OnrzyW+jpv/iTRxqA2zAe7DXogByDfyFp6fTCS8KTuRSYpSX3Zko84OpeFx9LODnOnop7hla3gJ/eIRWOG9CrcZk+dMGJOrBdgpeAlPLT4NA1l3nPV0A3pXVyqVQC+7aukLGutCRMr9RTHqbx7Xo8DlBO3oQXEZx7lRiDlZw0fD3VMrI6uqTzIDtM8B2s8LNqq8Lhnt7wny731Yg6+9bwnL4t4OLvJeqcrGZUqrLQagyMjb6uOBR7+ahVETvP23u1r3M3g2B8dSVJkoPDtNonpHudvCseOKlfErIj1pfxS+1bHfGSE+RBYBumB61sbWMbUQ1hVU8aNPwHDdeWuWHV/SQWlogLkmHvAcUzeKEMN3XxsRrd8m8QL+tXh0B6y9ELjLLhkE33LYVU9UaqT7Urw2h6crAvVloXGV/kbtq1gO0u5aIsmlAAC5BLzWakTLhJwywx7G+YmPi7Ko/3eNCXBKZCQ2l/W6aJKWVu4ybMadBm+6WBQ3fl6Mi0hQacNK9/bF1ZWQT+nV0s5t65K/k3clnBjWSWx8oIPiIIM9t48LCa4vH0nODC5qQMJnRt0J4P4ldu4JjVMwHbrdGWvSJhZsg5i9CBlsRnGrYDT+Fwq0LfDlXfeIlvQtBBmP1IoWLWNbIKi1id4gsFaKqhH8GyKfRcuPY1OwmC4DaAOJY3TDQu9K5ZJuFuz2AxIO2owDVeNv2QUkp0vL4I7rqJXOFIX3ze4T5RuDCthIYnIauraHkMM6t/a/eMdWM6PEyTUpQAPg7Qd89plG5Lo7jWVyje8nVLi6b/jTek1yj25SwYsCLiTcUSyIhJpmCXDDDfDTdScm38caxrUnZ4DrSOsWL7Z+F1xBUveDM0P51AEq+jshn5xr8f9LFmL6H7lUBrVVIWI2raAge9HBj4RvyL15JQe1oIGThTAnGM+TwTsw3P2rIlWOg1JKJbyQW8dUQbcdjC0AStX/ziFYtVbAOCexT43AVp87mjS+Y9psYHCRv8wMaXmN3DV2bu+TGalOX8paUXtxaD51u+ksclzQk4pxXD8ooIor7mUVrXI1kjLrraZvEqNa26fdewPvncJDartY0MTNAdsa4a7+5zv81/iFVtPkwmqB234T1V/kt+MYFhmxEJtOE1pcatUx/Ngs3wWuECSs6mT36mL4JNHvxM1ccahMwb6B1ICsMFK76nHbQ3ZHVvAdNxLGnbBiZ5ypaBv1wSUQVjyvQmYVpCDGU5oAXcTiAWZeDtCMMafVtJsp+Ajnal2Xb7gej4GTkGJfQhdFZlgncNEWiaEzDB3bajIldWbNvWMBACUZjqE+Gg3zJX66p+RVSyXTYJ9Gqbfe73nDud+Ks7XAils8zOi6eNaGin1re0bH4TgYJDpOmoml3t3qs24hTIExgkDbDE3HpEPNGCeuawghettE6Ugph9iTwB3hbGO2OzjLC2ozX8eAZ+TVFgx+cP0gGwXoXijQxOJ+aczchxOHa2APD7nUAifdK/RwUUCXqaHxriE6NP5sB0C6gc6++bw5Lf/85hFpQIri20U+UjA7J833V+vSIGGRMpHy9JlVgKDN6u0BB01OSy4VRnSL0pYpW7H0Pkq0eyK7mnoQEGLJ/9EUV963tAhVR/m/oZztzs0WHf4s7Y2hFr/HWQUhSFcmMYaNytiZ5y0pHpHC80fPjqv5/32ajrktSZEXdGxkB+h+B2AdKYlJo710HuiYiQzo6EaELe9FpPsVfVyQyxGmemM404VYpHm3ZOZ8aUxc3Gdwl5KfMxhG7VRF8TTUcd2m17qvV+vDgCQRlUgKzXe06jJCnoID03ef6lWgzKALSoo7pj/Y9rsSeXUe3aB+p8cq62RVK7KDQVxCBlMph7Evg47mNUvfviTcrIN8kVisGZ7bSyV+3GA88yvkPi/XAy6MWgQFCLWb5iGvlmiTQpct21zd8vJMbCgZnzFv3HwTvaYYLyqe748kdD1Dgz2or4M8aH5Vw1nUgtKRizHPSBgMaJn/U4kgxamNx8i4y/7HBSGfTEFutKi/wqUb3biUGPcf4saimwyccRgrAsOV1xQtlKgNLVwuCaDf+oN45iFBBPmT6ZkAMa/UjsJ7ZaeCTDlL59Te1lCiMeqxwc/hGIfxve3QQrz8YV3L39JLnoMY1KzBi/DRzMTNKjolt5fHttiobcpzqt1a2kCtTj3KnUJ+4wJ0fsE03UcQLyRGDzcjxyNhS9pZP8NKUUMoG9lmRH0xiRNr4dn/s9v5L+DVpABKr/Srr1eH8pFa9Upod/HXwqcF8Ho0cKmPMblKssXeOzfvwdQHrfL7UTk7bmGqarBBkMthMQ48GeAoUomrVzq5/ZFsBmCs75uxdNPUou0ER2Y2JmuQe+FsJ6H0Q/8KGh4My+9jiaIwdm2N1nNq2nMmEZ43UGcdDyLtCxQ1r+25r38dL8jH0dQvC8goRJURjnGIXegkprPlwADpP5rWq14K2ie3pk0tjgoeey8tLo5NVJdogw9mkB5j6EdgW+x7nK9uSK6ymwPjKLFCkuO1WWI6i+LWefQ+egZw949UBUv7IENHA+mxsHGsiHcM/I5dwjx9RWFylL7E17RxiJaD3yYYSIzzlRkKI1j8ofmUMlg52juUaj4KiKCoC7XWOY2HAXqW6YSjrHidMzGvhxfNaF9p4WKFyTK40QJYsDtG++jSFaeUICPEUEF0ijDdnZmKzU24+9Ir7exN02o+CJKZl/Q+VGUMK98hvtmtukaSPrggS1yhAVBimJkS/PkIKzwTRrAaDsR0aaIzZffqEPs1IjK1YTd+lNSZM+y8aP35kYbL6FYJbDBzdTn01Hv6Pm8vtF8e42oohMMtxP6ENqTnV7M65UzNUv9Pb5ZWcrVKK9zsTkw/sRagNYwOdbnxRJEmOjD0gVXnm2dHcvVaXE6VLeL86t7KniG4IuEBMBvk1D9cHMSCUrz6UaUaM/BpBIo4sjhFDpFyQ8K5lBWOxwPAALHwOidXsKgd/WOALIcS9Do8JVhLusqKVKDqBFkhmF2OmzwpdSE5Gh3FFxGIbvwWFaOhk1iczx1OND/z1XrxpDoeiqYewtwBnYka7sgPddSViEtdFry1KDjXfbFIub6jLR47PUR4WRPp4uFcdN45ENvQ2GoEO976XhO4eCIK52DYH9SkBQEMHc28yehWAevtmShNl8qSSlT1DJfnNKF1Ghg+ixAB8AzTveCP9cdCd2Cc6ie6iGee//gFYZXVI8dDEjPPJr18Gh7se+MsNU7/HOiZgoE6f296huEAROwGW9szDTACsoUARHHpojMCFumlXC1IWAZStSOtTWrMlHl2LQOUih4M5fKc8puOpBvtdVY3PaeOpgWipkRl8PgsZYJx/QfmY0lKTZlQtkfTVbgkb1Qu+x9xmH3/eXk0+h5Na7tQboXH68DOQ8B3nSzbCafIoOeSq6ViP2oC3lTzFiIZjhzY2cfA5rYX/RXMEfRw2LW5YwiGNWjSl86lDLIRcYrmq0ew6cnBo6O99TzehMfg4hYCKcy3EcqQKupf4A5TkUT9tzwpddoQWOyElnBwoMkL2u5U9NwFZPMq1+l69xGJEQa1FgmU9fRwHqIRJ3GLTa5zy62QfrAuTcLWhwRcS0f9xuH5eCGyGO2q1I8PGD0HpaGohLN3AdHJMJff7Ye6E34y4cTcU48vkKftfbDACFza4rK3AAkwvqHI9ybwtoSma10gdwPI+P0e40DhYYBMsdTfZHWn8dp5BSaml34qBWUpmjp/G7pABtjAReqIE5Ljl74gfNWWeN4kLy83Rqzlt7flbOAzw8AVe8CucycpYlDLnTRVIH6iSPuhcEGNyJu4J37T0MmDaNP1wpy0RdzbPKwHfEDO2+Fexe1ln56R93Adc37NSXcB0/q9JlG/rpDl207b7Rurf9GpUEs3/2dlAkH+5K2505jmHk27lqIuj5EloJunirFP0d3nWyVCVFIw//6iB5+UcKUJQxg05ZLEGSu8OBOJ3jzMX8fWOBnOKfEHLWQ6QNHs6wtH6AYKYaFyJxBXA86dlDMlR8yXRA7jzySJoEBPC+dA6Sd5g9bfjzKrPzD0dGaFrAEL/Dbkz0K/QadbXCrbfHPcCENZLOWFQutxVLHif70FzI91hK2SD581X7qTabGdnYiDaYbBZz9akgFIyJuBy9R2/abstqCImdkb1LczqCT8Dj8cLtK+e1eSFqqRwxXfhvf85pSZILr/ri4aircCtTh8vELw4G0fmtdWxJD1hCz0GFgUYQS+tzHVPWj4nbFtLFviF7szQDhI+jgVQmMGuhGDJI4UDqualBGcwXwYLfNvHiC/z4unkzvOb13ugtgdGDnKqi84AW2bFRwNwJhIAJC/glz+jNoVPdfoy67zr53VuhraSrfuEl8Ap4aEZ0r352B1RzyQAV8fBjlevpLtFUFKok+dZ+jBlmHMKSd+NXejNjzCLWci99sZLKrjXvrev2wxCzJQDCEvmbPLE9bWekSgRHcYp4YAdFR5/cNSI26AHOTFs7Ll4Jj/BGnpRmEJ30gDU3JNuh3Shuj8LCfvbRLcarZxIUaaL7phxEIiUBWPLw6TGxPGCy51NdHg8WBSR69O1fd2ZWeYig54Khy5mfjUcHp7o6FN8Zj4Ix3jjFzVP0rZIn9dATScN96Z/wyebRrBGuOgnSrcUAlsZzrNicxV3Nf9ItWwZX0nu9ilEFXYXwyvuaxyUhsy41DLe57VBKz0oGrhan347MPU/qjC4RwUGUX6GXF633kO866TO5QMFtCWKOATvrvKe734MlJzqfJUZxYd4S6g/GUheyhikhbPU+xoIE9Q4zd0dm7ZUQtrRNCgXeG3DS878D3NEN5PNxDO35Z4XEyN498+dyX59uelE+OY2NYkqFQY1E7xrcGEePJetnpFQZ/cgoDCQAGtsIF5ROstPivKlgDMzcYzLO0Vqy5DeHv78RO49r3tZYa4g16y8q+5GS8s4JcQGR5JoL4+y8Cseuch6ZVIMi91C0/u3OXkP77uSim1d8SMmUv5863PeM5U7vWUaA6taRUOjAJD8Nf8d8Elp/m+Z3yMyVIaZAmufA1vE/K39OS5AOM+eBmHoWECWVx3zA12MBQQVQQqoV3O9iCtBDj510TPRcJJk1gUOdc62UusvStvBi+dgTYVbyZrCCi2LIT9Eq28BHdKQS6sNz5yTRap+YrTaPTviIYDJfhs7TqgzVwgoiBDpVMruY6ZFlJSeKv1q5y2qbvjYG26kOpKW4y4axe0DZx7VSFpqdSZ2OCX1Lvi4347x88YqGZ9jFIpZBpwZUxR3Iudfq11P8xkmG45+X7HzDJVm81N3/YtFrl8Igvj9K+Py5gk5Ldj/9PBe2gj6CLD8cBarvLW2C7/nEvqEAlYbZsfMUlAX9PZo4SOR5f/81MFGO1RV03KUZne/+0oicdvmcJ5tIo4rj9B3rk+FcLQUnoOCrsmE5O0JtHmHn7wwJEpEOhkzbxMf8Mr2fZm3vHCTun3lTv0SwIJn/V37mrb3sQnW5nH2HAKV+9I9N4XZODR0aSpb2EoS8fmRemWCYwqWMBYBUFtHtnury21e0sP17c0U33BSzH1MFl5xMN2iAUQ1tUbSXvNxef++O3F3L3xTRBfpovmKxqy9eVpew6kvLsxmYS80Q8z4OavOrf8t1j9v6xXTkARaDLvFOxAtV9v+kxe4gC2WYyzxawcD+6qDh6CWbEDIGkMGF4JtpXZAy511fGuJmVCK/qbhS6JQM0H9TgXpwi62IuGWiouvzNC9LSzfxUWiIwV13aAY0tB53trYBx+4te2/W9ErvE5aAXrTBU8TD2NhgceVaBfknNCfH7YOin9lrCdHSOwJdVNoJVIHDh9i9YCTP4ItgnMcQwU36uMbav0MoXdYbSss9eaigl235JS+MUSsRaM30xqgH/1zy1/J64BBfC4mDFjp+zeQLFslKyiD3qitWQj2LAb6w14L3jHLLKYG29fttvhJcZGQ77nXu2v5xy6aPr51zB0yAIUI0HYlOD+ekqsab6DHi7aEabncAFTNDycaq3xoVxwopain4IEl2uMxNAHwm3VwKWjHrxGG0YOTV1poY6QSbAl9+Uu6WrJ+cRxIZIr3wt4Z8hwWIT6Zdm79kInVIR7MgvhxN5EFp0P9uclBN1/jsCR3gX3fzVUfLr/VHiB6LZ2ajV0nyZtSN9CzfKLLlkmHsUr8hv1/fizlsKj/3peIqNNjR+F5d1HVSlNhCCO/LM9BRIlxwQTA7BMdtcVoRxxITkuiy2lF2e+529E5AF9KFp95RihPOpsSwrqObFeSDHAn3pYnBn3k6GQsAkEl/b6v1levLInAgzHhmHXDFp2ZJHz1/LB/1JnB+pD/6sbmSgsCWE6UoRrQDCkV8k5NcjWO0jdob/3cZorOePShd7Iw32pJ9CfKUt/tia40nKcWFTSMVfdCSGj016RJGeqgPNY9oYOmXXTXLoMf6EbfUkkWHkhp23J2OEPb2kfwwlQVEsyaE+ZI6bqEB20uXcdyKkf8RK5Wav35UlWM49lVC/1ZfDhAhRE6wCI8acezh5HY5uiYjepOUsL+8e3TpizA3puUREeIo46a0ikXRAy1/XpP3PuW14/Xb2H5ZSzum7c3oSGswTVXA5m744DzjPVyJAHNbMnYQ9haqFmHPpWbn8ww+Hcc2lqS95zutv0b/TyE2f5VWzbuqoKR6DWvFWXnilH2kRHuN2ZEcKNqcEbzrSp+lvvXPnkH2toUYAoKhUpRr3i2Kt8QkPRRzj9nIMH7AITbyLvnsCAFHBultw8iJEWxe6Y0Eyy3dwhMnryR1ZDJJEbTFnZCjVo8eFiV+mIzDTmWX7KH+oyk63L5kx21gkRJpB/ZICZqaqEmfgRiPXybDN4Y2cxm5d9p5+HklgLgneFJe2RoAIV0ZO6I2RTNlu7X+CAK97X2mu6GUmJTCU9XebKd4mqNgSFF6YVvhrMO22Da3MFEo4FozQ/HrMSt1Wnk6gocPQNjZYQG/B9adqTxNyFX8kLElmlbQRcL1GR6/8ZC/14LG4EJNi8Hy17kJRb8a6Gw5WEhGoIn7GlgHqf7hi5m1AoBh182/2KS7pEIghGTCLrwZeaEaL+MQ13Gnp9AGDFDQRL+MAJnIXCWVor3MsTZ6yjtwcBtUNudgLM7hNrgJbgKooVrA2VrMkBDGdRsTbhdZq8YYdp89WIldTvKcmfJJfmj/eS/gD5UFX80VIzzy4/9/DhnBNWLyyXjq1l0oX2lMLWJEn8feegSHH9hhxp8QKHHYDsELaEXW9udXBH65vCSUU9JfpAuiOVnQwAsmNLoNCpd2fJBbZTNvIgLEmj7VH0YaPcw7YC6UoMQdlhbbxVvpFLfUbPp3wAYdzSn3T4jtwHWjFTc/CEln8yMSy5WVpcxHOsZeAKcR7PQvk2tqIaruZEic6VBnWnbhWxP+C9gnJgu8avYtd2Y1OeF1tOgTWH1j9OPQXu3Zh+D8K8SPi5IXiS41eqkMeoV1WLCCV+CO4iI+ORv6TBT/OsQIY5eZwrMGW1QAANToCsSU0NUMCmsdztuYeNDw1JCGAk/vAT0TOPyELzCkwk646/tYm7AVMwWQ9yQ6WaWA1x4A2kHLguaZCJmU5+vpNCWWc6Dr5pCyxqxCHGY5VTmiio3Hv5E4oKmqer+AbShbNb6P9wwo12X/M7R/7xFkehg8POfisbVWrn364u8FwAhiwgLnedkPyDzSZQ16upiWWe8/ngxHpmE//xa7FN5iop9372ULDeN9EYW1orSwwohmcWAcCx33ScyOAnj/dR40txNI++htveHiQWKCURNwynR+yP3nlWE9VaTwXa20pOccKGmPp3bUUNsjmhouA1JvlfWrT4kmQ/g6WD8YtVFKMFDXnhiChP48ti43kmxNqXPrjQcPFtxBlSs94UNnL2FfgnM/+NXyTUi6hdgtI6/N+bMgZB+oZfESb+KCxWdX1mng2rJqSPVMPkUaYzVtqHteakQemJLI2iVAky/JBzmmGglHccqKMzZrDqueZqUrPuiSOPE0VXVnOjnXuN3jfr3CZtRAfPizyyibptQAHnBry4r++4x76i6oo1JAlu4VJ5JJn0AlaugRapP/LrD5tB/vJy5LOGq9UMlpNRWa891QdkmU4OjfTvUVuAK64cG1wdTUBgahkq2dapOX2IJ6d8atXlIP7dXZ3GFJ2MRAvcui5hiC+8CCHy+lonHUtvxcY4hAIG4NHRuzB5RWJbJv32pyZxDCFz5tIWuUTOfC1lxAEXkSmQys3ODDeKv9Iw/8A27xYFBT1otJxfZnMtqrK7VwQX363OruFj5GViw5w3n9hwB48U1Hqul85NGJu0QGItr10aBPjlRrHfqPSSw80Z8ZmRlJydits9uaKZm0ZTzNEMBv5dzQ+lyGqdBHig4OSCrvXRqbljqWIZ5P83s1o1khoPnJrY211seVBOVmeTx5HwnpqVU4WdGikibsWmsS0UYldSj7oScutd00hZio1tyIFqAFD8hXlhy3Wg3s1z4KLF0Tm+DOqiuOrouGMKoV4vE1a+25bov+LxvpYuJw5KUvicyG/1mjneU5OPepQeuh/f3Yt2uKohzqSwHD4a8JdqByEFHRemVbdjQzgBo1/qcZfl4GgFjFR8u8FacLxchqQyW4EkhrU6rXraBQaPENiR9yb0kdE+l1JH3ltPShHmREgfhFXMcJw6+u6ORRVovCYFjNKTyCNWmD1gZUR40Q7V2KPAOYlgRVxwvtacMmUrO+8hXnBHtSElrKBH+Nko4n8hjO8mNNeC+42InuS9a8j86qyDOr9+rb7t7PQuC7oVM/kA10yMzJImOT5hQARYZWD5+F7IYbmLwCiSe3XBBB5XlY/OWkx/WOmgg0uoIA7jRKQFqUk9KS4DIPLwq+eFoAjmFvg8XOPuMOF9iLOVN++vijOtCEteb4Pd7Ckdrw+Ha0gyUKBQXoJ5j0fKlWc8P6GGygWUXtEHfQaVwn4ANuRMc6ZGnIa7JarMVq3TncJEJDuuMsd7v97az6WLVCG9rcU7AIFdaZgSaBO2347M6KZWRwEWXuJ0g29e52E31QYKpVwpcwsuaYoRPd+M24WT06h4SEeb45U9qAxJhvW8EFxDoo/XgPWyHX2nXy4Go+cwu7pwuQMEMTlM7xrQk61vBc4yjoJgqspTgJbFfvVSrhSmDZsyVFyl/DLs1DwRqIJ1/GsV7Mq8+JEiX/yOnW7X/BxvJzbT3JhWVG3ItSmLhzKMmdkQOpekDnacbDEBe13efOD+sOEKS/INLMwxHx9/6Q/ZudPv8XdhLSR2ris5DUnArLWWENf0QVxMwfx1a8sdJiLBumF7b8sTTS6GGpR3/LR9+v2mz/sV3J+FXhLzez2Q7tEm6X5Rx+cxP1i0vDVK8Be1b/9homfSLosgO+R5CucxVAq2+HOjcCYaFlf2ckhs+1vSnCRHjCGffo321wWklYZ7UbOJ0hLIHX3jIliWvFAh7cTydqAZMhRDL6RrhveTF7Lv51vG1NgYgU8zbLrsQKgr9OFvoHPcEeSUASNX/vCoICbxMX07A+DT7E4XZBha2uGuogKH5wxhXFbysAqWJ9SpQR3zTDKAEOnPorO1GuXD+XfWGVjHzdZDFUN7TjrxLPZEXTHe3o1bdvuHR2LmDSl7uiEr96XfgAh3DzPkfzK7SHMZbNDGQw7n4hFeWZnOERfWYRU982wNNobnp0uLvUpVseHJObu5JZ17H60wPfOxFw3lto0uo8jT0WB/LMJ5oDMFZch0q8Qnzlc3+cUjtJEv9K5+trIrFLY6oOvUyZl7nX7FfV1WlwjF0mt5iFKjZgpC0tOj04FhClBrCbz5xuAXlCOuhmA/ZxDeX+nX5UEXOe6AAAAAAKn08vsfSbcAXVsTGnzzDRALAKRc5lp0RfebCpTkT96PoAbqbG3kV7Ke3GKLnKH7SIgVAymnggfS8nYhWbqmvcPRGEx4jeKicfOyYJqW2JbovWyFxGNjLNyQ88EtEXpDu9gDA6DD4LI31A01+BrZYDycGb/Fp4qQOGWoqrXup93Z4l/1UnbOkTC/9j5vw7cVSu+wSKpFgKWhaIKdCupUdCOfmRX6yd8GC24f6saVP9VsHLamwU7keklklV4wa+Ja12SqahYJYAy2HwrbVTpPsEV5+iFTrfM8yUes9JscC2+LdjF7GqGPmtuG/kG15PiPHOrRRZrMW2pCEPdbu/VeLSr1+boBmq/zdvaBmvM0sl3yCs0AbIEAqaJMh/3D3nGVSubfvdP4YHOGzL7ZsxXtInWUSMInT8fRw02K8WAbP5Vv11/g7BLesmuTqhW3CoVPGJrIJWUO09ml4CvsTRNV8dHRFyCLYN3muwTpScFaKmdgIDO218akbNbCwRM3YjPEdmpfL8tviyVxNQeLFWLoSlnhkkiVWduW9Yo6ag+ICK2GYPlML9+GYDDBfd3oY4gMUoBA46pud//JIi5MC8O7UNl3qnkfTMQRVxbSdODUZqVlfmb4PxiCgeH70mRRc+P0zKpDc+zNYyZYSHPH/9Z30iu4a9XTA3RWN5tNmaHDiH+354lEodijfS7vsvJZRDl5a9itqsIPg76oIkq7tN1H2FJvvxN9ppYFQ6Vdi1+N1mNTZLqJC47NB9mtkncJjC2zzpoNWuuhuDkpZvwtKeh32srJAQYQjQEXNAl+SPz3MhLsAVXF4UkD4bnSv9A9TrJP+lI6F+p5Uis15Rr2ae3aPcHThaZBTA223QcWG2T2FHhrNxY8gFqXpJsA7oQSjH4yiHtVmmHf9a537X5ViZSEzelpGRrX6N+eldEXUlJWCo/y85qxfETcRYco+ZqTXtBAfqOiWH9DRgLIIPAo5rNLSsy0pLqN/NYK6/XUaZx9lui0o9MUOzRHerYkzwVD1+jd3i0p86COe+zKjP8WxgqITtpdQ8y7JVQ/ujKXoYUXrxBCPVVgXy2c+MqSbpZqbOWms3X7uNYwNHdszeJ1eZW6XT36Kzk7Lc4Z3bhwe45fvcfEm6NVg5IB9TUVQ9UV6PPl62234R2gMZlNjZe9bedDOhVHuBEs/5GnMhvGlVrlL8oVBquoPjw6VUq4acZsbAg1FYhOl1etIdFnqEhWZS6eRYxe5I8aAku0lT6VzgXSpmDGx3+4iJHi/88+lL2LKI/ttqJ5ACDWW533QY9K8RIVgCZaEEbNL8l431R+4QyM0aVcHZw/HHKXqTFKMs3bWhcgfWNYPAbf7Pn8MT+tFuUplHdkk+4ACmByVF0xmmeR+rOAzaaZ/hdqOx0/P8oZIHEH4U7AYsLjb5rgl1L7sLsveU9vXJ/yxojRLYixqhoDRt94sLHzaUHMxC8itH9SOYnPCpdRXzyYmOGvJcfI4aTrIlSYx7/liLy8z/nrD3WPHTM6KmVhf+HZzMszT1l3shG9ixkVKlim/q2TFRzGbIy7EyprUPGwKo6DkrSKcHKhTCSszIca6kkaijU6Cv1dMqnMusGkzQCLpLVBxWKGHRdZUkQCOpWi1WDxw2foZxjlJTl3rSFiu6LyP45zgaZdpo6SV6eDm7gJKpRANYCQm3++UQehaUDBfKQsDEKtmBaoYiApmz95lgZ9Yb7BHK+UTg8iXxHQMJZU1QKPl4gLwYtsfgk2fOhYcXI5WRwYsD4Qh2P3npMMxAK9QgjBgAbSHPotlv+lJ6uvmh60WH+3XoqD7GevW032jsn7wDwlN/yvBvPDrE4sh0kELn/oVq41frrLHpx9FERvyHxvcSPAcADd7+Zc5Md7G1hBB1LMAU6hi0VhvP2ZQZ1BrnQ2muB1Pn8VDo8d5HraAcAAAAAAAAZ18nkXScwkCsJRxCU0zc/GS0M0DJHbrlQWKyGYQxIX5Pr5Ey31tuU7Y12Gt9eDmvTRZS76Dp/HMOPMGvI7M+aagv0e2pS97q7lSM3x09kMgIo7458SM0LHLQVYQ9uExGQ5d7KOzfIzPm0kHzcxHftAQfmDZ7vNVDIUgGwXb+IBijR7D3JKiv2JuSzFt9vqe4f01Af7A6r42ShQ6C9bhAdZBh0p8fvYl73xdCSrvsz+f1ag62Ds3RgvciVPWI3qxyW23JVxPAGF9NoXMe6Z4zerwRYrqRCEDfrn8BV+M3lQV1JnxNT+NcZOdKAzf7UgsIuReRqhH6l5GBYob+THoA5wo5rBqs4VQBLiXqC7ooH7S3KGiJpCqWtlLenOe0oCJF5Zq4ux2Ywmg7RxzZFAF9ANcVojlnzCSOFs0dclcwOpTL+Yq9NmD2bw12Q5Wk6mxhfduRCHziuV/4OrElWECWuzqJwJ1CNoFAGUv8fReF7FvJ/t7httBwK2B1DRie3FXtO40XQ1DrVH+lKA6yi76AekNELtupFjvJ2WaLCeA1n3r6bwUQD1G9T0wsCWYYhgmVnvCDWsFjjV/bR8XhusuZw6z5ExBCUIv8PkJMN5/y+hkEXFoGu2x07uOZDB5vgj7XhrBgHWs7Ibj8T/WWuUz9bvxfOGaQafafx2vDyeAX3FWYTwlPPiEpnOKpKh8ukgZs1VdkPXUYfnsi0+AkNiFHjF13K7u8vSEtfbxRZDVVXiB0R4CyDRMC5AGL9k59zb7Db77OXGtwxs5/IktLcdqTVhqbgVZnINyznKmKFMFFls525xi8jMV5M3KZE0pDU/C2pvwFI8PWppUmHtLM7v+DrPJ/49VEvV9jWcPgoC4623KrTvecnsdYXujN8evBeY1+p1yz4YDVIGzUva6Z+XkkI4te8gcQ6LmZCQt7RTf9UtSz2eFF2If0oTTpssixe291V8+RcTevyXeDXe/XVRxCxwEmUZpCoQSHvn+nVc42eruIgY8IKgO2zT3of+maYRU7M/LCQ/lHTTzpnYwMgcI8DV9r0MdLbdIhztuZl8Z6JoqionHnf8AA5GiMOdsKsy77fOiSbptx0I5EfL6XSbJ2pul3lNv8QrrMh7teoEU79EkvRAyiiyRt4qtPyCWZ8v57Lk4O/c/2tvM9Gl+kbvSqwwMWxcmcBr1eBf/s1LFluPrwx1aNWS1me4Z+DLHMRxcu/uAV4iXQ9Y/QYJDR17JIf1dYGFblCrV+7xNCS+ZOIU3LWpiwEGjY4iv4IEK/V7n1UAk3sR+4ZJrDUiCCXzTXqCfxml0h6dfufeql8EjuGNemJhxvuG+/6G+8nKz0h1eKuTfUcEdDdx2Hge+bnvBVWW9fr8OV4IogZ9psU2d2z70e0LzR3Y6dhH21eqArf3WctGvxXxvrkf3aJfD+j2cyN5rItea5Un4koymDiadAqVf0tQRojsF+5sVV03aXNi02DXvHWTghMhVIOQe8r/Uk+P3MD3uDszGgXnnGfJvfq+9ErAhVKV8yhzTeekT+XD6PtnwEz/48MAQ4dhCyKiX925TmkLJN8JcDI5Uzc1m0SBC4ZH1sDRmFC9LU0cq4stUzRvlAJm1kq+oowoyY5isGUKtKXz8WkuU5XtXG/WJt9F9kRoL5+UOtjIYpLKqbPZl9O/st52p1ZFuZYXUkwDp5WBCbsSTw22iXinTn71MqHGz1hXxsO/PhieXHviFiNvwLK0t52Be9uKumHrBqpE3Zj8c4vT4k5QI2WT61XQZ7re8MPNPcoUONMJ5NSz6bXY0DBjjuNl5yT92miPeFUVz57mAwEaOY6SMEflnhjAOUFodbpeWhpdZMTnuAmWauKI1VYiMyXQzK59cb2v74+u4BCc6hm3O07t5bGpvbBI6P/u2KPDCSsMdRBIOV0Sa+eAhMIEF37U1Y6ZdnA4J5n+WJWv2GvQ1Ot4v6zrd5mf/K8ZlhXCLmbPH1dLKnX41Dbf479xkKoQ1r6z3gK/UuM18pouLW1nxNzaHP/M7m98w+WczRFGfSQLanN6OdUzewJKQF+mmJZBeEm3rLCOpAn2IuoeT4u3gGCd9AZnV4rHwEjkacJeiGoGDSv3TIpvbRqVVcBm5Z+6qEeyCiPIiSsmQroVAVu3qGur5qE7EJ7kxhrmG+ck/KeVA5ErrVfjW0dITagXQBElOO4mDjecmKzx2gHAqx3kmiFmAEdY0Y8CA4ba+KAW0h5S0pSh5c/QcWrvByrJ8g4D2PTkn3AMcnQLliwrhQwQF/umPJ4Vzy+66Gd9kXttccsAKDNQS2RueqhT6E1vC8DPudSw7SnS2KujumRmNjKiJ7M1Gfrsn1cVdIl6Mx/g5U/3/4lbfSlZzU7cYaTO964Br/qdPNmiLVto1cAYwTkvFdhU5yl+qgKEyTvgRveaOvL9kGAJx28ih8YFS2j5ke+QwJdGgxVT8Bkzsjn+KZ0jRZZNTySrFCc2794cohCpaeMYoGM9Bpw3A8V04Bkg4LKF38iveO77jClGEZ0h/rlcmT7QmKMTfwnemEz0MmYVV2jmoxA3w2g+OEiD2H6tgZLwwq0hW2AnAJ8AtcoZwfw6NJVGLl3CazI6FWFD2ciuKUbw5bDoqsu5W8lKK0k0XWsN0n0JrrvOoPSa6w/s2Ocaf2S6lyFKWzBlb0EjBkIBIMsdPocqZIMXahupG0fXMCOHW1dEv50+BZFi/WzlPVS3DZR02XYexobVwX/F6NDZpuqXnq+mJ088LHwhnxRLwANVbnnd6eSYNFDTjlTleREPgtxz6NP8EaDQ5XPFt/gTtyyj+Ma0644oW+m7kFv2z3j6dA4PyvEr1z4Uiu5t7t5wCwp/C4RKkEhVteNGM5NU8sOLJbLwctxRQAAAABSn0HaVBfPbltD5sn5B2N/84HRaOP1pg2pjGQHtqN6a3nqAVyzUhy3VGRCHyyZya8D6SGEJ8C4b13kjp19WtPEhSY3lYRCKf67jppBcuG9X3MjhvP2TvDyNVXQP5uNaBIc3Wqym4BqyRD+D21zVr6eKQHsfU602sVfDpy5ZxaCr7FcEOcCNh6ov/dIu8ARuXbtLSOOptyJe97YIsbklho/a78CeZ579wCUXVbvt+yQyK85JFjkzOFRIJAcHoLzwjAfjB+lo545gUbaJs8822N9C8krJPxD89vfBZCFfd05EHvwajCwivzNQHuFupGbelaeHw4oMF8n+KjNBF9mp/tVSyZBv8Ut5gbvF9Iz9RfltDRPvNh0WGpbfXnLbW7y+VPJIt3Fte5s+cq2cixci/XvUJL18JbovcKnYrgWyb6W+TS5bIJ0BIK7Odd62pCt5mfizh57CP66EFRqCa+0VhCQh1l01whpBg87yIbRcYGU1pP0ssSr4W+k2RTzA3UnB1kugnCcPTTq0upy8SNXo7k5cmObLeHdpbmk4R1DF115cUgbM3dNsNdgzCpLOx/hdjWQhg5157fnmWtOh8cVA1wrFuQGM+SAujQN5NpcbD9hKpw+dDA3DCuVli/NxcbM7omdRaKCZLZSjr/zH1u4YP0mNuOD0DHNRVbD/W367/sKjOdj2UnYXT5UuPytSDJNKaU3mN7OTAjBW8zU9OMxDTdg7NH1LxZjJNUkKpCoyyFkLqiaGbrH7CdnlRk2vesg1AN3I5O+1dIrhUN5Toluey7DuSRChuC/1WcqSe4aOhY6i2/kVyU3+V5kAYgDzb5c1qEz5CoR9oaqWiB+VMVF2GDmD5+dQRNpxmjRLvwIT6lybCDS43C6T5U5yhmvbZQ5bChJW7xE7tYZkiyAaM/rnB2cn9UCdBgAoKfYozq393ZwuB68aoJZKYiJH7KCSnGXUKOqUSHcF4Xx0H0lquSD76IVa1eo2jBoL8D5tqtwjG2rg5Ow7FyEeAlJ7kky0HmtOvqT5FfQLO0iM9x1JzHZcyMaCT7i3bW0MQMGv8MDHMYmqaLyoWXo1FPwIOynZQfPRtrAmaUwWpeP+/f8vo/UugATtdwoWQI0lAEBthMxX6QhT/T12mQvP/e+uX6OX7jvPbkZJe2upngHurtPW9DP8LY0zKUBHDxMvQNjYwhYoTxj/ldbNFlDLCuKOCNL0IBg2bE3T+cr4Xfx+he4ecMpI4nTv9x5DfNoZ9uLdp7AaAOa33NKK8w8m19H97fLOKlkb+xztxoGJYnU14HgnbvsYCkAABnRONyP6ZpoKSJKTBgehtSF5JEIp5YxZwlK7wuo2HW3gtjeQNDEDKjBT/y0Fu3dfY80PC5p72Qrwk+XiX8l8IwmpaK7dlmO7l1oZ/IJpPhkT03ceysVparzXhYn/NRBmyCJqf7rUXHcKHa4qvetciMNsf0zs6wJU1bFxiVh+HunfOrRvtiSHJ+fDNeg3Kl+uyamfvQ+wk8zypOdBd+2jX5BTXW1AcRgngjP4p/sNf5UcAcJunq7TJchjtlaHnVid6Rfz7OkEvQP8Y/RWDF/7+34AjLqgG2yEQH+mdu1hAcCIfeQ36mFWJCYA0sFZ7WYQTef57gPjDm+b/uUEEIDcrwx+P3UTnLcTUvczKMTDgjN/wKzN6+F1jf+4+QWDLW+F3LfOwj83MT/nCmoWIIHci9jCExWvAe9nJyCjySgrKPEfTTxSg4NmNDRjnZ5w5SUH0dkZOK/D1MCdREaxK9NCykS/QURdS1TYfniAAD7DTqjdsdnaqF/jDSm3LlGihzaVH6VLpdEEn1AgYbwUpS0l8KTVdUWcMd7/PeVMefZGTzYMS1H83re7pGBUtJfkX1pbPirXbCPFWWXdCJh/zCqrfGwJFv+mYlTw5xFkl0kQkOzn6/NbtVPFhuLXxZSjYr5m8H5g4Ra+ikbqdvxX9jiywfMP+zR4yxtZnGzkCTuUp0S8Qi8xwyq/qg8SGhc3dt8oxgk49gVFg1dkZ9rTR+P4qs6D8mGiHkE3mDqSy1sQuHP9JtHfiDByCk8l0jvDPjAzHJKIbQhfxtvFI8Sg6i2xYjwhHxMWvGjljM6ql61r0lwVc/MW+L9RMCtXU2WSO4pYxyvkz7O+hTv+alZAolm7gGUQqxSEJOEev7aOgCb2yPX5vyrE+NPY05848yM/vp4lvZH1C/Ze2OXlbjdZmLxAH1ZUYVCw6bZ8gxUWsji14MCsO0JHKFJXCmrhjY2YjM/FVVK5lg19g+38HQHCFZ+M05y5j5UgAAFxwMoAbSTATlq/qyey8DEmoFnBqC7vxWdupzB0oNgN4VZk8awBYqumVZKTgIKCHVA1wcE9uOJVlhEHZpsVkIbuQB4cegcgGVaAAAFeQ5OhdUYFd2LEcQ9ifObgdlVe+HN3vmg9+UXplQC904A9YZhASeXHH7kvZ5bXeko1wCkai8iqoT6qpXjsIcpuF19oogtyZfY6HWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAARVhJRswCAABNTQAqAAAACAAKAQ8AAgAAABkAAACGARoABQAAAAEAAACfARsABQAAAAEAAACnATEAAgAAABkAAACvATsAAgAAACcAAADIgpgAAgAAADIAAADvnJsAAQAAAQoAAAEhnJ0AAQAAAE4AAAIrxv4AAQAAADEAAAJ5h2kABAAAAAEAAAKqAAAAAEltYWdpbiBTdHVkaW8gRmFjdG9yeSB2NAAAAASwAAAAAQAAAu4AAAABSW1hZ2luIFN0dWRpbyBGYWN0b3J5IHY0AEltYWdpbiBTdHVkaW8gLSBBbXN0ZXJkYW0sIE5ldGhlcmxhbmRzAENvcHlyaWdodCAyMDI2IEltYWdpbiBTdHVkaW8sIEFsbCBSaWdodHMgUmVzZXJ2ZWQA//6pACAAQQBsAGwAIABjAG8AcAB5AHIAaQBnAGgAdABzACAAcgBlAGwAYQB0AGUAZAAgAHQAbwAgAHQAaABlACAAaQBtAGEAZwBlAHMAIABhAHIAZQAgAG8AdwBuAGUAZAAgAGIAeQAgAEkATQBBAEcASQBOAC4AcwB0AHUAZABpAG8AIABCAC4AVgAuACAATQBvAHIAZQAgAGkAbgBmAG8AIABpAHMAIABhAHYAYQBpAGwAYQBiAGwAZQAgAGEAdAAgAGgAdAB0AHAAcwA6AC8ALwBsAGkAYwBlAG4AcwBpAG4AZwAuAGkAbQBhAGcAaQBuAHMAdAB1AGQAaQBvAC4AYwBvAG0ALwD//kkAbQBhAGcAaQBuACAAUwB0AHUAZABpAG8AIAAtACAAQQBtAHMAdABlAHIAZABhAG0ALAAgAE4AZQB0AGgAZQByAGwAYQBuAGQAcwBDb3B5cmlnaHQgMjAyNiBJbWFnaW4gU3R1ZGlvLCBBbGwgUmlnaHRzIFJlc2VydmVkAAGQAwACAAAAFAAAArgyMDI2LTA5LTI2IDE5OjA1OjExAFhNUCDYCAAAPD94cGFja2V0IGJlZ2luPSfvu78nIGlkPSdXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQnPz4KPHg6eG1wbWV0YSB4bWxuczp4PSdhZG9iZTpuczptZXRhLycgeDp4bXB0az0nSW1hZ2luIFN0dWRpbyBYTVAgQ29yZSc+CiAgPHJkZjpSREYgeG1sbnM6cmRmPSdodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjJz4KICAgIDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PScnCiAgICAgICAgeG1sbnM6ZGM9J2h0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvJz4KICAgICAgPGRjOmNyZWF0b3I+CiAgICAgICAgPHJkZjpTZXE+CiAgICAgICAgICA8cmRmOmxpPkltYWdpbiBTdHVkaW8gLSBBbXN0ZXJkYW0sIE5ldGhlcmxhbmRzPC9yZGY6bGk+CiAgICAgICAgPC9yZGY6U2VxPgogICAgICA8L2RjOmNyZWF0b3I+CiAgICAgIDxkYzpyaWdodHM+CiAgICAgICAgPHJkZjpBbHQ+CiAgICAgICAgICA8cmRmOmxpIHhtbDpsYW5nPSd4LWRlZmF1bHQnPkNvcHlyaWdodCAyMDI2IEltYWdpbiBTdHVkaW8sIEFsbCBSaWdodHMgUmVzZXJ2ZWQ8L3JkZjpsaT4KICAgICAgICA8L3JkZjpBbHQ+CiAgICAgIDwvZGM6cmlnaHRzPgogICAgICA8ZGM6dGl0bGU+CiAgICAgICAgPHJkZjpBbHQ+CiAgICAgICAgICA8cmRmOmxpIHhtbDpsYW5nPSd4LWRlZmF1bHQnPsKpIEFsbCBjb3B5cmlnaHRzIHJlbGF0ZWQgdG8gdGhlIGltYWdlcyBhcmUgb3duZWQgYnkgSU1BR0lOLnN0dWRpbyBCLlYuIE1vcmUgaW5mbyBpcyBhdmFpbGFibGUgYXQgaHR0cHM6Ly9saWNlbnNpbmcuaW1hZ2luc3R1ZGlvLmNvbS88L3JkZjpsaT4KICAgICAgICA8L3JkZjpBbHQ+CiAgICAgIDwvZGM6dGl0bGU+CiAgICA8L3JkZjpEZXNjcmlwdGlvbj4KICAgIDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PScnCiAgICAgICAgeG1sbnM6eG1wUmlnaHRzPSdodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvcmlnaHRzLyc+CiAgICAgIDx4bXBSaWdodHM6TWFya2VkPlRydWU8L3htcFJpZ2h0czpNYXJrZWQ+CiAgICAgIDx4bXBSaWdodHM6V2ViU3RhdGVtZW50Pmh0dHBzOi8vbGljZW5zaW5nLmltYWdpbnN0dWRpby5jb20vPC94bXBSaWdodHM6V2ViU3RhdGVtZW50PgogICAgICA8eG1wUmlnaHRzOlVzYWdlVGVybXM+CiAgICAgICAgPHJkZjpBbHQ+CiAgICAgICAgICA8cmRmOmxpIHhtbDpsYW5nPSd4LWRlZmF1bHQnPkFsbCByaWdodHMgcmVzZXJ2ZWQuIExpY2Vuc2UgYXZhaWxhYmxlIGF0IGh0dHBzOi8vbGljZW5zaW5nLmltYWdpbnN0dWRpby5jb20vPC9yZGY6bGk+CiAgICAgICAgPC9yZGY6QWx0PgogICAgICA8L3htcFJpZ2h0czpVc2FnZVRlcm1zPgogICAgPC9yZGY6RGVzY3JpcHRpb24+CiAgICA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0nJwogICAgICAgIHhtbG5zOnBob3Rvc2hvcD0naHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyc+CiAgICAgIDxwaG90b3Nob3A6Q3JlZGl0PkltYWdpbiBTdHVkaW8gLSBBbXN0ZXJkYW0sIE5ldGhlcmxhbmRzPC9waG90b3Nob3A6Q3JlZGl0PgogICAgPC9yZGY6RGVzY3JpcHRpb24+CiAgICA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0nJwogICAgICAgIHhtbG5zOnhtcD0naHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyc+CiAgICAgIDx4bXA6Q3JlYXRvclRvb2w+SW1hZ2luIFN0dWRpbyBGYWN0b3J5IHY0PC94bXA6Q3JlYXRvclRvb2w+CiAgICAgIDx4bXA6Q3JlYXRlRGF0ZT4yMDI2LTA5LTI2VDE5OjA1OjExPC94bXA6Q3JlYXRlRGF0ZT4KICAgIDwvcmRmOkRlc2NyaXB0aW9uPgogICAgPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9JycKICAgICAgICB4bWxuczpwbHVzPSdodHRwOi8vbnMudXNlcGx1cy5vcmcvbGRmL3htcC8xLjAvJz4KICAgICAgPHBsdXM6TGljZW5zb3I+CiAgICAgICAgPHJkZjpTZXE+CiAgICAgICAgICA8cmRmOmxpIHJkZjpwYXJzZVR5cGU9J1Jlc291cmNlJz4KICAgICAgICAgICAgPHBsdXM6TGljZW5zb3JVUkw+aHR0cHM6Ly9saWNlbnNpbmcuaW1hZ2luc3R1ZGlvLmNvbS88L3BsdXM6TGljZW5zb3JVUkw+CiAgICAgICAgICAgIDxwbHVzOkxpY2Vuc29yTmFtZT5JbWFnaW4gU3R1ZGlvIC0gQW1zdGVyZGFtLCBOZXRoZXJsYW5kczwvcGx1czpMaWNlbnNvck5hbWU+CiAgICAgICAgICA8L3JkZjpsaT4KICAgICAgICA8L3JkZjpTZXE+CiAgICAgIDwvcGx1czpMaWNlbnNvcj4KICAgIDwvcmRmOkRlc2NyaXB0aW9uPgogIDwvcmRmOlJERj4KPC94OnhtcG1ldGE+Cjw/eHBhY2tldCBlbmQ9J3InPz4=";
var yv = /* @__PURE__ */ P('<span class="plug svelte-tv8rjp"><!></span>'), kv = /* @__PURE__ */ P('<div class="photo svelte-tv8rjp"><img class="svelte-tv8rjp"/> <!></div>'), xv = /* @__PURE__ */ er('<line y1="177" y2="235" class="svelte-tv8rjp"></line>'), Cv = /* @__PURE__ */ er('<circle cy="206" r="44" fill="#14181b" class="svelte-tv8rjp"></circle><circle cy="206" r="31" fill="url(#car-img-rim)" class="svelte-tv8rjp"></circle><g stroke="#3e474d" stroke-width="5" class="svelte-tv8rjp"></g><circle cy="206" r="8" fill="#252b30" class="svelte-tv8rjp"></circle>', 1), jv = /* @__PURE__ */ er('<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" role="img" class="svelte-tv8rjp"><defs class="svelte-tv8rjp"><linearGradient id="car-img-body" x1="0" y1="0" x2="0" y2="1" class="svelte-tv8rjp"><stop offset="0" stop-color="#ffffff" class="svelte-tv8rjp"></stop><stop offset=".6" stop-color="#eceff2" class="svelte-tv8rjp"></stop><stop offset="1" stop-color="#c4ccd3" class="svelte-tv8rjp"></stop></linearGradient><linearGradient id="car-img-glass" x1="0" y1="0" x2="1" y2="1" class="svelte-tv8rjp"><stop offset="0" stop-color="#2a3f49" class="svelte-tv8rjp"></stop><stop offset="1" stop-color="#0c151a" class="svelte-tv8rjp"></stop></linearGradient><radialGradient id="car-img-shadow" cx=".5" cy=".5" r=".5" class="svelte-tv8rjp"><stop offset="0" stop-color="rgba(0,0,0,.55)" class="svelte-tv8rjp"></stop><stop offset="1" stop-color="rgba(0,0,0,0)" class="svelte-tv8rjp"></stop></radialGradient><radialGradient id="car-img-rim" cx=".5" cy=".5" r=".5" class="svelte-tv8rjp"><stop offset="0" stop-color="#d7dde1" class="svelte-tv8rjp"></stop><stop offset=".65" stop-color="#7d878f" class="svelte-tv8rjp"></stop><stop offset="1" stop-color="#3a4349" class="svelte-tv8rjp"></stop></radialGradient></defs><ellipse cx="324" cy="236" rx="292" ry="14" fill="url(#car-img-shadow)" class="svelte-tv8rjp"></ellipse><path d="M58 206 L50 200 C44 182 44 158 50 140 L58 112 C66 86 84 64 104 56 L150 48 L410 44 C440 46 470 70 498 100 L524 112 C566 118 598 126 608 140 C616 152 616 178 612 196 L606 206 L548 206 A52 52 0 0 0 444 206 L204 206 A52 52 0 0 0 100 206 Z" fill="url(#car-img-body)" stroke="#b3bcc4" stroke-width="1.5" class="svelte-tv8rjp"></path><path d="M140 46 L412 42 L414 36 L142 40 Z" fill="#23282c" class="svelte-tv8rjp"></path><path d="M100 104 C108 82 118 66 132 60 L178 56 L178 104 Z" fill="url(#car-img-glass)" class="svelte-tv8rjp"></path><path d="M186 56 L300 52 L300 104 L186 104 Z" fill="url(#car-img-glass)" class="svelte-tv8rjp"></path><path d="M310 52 L404 50 C430 54 456 76 480 104 L310 104 Z" fill="url(#car-img-glass)" class="svelte-tv8rjp"></path><path d="M178 56 L186 56 L186 104 L178 104 Z M300 52 L310 52 L310 104 L300 104 Z" fill="#11181c" class="svelte-tv8rjp"></path><path d="M96 108 L486 108" stroke="#2a3035" stroke-width="3" class="svelte-tv8rjp"></path><path d="M305 112 L305 192 M450 110 C456 140 456 170 452 192 M184 112 C178 140 178 170 184 192" stroke="#b8c1c8" stroke-width="1.3" fill="none" class="svelte-tv8rjp"></path><rect x="250" y="124" width="30" height="4" rx="2" fill="#a9b2b9" class="svelte-tv8rjp"></rect><rect x="390" y="122" width="30" height="4" rx="2" fill="#a9b2b9" class="svelte-tv8rjp"></rect><path d="M96 206 A56 56 0 0 1 208 206 M440 206 A56 56 0 0 1 552 206" stroke="#23282c" stroke-width="9" fill="none" class="svelte-tv8rjp"></path><path d="M210 200 L438 200" stroke="#23282c" stroke-width="12" stroke-linecap="round" class="svelte-tv8rjp"></path><path d="M556 200 L606 200 M52 200 L94 200" stroke="#23282c" stroke-width="10" stroke-linecap="round" class="svelte-tv8rjp"></path><path d="M576 124 L612 140" stroke="#eaf7ff" stroke-width="5" stroke-linecap="round" class="svelte-tv8rjp"></path><path d="M46 132 L74 124" stroke="#ff4b5a" stroke-width="5" stroke-linecap="round" class="svelte-tv8rjp"></path><path d="M470 100 L492 98 L494 110 L476 112 Z" fill="#23282c" class="svelte-tv8rjp"></path><rect x="120" y="118" width="22" height="14" rx="3" fill="#0e2733" stroke-width="2"></rect><!></svg>');
const Mv = {
  hash: "svelte-tv8rjp",
  code: `svg.svelte-tv8rjp {display:block;width:100%;height:100%;object-fit:contain;}.photo.svelte-tv8rjp {position:relative;height:100%;margin:0 -7.5%;}.photo.svelte-tv8rjp img:where(.svelte-tv8rjp) {display:block;width:100%;height:100%;max-height:15rem;object-fit:contain;filter:drop-shadow(0 14px 18px rgba(0, 0, 0, 0.35));}.plug.svelte-tv8rjp {position:absolute;right:12%;top:8%;display:grid;place-items:center;width:1.7rem;height:1.7rem;border-radius:50%;background:rgba(14, 39, 51, 0.85);border:1.5px solid #5fc8ff;color:#5fc8ff;box-shadow:0 0 10px #5fc8ff;
		animation: svelte-tv8rjp-pulse 2.4s ease-in-out infinite;}

	@keyframes svelte-tv8rjp-pulse {
		50% {
			box-shadow: 0 0 3px #5fc8ff;
		}
	}.port.svelte-tv8rjp {stroke:#59656d;}.port.charging.svelte-tv8rjp {stroke:#5fc8ff;filter:drop-shadow(0 0 6px #5fc8ff);
		animation: svelte-tv8rjp-glow 2.4s ease-in-out infinite;}

	@keyframes svelte-tv8rjp-glow {
		50% {
			filter: drop-shadow(0 0 2px #5fc8ff);
		}
	}`
};
function Tv(e, t) {
  mr(t, !0), Ar(e, Mv);
  let r = pr(t, "charging", 3, !1), a = /* @__PURE__ */ M(() => t.src || wv), o = /* @__PURE__ */ it(!1);
  ha(() => {
    n(a), at(o, !1);
  });
  const l = [0, 36, 72, 108, 144];
  var c = Wt(), s = Ye(c);
  {
    var v = (d) => {
      var u = kv(), m = h(u), w = f(m, 2);
      {
        var g = (y) => {
          var b = yv(), A = h(b);
          de(A, { icon: "mdi:ev-plug-type2", size: "0.95rem" }), z(() => te(b, "title", t.alt)), k(y, b);
        };
        O(w, (y) => {
          r() && y(g);
        });
      }
      z(() => {
        te(m, "src", n(a)), te(m, "alt", t.alt);
      }), cd("error", m, () => at(o, !0)), k(d, u);
    }, i = (d) => {
      var u = jv(), m = f(h(u), 18);
      let w;
      var g = f(m);
      _t(g, 16, () => [152, 496], (y) => y, (y, b) => {
        var A = Cv(), C = Ye(A), T = f(C), E = f(T);
        _t(E, 20, () => l, (fe) => fe, (fe, I) => {
          var B = xv();
          z(() => {
            te(B, "x1", b), te(B, "x2", b), te(B, "transform", `rotate(${I ?? ""} ${b ?? ""} 206)`);
          }), k(fe, B);
        });
        var ae = f(E);
        z(() => {
          te(C, "cx", b), te(T, "cx", b), te(ae, "cx", b);
        }), k(y, A);
      }), z(() => {
        te(u, "aria-label", t.alt), w = ye(m, 0, "port svelte-tv8rjp", null, w, { charging: r() });
      }), k(d, u);
    };
    O(s, (d) => {
      n(o) ? d(i, -1) : d(v);
    });
  }
  k(e, c), br();
}
const Rv = (e) => e;
function Kr(e, { delay: t = 0, duration: r = 400, easing: a = Rv } = {}) {
  const o = +getComputedStyle(e).opacity;
  return {
    delay: t,
    duration: r,
    easing: a,
    css: (l) => `opacity: ${l * o}`
  };
}
const Ev = "data:image/webp;base64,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";
var zv = /* @__PURE__ */ er('<rect class="tint svelte-8pb4yk" x="11" width="78" rx="18"></rect>'), Sv = /* @__PURE__ */ er('<rect class="roof svelte-8pb4yk" x="28" width="44" rx="4"></rect>'), Lv = /* @__PURE__ */ er('<g><rect class="tint svelte-8pb4yk" width="8" rx="3"></rect><line></line></g>'), Iv = /* @__PURE__ */ er('<g><rect class="tint svelte-8pb4yk" x="10" width="80" rx="4"></rect><path class="gate svelte-8pb4yk"></path></g>'), Ov = /* @__PURE__ */ P('<div class="car svelte-8pb4yk"><img class="svelte-8pb4yk"/> <svg viewBox="-40 -10 180 248" aria-hidden="true" class="svelte-8pb4yk"><!><!><!><!></svg></div>');
const Pv = {
  hash: "svelte-8pb4yk",
  code: ".car.svelte-8pb4yk {position:relative;aspect-ratio:100 / 208;height:100%;}img.svelte-8pb4yk {display:block;width:100%;height:100%;}svg.svelte-8pb4yk {position:absolute;left:-40%;top:calc(-10 / 208 * 100%);width:180%;height:calc(248 / 208 * 100%);overflow:visible;pointer-events:none;}.tint.svelte-8pb4yk {fill:#ff6b5f;opacity:0.55;}.door.svelte-8pb4yk {stroke:#ff6b5f;stroke-width:4;stroke-linecap:round;}.gate.svelte-8pb4yk {fill:#ff6b5f;opacity:0.9;stroke:#ff6b5f;stroke-width:3;stroke-linejoin:round;}.roof.svelte-8pb4yk {fill:rgba(242, 184, 75, 0.12);stroke:#f2b84b;stroke-width:2.5;}"
};
function Nv(e, t) {
  mr(t, !0), Ar(e, Pv);
  let r = pr(t, "open", 19, () => []), a = pr(t, "alt", 3, ""), o = /* @__PURE__ */ M(() => t.src || Ev);
  const l = 208, c = (G) => G / 100 * l, s = {
    fl: { side: -1, from: c(36), to: c(55) },
    fr: { side: 1, from: c(36), to: c(55) },
    rl: { side: -1, from: c(55), to: c(73) },
    rr: { side: 1, from: c(55), to: c(73) }
  }, v = 50 * Math.PI / 180, i = (G) => {
    const H = G.side < 0 ? 2 : 98, re = (G.to - G.from) * 0.95;
    return {
      x1: H,
      y1: G.from,
      x2: H + G.side * re * Math.sin(v),
      y2: G.from + re * Math.cos(v)
    };
  };
  let d = /* @__PURE__ */ M(() => new Set(r()));
  const m = { duration: typeof window < "u" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 0 : 150 };
  var w = Ov(), g = h(w), y = f(g, 2), b = h(y);
  {
    var A = (G) => {
      var H = zv();
      z(
        (re, je) => {
          te(H, "y", re), te(H, "height", je);
        },
        [() => c(2), () => c(22)]
      ), qr(3, H, () => Kr, () => m), k(G, H);
    }, C = /* @__PURE__ */ M(() => n(d).has("hood"));
    O(b, (G) => {
      n(C) && G(A);
    });
  }
  var T = f(b);
  {
    var E = (G) => {
      var H = Sv();
      z(
        (re, je) => {
          te(H, "y", re), te(H, "height", je);
        },
        [() => c(46), () => c(32.5)]
      ), qr(3, H, () => Kr, () => m), k(G, H);
    }, ae = /* @__PURE__ */ M(() => n(d).has("sunroof"));
    O(T, (G) => {
      n(ae) && G(E);
    });
  }
  var fe = f(T);
  _t(fe, 17, () => Object.entries(s), ([G, H]) => G, (G, H) => {
    let re = /* @__PURE__ */ pn(() => Hl(n(H), 2)), je = () => n(re)[0], ge = () => n(re)[1];
    var ee = Wt(), Re = Ye(ee);
    {
      var Ve = (ct) => {
        const Jt = /* @__PURE__ */ M(() => i(ge()));
        var Qe = Lv(), bt = h(Qe), U = f(bt);
        Wd(U, () => ({ class: "door", ...n(Jt) }), void 0, void 0, void 0, "svelte-8pb4yk"), z(() => {
          te(bt, "x", ge().side < 0 ? 0 : 92), te(bt, "y", ge().from), te(bt, "height", ge().to - ge().from);
        }), qr(3, Qe, () => Kr, () => m), k(ct, Qe);
      }, It = /* @__PURE__ */ M(() => n(d).has(je()));
      O(Re, (ct) => {
        n(It) && ct(Ve);
      });
    }
    k(G, ee);
  });
  var I = f(fe);
  {
    var B = (G) => {
      var H = Iv(), re = h(H), je = f(re);
      te(je, "d", "M18 209 H82 L88 230 H12 Z"), z(
        (ge, ee) => {
          te(re, "y", ge), te(re, "height", ee);
        },
        [() => c(93), () => c(7)]
      ), qr(3, H, () => Kr, () => m), k(G, H);
    }, oe = /* @__PURE__ */ M(() => n(d).has("trunk"));
    O(I, (G) => {
      n(oe) && G(B);
    });
  }
  z(() => {
    te(g, "src", n(o)), te(g, "alt", a());
  }), k(e, w), br();
}
var Jv = /* @__PURE__ */ P('<img alt="" loading="lazy" class="svelte-tf8dlb"/>'), Gv = /* @__PURE__ */ P('<div class="mini-map svelte-tf8dlb" aria-hidden="true"><div class="tiles svelte-tf8dlb"></div> <div class="pin svelte-tf8dlb"><span class="pulse svelte-tf8dlb"></span> <span class="dot svelte-tf8dlb"></span></div></div>');
const Hv = {
  hash: "svelte-tf8dlb",
  code: ".mini-map.svelte-tf8dlb {position:relative;width:100%;height:100%;overflow:hidden;background:linear-gradient(150deg, #1b313a 0%, #11222b 100%);}.tiles.svelte-tf8dlb {position:absolute;left:50%;top:50%;width:0;height:0;}.tiles.svelte-tf8dlb img:where(.svelte-tf8dlb) {position:absolute;left:0;top:0;width:256px;height:256px;max-width:none;user-select:none;pointer-events:none;opacity:0.92;}.pin.svelte-tf8dlb {position:absolute;left:50%;top:50%;transform:translate(-50%, -50%);z-index:1;display:grid;place-items:center;}.dot.svelte-tf8dlb {width:12px;height:12px;border-radius:50%;background:#4cc9ff;border:2px solid #ffffff;box-shadow:0 0 12px rgba(76, 201, 255, 0.85);}.pulse.svelte-tf8dlb {position:absolute;width:28px;height:28px;border-radius:50%;background:rgba(76, 201, 255, 0.28);border:1px solid rgba(76, 201, 255, 0.55);}"
};
function Wv(e, t) {
  mr(t, !0), Ar(e, Hv);
  let r = pr(t, "zoom", 3, 14);
  const a = 256;
  let o = /* @__PURE__ */ M(() => {
    const s = 2 ** r(), v = (t.lon + 180) / 360 * s, i = t.lat * Math.PI / 180, d = (1 - Math.log(Math.tan(i) + 1 / Math.cos(i)) / Math.PI) / 2 * s, u = Math.floor(v), m = Math.floor(d), w = (v - u) * a, g = (d - m) * a, y = [];
    for (let b = -1; b <= 1; b++)
      for (let A = -1; A <= 1; A++) {
        const C = ((u + b) % s + s) % s, T = m + A;
        if (T < 0 || T >= s) continue;
        const E = ["a", "b", "c", "d"][Math.abs(C + T) % 4];
        y.push({
          key: `${r()}-${C}-${T}`,
          url: `https://${E}.basemaps.cartocdn.com/dark_all/${r()}/${C}/${T}@2x.png`,
          left: b * a - w,
          top: A * a - g
        });
      }
    return y;
  });
  var l = Gv(), c = h(l);
  _t(c, 21, () => n(o), (s) => s.key, (s, v) => {
    var i = Jv();
    z(() => {
      te(i, "src", n(v).url), xt(i, `transform: translate(${n(v).left ?? ""}px, ${n(v).top ?? ""}px)`);
    }), k(s, i);
  }), k(e, l), br();
}
const Fe = (e, t = He, r = He, a = He, o = He) => {
  var l = Wt(), c = Ye(l);
  {
    var s = (v) => {
      var i = Yv(), d = h(i), u = J(d, !0), m = f(d, 2);
      {
        var w = (y) => {
          var b = Xv(), A = J(b, !0);
          z(() => {
            ye(b, 1, `link v ${o() ?? "" ?? ""}`, "svelte-tn7o46"), R(A, r());
          }), we("click", b, function(...C) {
            a()?.apply(this, C);
          }), k(y, b);
        }, g = (y) => {
          var b = Fv(), A = J(b, !0);
          z(() => {
            ye(b, 1, `v ${o() ?? "" ?? ""}`, "svelte-tn7o46"), R(A, r());
          }), k(y, b);
        };
        O(m, (y) => {
          a() ? y(w) : y(g, -1);
        });
      }
      z(() => R(u, t())), k(v, i);
    };
    O(c, (v) => {
      r() && v(s);
    });
  }
  k(e, l);
};
var Bv = /* @__PURE__ */ P('<div class="kv svelte-tn7o46"><span class="k svelte-tn7o46"> </span> <button role="switch"></button></div>'), Zv = /* @__PURE__ */ P('<button role="radio"> </button>'), Vv = /* @__PURE__ */ P('<div><!> <span class="seg-mini svelte-tn7o46" role="radiogroup"></span></div>'), Dv = /* @__PURE__ */ P('<div class="kv svelte-tn7o46"><button class="k-link svelte-tn7o46"> </button> <div><button> </button> <button> </button></div></div>'), Xv = /* @__PURE__ */ P("<button> </button>"), Fv = /* @__PURE__ */ P("<span> </span>"), Yv = /* @__PURE__ */ P('<div class="kv text svelte-tn7o46"><span class="k svelte-tn7o46"> </span> <!></div>'), Uv = /* @__PURE__ */ P('<div><div class="p svelte-tn7o46"> <span class="u svelte-tn7o46">bar</span></div> <div class="meta svelte-tn7o46"> </div></div>'), qv = /* @__PURE__ */ P('<div class="tire-pill empty svelte-tn7o46"></div>'), Qv = /* @__PURE__ */ P('<div class="empty-state svelte-tn7o46"><div class="car-emblem svelte-tn7o46"><!></div> <div class="empty-title svelte-tn7o46"> </div> <div class="empty-hint svelte-tn7o46"> </div></div>'), Kv = /* @__PURE__ */ P('<div class="error-toast svelte-tn7o46" role="alert"><!> <span class="svelte-tn7o46"> </span></div>'), _v = /* @__PURE__ */ P("<button><!></button>"), $v = /* @__PURE__ */ P('<div class="head svelte-tn7o46"><div class="car-emblem svelte-tn7o46"><!></div> <div class="names svelte-tn7o46"><h1 class="svelte-tn7o46"> </h1> <div class="sub svelte-tn7o46"><span></span> <span class="svelte-tn7o46"> </span></div></div> <!></div>'), Fi = /* @__PURE__ */ P("<span><!> </span>"), eu = /* @__PURE__ */ P('<span class="chip ev svelte-tn7o46"><!> </span>'), Nn = /* @__PURE__ */ P('<span class="chip svelte-tn7o46"><!> </span>'), tu = /* @__PURE__ */ P('<span class="chip warn svelte-tn7o46"><!> </span>'), ru = /* @__PURE__ */ P('<div class="chips svelte-tn7o46"><!> <span><!> <span class="cut svelte-tn7o46"> </span></span> <!> <!> <!> <!> <!> <!></div>'), Yi = /* @__PURE__ */ P('<div class="hero-badge-tl svelte-tn7o46"><!> <span class="svelte-tn7o46"> </span></div>'), nu = /* @__PURE__ */ P('<div class="plug-beacon svelte-tn7o46"><!> <span class="svelte-tn7o46"> </span></div>'), Ui = /* @__PURE__ */ P('<!> <strong class="svelte-tn7o46"> </strong>', 1), au = /* @__PURE__ */ P('<span class="svelte-tn7o46">·</span>'), iu = /* @__PURE__ */ P('<div class="split-inline svelte-tn7o46"><!> <!> <!></div>'), ou = /* @__PURE__ */ P('<div class="svelte-tn7o46"> <strong class="svelte-tn7o46"> </strong></div>'), su = /* @__PURE__ */ P('<div class="range-split-mini svelte-tn7o46"><!> <!></div>'), lu = /* @__PURE__ */ P('<div class="range-header svelte-tn7o46"><div class="svelte-tn7o46"><div class="range-label svelte-tn7o46"> </div> <div class="range-value svelte-tn7o46"><span class="num svelte-tn7o46"> </span> <span class="unit svelte-tn7o46">km</span></div></div> <!></div>'), qi = /* @__PURE__ */ P('<span class="svelte-tn7o46"> </span>'), cu = /* @__PURE__ */ P('<div class="gauge svelte-tn7o46"><div class="gauge-icon ev svelte-tn7o46"><!></div> <div class="svelte-tn7o46"><div class="gauge-top svelte-tn7o46"><span class="svelte-tn7o46"> <b class="svelte-tn7o46"> </b></span> <!></div> <div class="bar svelte-tn7o46"><i class="ev svelte-tn7o46"></i></div></div></div>'), du = /* @__PURE__ */ P('<b class="svelte-tn7o46"> </b>'), vu = /* @__PURE__ */ P('<div class="bar svelte-tn7o46"><i class="fuel svelte-tn7o46"></i></div>'), uu = /* @__PURE__ */ P('<div class="gauge svelte-tn7o46"><div class="gauge-icon fuel svelte-tn7o46"><!></div> <div class="svelte-tn7o46"><div class="gauge-top svelte-tn7o46"><span class="svelte-tn7o46"> <!> <!></span> <!></div> <!></div></div>'), fu = /* @__PURE__ */ P('<div class="svelte-tn7o46"><b class="svelte-tn7o46"> </b> <span class="dim svelte-tn7o46"> </span></div> <div class="sub svelte-tn7o46"> </div>', 1), gu = /* @__PURE__ */ P('<div class="svelte-tn7o46"><b class="svelte-tn7o46"> </b></div> <div class="sub svelte-tn7o46"><!></div>', 1), pu = /* @__PURE__ */ P('<div class="charge-banner svelte-tn7o46"><!> <div class="svelte-tn7o46"><!></div></div>'), hu = /* @__PURE__ */ P('<div class="driving-banner svelte-tn7o46"><!> <div class="svelte-tn7o46"><b class="svelte-tn7o46"> </b> <div class="sub svelte-tn7o46"> </div></div></div>'), mu = /* @__PURE__ */ P('<button><!> <span class="svelte-tn7o46"> </span></button>'), bu = /* @__PURE__ */ P('<div class="actions-dock svelte-tn7o46"></div>'), Au = /* @__PURE__ */ P('<button class="pill-btn svelte-tn7o46"><!> HA</button>'), wu = /* @__PURE__ */ P('<div class="metric-big svelte-tn7o46"><div class="val svelte-tn7o46"> </div> <div class="lbl svelte-tn7o46"> </div></div>'), yu = /* @__PURE__ */ P('<div class="metric-big svelte-tn7o46"><div class="val dim svelte-tn7o46"> </div> <div class="lbl svelte-tn7o46"> </div></div>'), ku = /* @__PURE__ */ P('<div><button class="t-step svelte-tn7o46" aria-label="-">−</button> <button class="t-target svelte-tn7o46"><div class="deg svelte-tn7o46"> </div> <div class="mode svelte-tn7o46"> </div></button> <button class="t-step svelte-tn7o46" aria-label="+">+</button></div>'), xu = /* @__PURE__ */ P('<div class="climate-hero svelte-tn7o46"><div class="cabin-metrics svelte-tn7o46"><!> <!></div> <!></div>'), Qi = /* @__PURE__ */ P('<div class="seat-card svelte-tn7o46"><div class="seat-title svelte-tn7o46"> </div> <!> <!></div>'), Cu = /* @__PURE__ */ P('<div class="seat-matrix svelte-tn7o46"><!> <!></div>'), ju = /* @__PURE__ */ P('<div class="kv svelte-tn7o46"><span class="k svelte-tn7o46"> </span> <span> </span></div>'), Ki = /* @__PURE__ */ P('<input type="time" class="time-input svelte-tn7o46"/>'), Mu = /* @__PURE__ */ P('<span class="dim svelte-tn7o46">–</span>'), Tu = /* @__PURE__ */ P('<div class="kv svelte-tn7o46"><span class="k svelte-tn7o46"> </span> <div class="time-range svelte-tn7o46"><!> <!> <!></div></div>'), Ru = /* @__PURE__ */ P('<div class="dim small svelte-tn7o46"> </div> <div class="split-bar svelte-tn7o46"><i class="ev svelte-tn7o46"></i> <i class="fuel svelte-tn7o46"></i></div> <div class="split-legend svelte-tn7o46"><span class="svelte-tn7o46"><!> </span> <span class="svelte-tn7o46"><!> </span></div>', 1), Eu = /* @__PURE__ */ P('<button class="map-card svelte-tn7o46"><!> <span class="map-cta svelte-tn7o46"> </span></button>'), _i = /* @__PURE__ */ P('<div><div class="top svelte-tn7o46"><span class="svelte-tn7o46"> </span> <b class="svelte-tn7o46"> </b></div> <div class="mini-bar svelte-tn7o46"><i class="svelte-tn7o46"></i></div></div>'), zu = /* @__PURE__ */ P('<div class="health-pills svelte-tn7o46"><!> <!></div>'), Su = /* @__PURE__ */ P('<div class="foot svelte-tn7o46"><span class="svelte-tn7o46"> </span> <span class="svelte-tn7o46"> </span></div>'), Lu = /* @__PURE__ */ P('<!> <!> <!> <div class="layout svelte-tn7o46"><div class="left svelte-tn7o46"><div class="hero-stage svelte-tn7o46"><!> <!> <div class="carwrap svelte-tn7o46"><!></div></div> <div class="energy-card svelte-tn7o46"><!> <!> <!> <!></div> <!></div> <div class="bento svelte-tn7o46"><section class="panel svelte-tn7o46"><div class="panel-head svelte-tn7o46"><!> <h2 class="svelte-tn7o46"> </h2> <!></div> <div class="panel-body svelte-tn7o46"><!> <!> <!> <!> <!> <!> <!></div></section> <section class="panel svelte-tn7o46"><div class="panel-head svelte-tn7o46"><!> <h2 class="svelte-tn7o46"> </h2></div> <div class="panel-body svelte-tn7o46"><div class="topview-stage svelte-tn7o46"><div class="tire-col svelte-tn7o46"><!> <!></div> <div class="top svelte-tn7o46"><!></div> <div class="tire-col right svelte-tn7o46"><!> <!></div></div> <div><!> <span class="svelte-tn7o46"> </span></div> <!> <!> <!></div></section> <section class="panel svelte-tn7o46"><div class="panel-head svelte-tn7o46"><!> <h2 class="svelte-tn7o46"> </h2></div> <div class="panel-body svelte-tn7o46"><!> <!> <!> <!> <!> <!> <!></div></section> <section class="panel svelte-tn7o46"><div class="panel-head svelte-tn7o46"><!> <h2 class="svelte-tn7o46"> </h2></div> <div class="panel-body svelte-tn7o46"><!> <!> <!> <!> <!></div></section> <section class="panel svelte-tn7o46"><div class="panel-head svelte-tn7o46"><!> <h2 class="svelte-tn7o46"> </h2></div> <div class="panel-body svelte-tn7o46"><!> <!> <!></div></section> <section class="panel svelte-tn7o46"><div class="panel-head svelte-tn7o46"><!> <h2 class="svelte-tn7o46"> </h2></div> <div class="panel-body svelte-tn7o46"><!> <!> <!> <!> <!></div></section></div></div> <!>', 1), Iu = /* @__PURE__ */ P('<div class="geely-card-shell svelte-tn7o46"><!></div>');
const Ou = {
  hash: "svelte-tn7o46",
  code: `.geely-card-shell.svelte-tn7o46 {--car-ev: #4cc9ff;--car-ev-soft: rgba(76, 201, 255, 0.16);--car-ev-border: rgba(76, 201, 255, 0.38);--car-fuel: #f5a65b;--car-fuel-soft: rgba(245, 166, 91, 0.16);--car-ok: #5be09d;--car-ok-soft: rgba(91, 224, 157, 0.14);--car-warn: #f5be4f;--car-warn-soft: rgba(245, 190, 79, 0.16);--car-bad: #ff6b6b;--car-bad-soft: rgba(255, 107, 107, 0.16);--car-heat: #ff7e47;--car-heat-soft: rgba(255, 126, 71, 0.22);--car-cool-soft: rgba(76, 201, 255, 0.22);--car-surface: rgba(255, 255, 255, 0.048);--car-surface-hover: rgba(255, 255, 255, 0.085);--car-border: rgba(255, 255, 255, 0.09);--car-border-hi: rgba(255, 255, 255, 0.16);--car-dim: rgba(226, 238, 248, 0.58);--car-muted: rgba(226, 238, 248, 0.4);container-type:inline-size;display:flex;flex-direction:column;box-sizing:border-box;padding:1rem 1.1rem;border-radius:var(--ha-card-border-radius, 18px);background:linear-gradient(160deg, #111b23 0%, #0b1218 100%);border:1px solid var(--ha-card-border-color, rgba(255, 255, 255, 0.09));color:#f3f7fb;font-family:var(--primary-font-family, system-ui, -apple-system, sans-serif);font-variant-numeric:tabular-nums;position:relative;overflow:hidden;}.geely-card-shell.svelte-tn7o46 :where(.svelte-tn7o46),
	.geely-card-shell.svelte-tn7o46 :where(.svelte-tn7o46)::before,
	.geely-card-shell.svelte-tn7o46 :where(.svelte-tn7o46)::after {box-sizing:border-box;}.empty-state.svelte-tn7o46 {display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:0.5rem;padding:2rem 1rem;}.empty-title.svelte-tn7o46 {font-size:1rem;font-weight:600;}.empty-hint.svelte-tn7o46 {font-size:0.8rem;color:var(--car-dim);max-width:28rem;}.error-toast.svelte-tn7o46 {display:flex;align-items:center;gap:0.5rem;padding:0.5rem 0.75rem;margin-bottom:0.6rem;border-radius:0.75rem;background:rgba(255, 107, 107, 0.18);border:1px solid rgba(255, 107, 107, 0.45);color:#ffb8b8;font-size:0.78rem;}button.svelte-tn7o46,
	input.svelte-tn7o46 {font-family:inherit;color:inherit;}button.svelte-tn7o46 {cursor:pointer;border:none;background:none;}button.svelte-tn7o46:disabled,
	input.svelte-tn7o46:disabled {cursor:default;opacity:0.42;}.dim.svelte-tn7o46 {color:var(--car-dim);}.small.svelte-tn7o46 {font-size:0.72rem;}.busy.svelte-tn7o46 {opacity:0.6;pointer-events:none;}

	/* ================= HEADER ================= */.head.svelte-tn7o46 {display:flex;align-items:center;gap:0.75rem;min-width:0;}.car-emblem.svelte-tn7o46 {width:2.35rem;height:2.35rem;border-radius:0.8rem;display:grid;place-items:center;background:linear-gradient(135deg, rgba(76, 201, 255, 0.2), rgba(76, 201, 255, 0.05));border:1px solid rgba(76, 201, 255, 0.35);color:var(--car-ev);flex-shrink:0;}.names.svelte-tn7o46 {flex:1;min-width:0;}.head.svelte-tn7o46 h1:where(.svelte-tn7o46) {margin:0;font-size:1.18rem;font-weight:650;letter-spacing:-0.015em;line-height:1.15;}.sub.svelte-tn7o46 {display:flex;align-items:center;gap:0.4rem;color:var(--car-dim);font-size:0.75rem;margin-top:0.12rem;}.live-dot.svelte-tn7o46 {width:0.42rem;height:0.42rem;border-radius:50%;background:var(--car-ok);box-shadow:0 0 8px var(--car-ok);flex-shrink:0;}.live-dot.offline.svelte-tn7o46 {background:var(--car-warn);box-shadow:0 0 8px var(--car-warn);}.iconbtn.svelte-tn7o46 {width:2.1rem;height:2.1rem;border-radius:50%;display:grid;place-items:center;background:var(--car-surface);border:1px solid var(--car-border);padding:0;transition:background 140ms ease,
			border-color 140ms ease;}.iconbtn.svelte-tn7o46:hover {background:var(--car-surface-hover);border-color:var(--car-border-hi);}.iconbtn.spin.svelte-tn7o46 ha-icon {
		animation: svelte-tn7o46-spin 0.9s linear infinite;}

	@keyframes svelte-tn7o46-spin {
		to {
			transform: rotate(360deg);
		}
	}

	/* ================= STATUS CHIPS ================= */.chips.svelte-tn7o46 {display:flex;flex-wrap:wrap;gap:0.38rem;margin-top:0.55rem;flex-shrink:0;}.chip.svelte-tn7o46 {display:inline-flex;align-items:center;gap:0.32rem;font-size:0.72rem;font-weight:500;padding:0.24rem 0.62rem;border-radius:99px;background:var(--car-surface);border:1px solid var(--car-border);color:rgba(243, 247, 251, 0.92);white-space:nowrap;max-width:100%;}.chip.svelte-tn7o46 .cut:where(.svelte-tn7o46) {min-width:0;overflow:hidden;text-overflow:ellipsis;}.chip.ok.svelte-tn7o46 {border-color:rgba(91, 224, 157, 0.28);background:rgba(91, 224, 157, 0.08);}.chip.ok.svelte-tn7o46 ha-icon {color:var(--car-ok);}.chip.ev.svelte-tn7o46 {border-color:rgba(76, 201, 255, 0.34);background:rgba(76, 201, 255, 0.1);}.chip.ev.svelte-tn7o46 ha-icon {color:var(--car-ev);}.chip.warn.svelte-tn7o46 {border-color:rgba(245, 190, 79, 0.36);background:rgba(245, 190, 79, 0.11);}.chip.warn.svelte-tn7o46 ha-icon {color:var(--car-warn);}.chip.bad.svelte-tn7o46 {border-color:rgba(255, 107, 107, 0.45);background:rgba(255, 107, 107, 0.14);}.chip.bad.svelte-tn7o46 ha-icon {color:var(--car-bad);}

	/* ================= MAIN TWO-COLUMN LAYOUT ================= */.layout.svelte-tn7o46 {position:relative;display:grid;grid-template-columns:clamp(19rem, 32%, 25.5rem) 1fr;gap:0.85rem;margin-top:0.65rem;}

	/* ================= LEFT HERO COLUMN ================= */.left.svelte-tn7o46 {display:flex;flex-direction:column;gap:0.6rem;min-height:0;}.hero-stage.svelte-tn7o46 {position:relative;flex:1 1 10rem;min-height:8.5rem;max-height:13.5rem;border-radius:1.1rem;background:radial-gradient(
				ellipse 75% 58% at 50% 68%,
				var(--hero-glow, rgba(76, 201, 255, 0.2)),
				transparent 72%
			),
			linear-gradient(180deg, rgba(255, 255, 255, 0.045) 0%, rgba(255, 255, 255, 0.015) 100%);border:1px solid var(--car-border);overflow:hidden;display:flex;align-items:center;justify-content:center;padding:0.5rem 0.75rem;}.hero-stage.svelte-tn7o46::after {content:'';position:absolute;bottom:0.65rem;left:16%;right:16%;height:0.85rem;background:radial-gradient(ellipse at center, rgba(0, 0, 0, 0.6), transparent 72%);pointer-events:none;}.carwrap.svelte-tn7o46 {position:relative;z-index:1;width:100%;height:100%;}.hero-badge-tl.svelte-tn7o46 {position:absolute;top:0.6rem;left:0.6rem;z-index:2;display:inline-flex;align-items:center;gap:0.3rem;padding:0.22rem 0.55rem;border-radius:99px;font-size:0.68rem;font-weight:600;background:rgba(10, 18, 26, 0.72);backdrop-filter:blur(8px);border:1px solid var(--car-border-hi);}.plug-beacon.svelte-tn7o46 {position:absolute;top:0.6rem;right:0.6rem;z-index:2;display:inline-flex;align-items:center;gap:0.3rem;padding:0.22rem 0.55rem;border-radius:99px;font-size:0.68rem;font-weight:600;color:var(--car-ev);background:rgba(10, 28, 40, 0.85);border:1px solid var(--car-ev-border);box-shadow:0 0 14px rgba(76, 201, 255, 0.32);
		animation: svelte-tn7o46-pulseGlow 2.4s ease-in-out infinite;}

	@keyframes svelte-tn7o46-pulseGlow {
		50% {
			box-shadow: 0 0 5px rgba(76, 201, 255, 0.14);
		}
	}

	/* Energy Card */.energy-card.svelte-tn7o46 {background:var(--car-surface);border:1px solid var(--car-border);border-radius:1.1rem;padding:0.7rem 0.85rem;display:flex;flex-direction:column;gap:0.55rem;flex-shrink:0;}.range-header.svelte-tn7o46 {display:flex;align-items:flex-end;justify-content:space-between;gap:0.6rem;}.range-label.svelte-tn7o46 {font-size:0.68rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--car-dim);font-weight:600;}.range-value.svelte-tn7o46 {display:flex;align-items:baseline;gap:0.3rem;margin-top:0.1rem;}.range-value.svelte-tn7o46 .num:where(.svelte-tn7o46) {font-size:2.1rem;font-weight:300;letter-spacing:-0.03em;line-height:1;}.range-value.svelte-tn7o46 .unit:where(.svelte-tn7o46) {font-size:0.8rem;color:var(--car-dim);}.range-split-mini.svelte-tn7o46 {text-align:right;font-size:0.72rem;color:var(--car-dim);line-height:1.45;}.split-inline.svelte-tn7o46 {display:inline-flex;align-items:center;gap:0.2rem;}.range-split-mini.svelte-tn7o46 strong:where(.svelte-tn7o46) {color:#f3f7fb;font-weight:600;}.gauge.svelte-tn7o46 {display:grid;grid-template-columns:1.5rem 1fr;align-items:center;gap:0.55rem;}.gauge-icon.svelte-tn7o46 {width:1.5rem;height:1.5rem;border-radius:0.45rem;display:grid;place-items:center;}.gauge-icon.ev.svelte-tn7o46 {background:var(--car-ev-soft);color:var(--car-ev);}.gauge-icon.fuel.svelte-tn7o46 {background:var(--car-fuel-soft);color:var(--car-fuel);}.gauge-top.svelte-tn7o46 {display:flex;justify-content:space-between;gap:0.4rem;font-size:0.75rem;color:var(--car-dim);margin-bottom:0.25rem;}.gauge-top.svelte-tn7o46 b:where(.svelte-tn7o46) {color:#f3f7fb;font-weight:600;}.bar.svelte-tn7o46 {height:0.44rem;border-radius:99px;background:rgba(255, 255, 255, 0.08);overflow:hidden;}.bar.svelte-tn7o46 > i:where(.svelte-tn7o46) {display:block;height:100%;border-radius:99px;transition:width 320ms ease;}.bar.svelte-tn7o46 > i.ev:where(.svelte-tn7o46) {background:linear-gradient(90deg, #2b9cff, #63dbff);box-shadow:0 0 10px rgba(76, 201, 255, 0.35);}.bar.svelte-tn7o46 > i.fuel:where(.svelte-tn7o46) {background:linear-gradient(90deg, #e08338, #f7bd72);}.charge-banner.svelte-tn7o46 {display:flex;align-items:center;gap:0.6rem;padding:0.55rem 0.68rem;border-radius:0.8rem;background:linear-gradient(95deg, rgba(76, 201, 255, 0.16), rgba(76, 201, 255, 0.04));border:1px solid rgba(76, 201, 255, 0.3);font-size:0.75rem;}.charge-banner.svelte-tn7o46 .sub:where(.svelte-tn7o46) {color:var(--car-dim);font-size:0.69rem;margin-top:0.12rem;}.driving-banner.svelte-tn7o46 {display:flex;align-items:center;gap:0.75rem;padding:0.85rem 0.9rem;border-radius:1.1rem;background:linear-gradient(135deg, rgba(245, 190, 79, 0.18), rgba(245, 190, 79, 0.06));border:1px solid rgba(245, 190, 79, 0.45);margin-top:auto;font-size:0.85rem;}.driving-banner.svelte-tn7o46 .sub:where(.svelte-tn7o46) {color:var(--car-dim);font-size:0.75rem;margin-top:0.12rem;}

	/* Quick Actions Dock */.actions-dock.svelte-tn7o46 {display:grid;grid-template-columns:repeat(4, minmax(0, 1fr));gap:0.42rem;margin-top:auto;flex-shrink:0;}.quick-btn.svelte-tn7o46 {display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.3rem;padding:0.6rem 0.2rem;border-radius:0.88rem;background:var(--car-surface);border:1px solid var(--car-border);font-size:0.69rem;font-weight:500;color:rgba(243, 247, 251, 0.88);transition:background 140ms ease,
			border-color 140ms ease;min-width:0;}.quick-btn.svelte-tn7o46 span:where(.svelte-tn7o46) {max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.quick-btn.svelte-tn7o46:hover {background:var(--car-surface-hover);border-color:var(--car-border-hi);}.quick-btn.on.svelte-tn7o46 {background:linear-gradient(160deg, rgba(76, 201, 255, 0.22), rgba(76, 201, 255, 0.08));border-color:var(--car-ev-border);color:#fff;box-shadow:0 4px 16px rgba(76, 201, 255, 0.14);}.quick-btn.on.svelte-tn7o46 ha-icon {color:var(--car-ev);}.quick-btn.heat-on.svelte-tn7o46 {background:linear-gradient(160deg, rgba(255, 126, 71, 0.24), rgba(255, 126, 71, 0.08));border-color:rgba(255, 126, 71, 0.45);color:#fff;}.quick-btn.heat-on.svelte-tn7o46 ha-icon {color:var(--car-heat);}.quick-btn.confirm.svelte-tn7o46 {background:rgba(245, 190, 79, 0.26);border-color:var(--car-warn);color:#fff;font-weight:650;}

	/* ================= RIGHT 3x2 BENTO GRID ================= */.bento.svelte-tn7o46 {min-height:0;display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));grid-template-rows:auto auto;gap:0.6rem;}.panel.svelte-tn7o46 {display:flex;flex-direction:column;min-height:0;background:var(--car-surface);border:1px solid var(--car-border);border-radius:1.1rem;padding:0.68rem 0.8rem;overflow:hidden;box-shadow:inset 0 1px 0 rgba(255, 255, 255, 0.05);}.panel-head.svelte-tn7o46 {display:flex;align-items:center;gap:0.38rem;margin-bottom:0.5rem;flex-shrink:0;}.panel-head.svelte-tn7o46 h2:where(.svelte-tn7o46) {font-size:0.68rem;font-weight:650;letter-spacing:0.09em;text-transform:uppercase;color:var(--car-dim);margin:0;}.pill-btn.svelte-tn7o46 {margin-left:auto;display:inline-flex;align-items:center;gap:0.25rem;padding:0.18rem 0.55rem;border-radius:99px;font-size:0.65rem;font-weight:600;color:var(--car-ev);background:rgba(76, 201, 255, 0.1);border:1px solid rgba(76, 201, 255, 0.26);white-space:nowrap;transition:background 140ms ease;}.pill-btn.svelte-tn7o46:hover {background:rgba(76, 201, 255, 0.2);}.panel-body.svelte-tn7o46 {flex:1;min-height:0;display:flex;flex-direction:column;}

	/* Key-Value Rows */.kv.svelte-tn7o46 {display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.28rem 0;font-size:0.75rem;border-bottom:1px solid rgba(255, 255, 255, 0.055);flex-shrink:0;}.kv.svelte-tn7o46:last-child {border-bottom:0;}.kv.svelte-tn7o46 .k:where(.svelte-tn7o46),
	.kv.svelte-tn7o46 .k-link:where(.svelte-tn7o46) {color:var(--car-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:inherit;padding:0;text-align:left;}.kv.svelte-tn7o46 .k-link:where(.svelte-tn7o46):hover {color:#f3f7fb;}.kv.text.svelte-tn7o46 .k:where(.svelte-tn7o46) {flex-shrink:0;}.kv.svelte-tn7o46 .v:where(.svelte-tn7o46) {text-align:right;font-weight:500;}.kv.svelte-tn7o46 .v.ev:where(.svelte-tn7o46) {color:var(--car-ev);}.kv.svelte-tn7o46 .v.ok:where(.svelte-tn7o46) {color:var(--car-ok);}.kv.svelte-tn7o46 .v.warn:where(.svelte-tn7o46) {color:var(--car-warn);}.kv.svelte-tn7o46 .v.dim:where(.svelte-tn7o46) {color:var(--car-dim);}.link.svelte-tn7o46 {padding:0;font-size:inherit;text-decoration:underline dotted rgba(255, 255, 255, 0.4);text-underline-offset:3px;}

	/* Toggle Switch */.toggle.svelte-tn7o46 {position:relative;flex-shrink:0;width:2.1rem;height:1.18rem;padding:0;border-radius:99px;background:rgba(255, 255, 255, 0.16);transition:background 160ms ease;}.toggle.svelte-tn7o46::after {content:'';position:absolute;top:2px;left:2px;width:0.92rem;height:0.92rem;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0, 0, 0, 0.35);transition:left 160ms ease;}.toggle.on.svelte-tn7o46 {background:var(--car-ev);}.toggle.heat.on.svelte-tn7o46 {background:var(--car-heat);}.toggle.on.svelte-tn7o46::after {left:calc(100% - 0.92rem - 2px);}

	/* ================= PANEL 1: CLIMATE ================= */.climate-hero.svelte-tn7o46 {display:grid;grid-template-columns:1fr auto;align-items:center;gap:0.5rem;padding:0.45rem 0.6rem;border-radius:0.8rem;background:rgba(0, 0, 0, 0.2);border:1px solid rgba(255, 255, 255, 0.06);margin-bottom:0.45rem;flex-shrink:0;}.cabin-metrics.svelte-tn7o46 {display:flex;align-items:baseline;gap:0.7rem;min-width:0;}.metric-big.svelte-tn7o46 .val:where(.svelte-tn7o46) {font-size:1.25rem;font-weight:400;line-height:1.05;}.metric-big.svelte-tn7o46 .lbl:where(.svelte-tn7o46) {font-size:0.65rem;color:var(--car-dim);margin-top:0.12rem;white-space:nowrap;}.thermostat.svelte-tn7o46 {display:flex;align-items:center;gap:0.28rem;background:rgba(255, 255, 255, 0.06);border:1px solid var(--car-border);border-radius:0.72rem;padding:0.22rem 0.28rem;}.thermostat.active.svelte-tn7o46 {background:rgba(76, 201, 255, 0.14);border-color:var(--car-ev-border);}.t-step.svelte-tn7o46 {width:1.45rem;height:1.45rem;border-radius:0.45rem;display:grid;place-items:center;background:rgba(255, 255, 255, 0.08);font-size:0.92rem;font-weight:600;transition:background 120ms ease;}.t-step.svelte-tn7o46:hover:not(:disabled) {background:rgba(255, 255, 255, 0.16);}.t-target.svelte-tn7o46 {min-width:2.85rem;text-align:center;padding:0 0.1rem;}.t-target.svelte-tn7o46 .deg:where(.svelte-tn7o46) {font-size:0.85rem;font-weight:650;line-height:1.1;}.t-target.svelte-tn7o46 .mode:where(.svelte-tn7o46) {font-size:0.58rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--car-dim);}.thermostat.active.svelte-tn7o46 .t-target:where(.svelte-tn7o46) .mode:where(.svelte-tn7o46) {color:var(--car-ev);}

	/* Seat Matrix */.seat-matrix.svelte-tn7o46 {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:0.38rem;margin-bottom:0.38rem;flex-shrink:0;}.seat-card.svelte-tn7o46 {background:rgba(0, 0, 0, 0.18);border:1px solid rgba(255, 255, 255, 0.06);border-radius:0.68rem;padding:0.38rem 0.42rem;display:flex;flex-direction:column;gap:0.25rem;}.seat-title.svelte-tn7o46 {font-size:0.65rem;font-weight:600;color:var(--car-dim);}.seat-ctrl.svelte-tn7o46 {display:flex;align-items:center;gap:0.25rem;}.seat-ctrl.heat.svelte-tn7o46 ha-icon {color:var(--car-heat);}.seat-ctrl.vent.svelte-tn7o46 ha-icon {color:var(--car-ev);}.seg-mini.svelte-tn7o46 {flex:1;display:grid;grid-template-columns:repeat(4, minmax(0, 1fr));background:rgba(0, 0, 0, 0.28);border-radius:0.42rem;padding:2px;gap:1px;}.seg-mini.svelte-tn7o46 button:where(.svelte-tn7o46) {font-size:0.62rem;font-weight:600;padding:0.12rem 0;border-radius:0.32rem;color:var(--car-dim);transition:all 120ms ease;}.seg-mini.svelte-tn7o46 button.sel:where(.svelte-tn7o46) {background:rgba(255, 255, 255, 0.16);color:#fff;}.seat-ctrl.heat.svelte-tn7o46 .seg-mini:where(.svelte-tn7o46) button.sel.lvl:where(.svelte-tn7o46) {background:var(--car-heat-soft);color:#ffb18d;box-shadow:inset 0 0 0 1px rgba(255, 126, 71, 0.45);}.seat-ctrl.vent.svelte-tn7o46 .seg-mini:where(.svelte-tn7o46) button.sel.lvl:where(.svelte-tn7o46) {background:var(--car-cool-soft);color:#9ce3ff;box-shadow:inset 0 0 0 1px rgba(76, 201, 255, 0.45);}

	/* ================= PANEL 2: BODY & TIRES ================= */.topview-stage.svelte-tn7o46 {display:grid;grid-template-columns:minmax(0, 1fr) auto minmax(0, 1fr);align-items:center;gap:0.4rem;padding:0.1rem 0 0.55rem;flex-shrink:0;}.top.svelte-tn7o46 {height:7.7rem;}.tire-col.svelte-tn7o46 {display:flex;flex-direction:column;justify-content:space-between;gap:0.85rem;position:relative;z-index:1;}.tire-col.right.svelte-tn7o46 {text-align:right;}.tire-pill.svelte-tn7o46 {background:rgba(0, 0, 0, 0.22);border:1px solid rgba(255, 255, 255, 0.07);border-radius:0.62rem;padding:0.3rem 0.45rem;font-size:0.68rem;white-space:nowrap;}.tire-pill.empty.svelte-tn7o46 {visibility:hidden;}.tire-pill.warn.svelte-tn7o46 {border-color:rgba(245, 190, 79, 0.45);background:var(--car-warn-soft);}.tire-pill.bad.svelte-tn7o46 {border-color:rgba(255, 107, 107, 0.5);background:var(--car-bad-soft);}.tire-pill.svelte-tn7o46 .p:where(.svelte-tn7o46) {font-size:0.82rem;font-weight:650;color:#f3f7fb;}.tire-pill.svelte-tn7o46 .p:where(.svelte-tn7o46) .u:where(.svelte-tn7o46) {font-size:0.62rem;font-weight:400;color:var(--car-dim);}.tire-pill.warn.svelte-tn7o46 .p:where(.svelte-tn7o46) {color:var(--car-warn);}.tire-pill.bad.svelte-tn7o46 .p:where(.svelte-tn7o46) {color:var(--car-bad);}.tire-pill.svelte-tn7o46 .meta:where(.svelte-tn7o46) {font-size:0.62rem;color:var(--car-dim);margin-top:1px;}.body-status.svelte-tn7o46 {display:flex;align-items:center;gap:0.4rem;font-size:0.72rem;font-weight:500;padding:0.32rem 0.5rem;border-radius:0.56rem;margin-bottom:0.3rem;flex-shrink:0;}.body-status.svelte-tn7o46 span:where(.svelte-tn7o46) {display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden;}.body-status.ok.svelte-tn7o46 {background:var(--car-ok-soft);color:var(--car-ok);}.body-status.warn.svelte-tn7o46 {background:var(--car-warn-soft);color:var(--car-warn);}.body-status.bad.svelte-tn7o46 {background:var(--car-bad-soft);color:var(--car-bad);}.cover-ctrl.svelte-tn7o46 {display:inline-flex;background:rgba(0, 0, 0, 0.28);border:1px solid rgba(255, 255, 255, 0.08);border-radius:0.5rem;padding:2px;gap:2px;flex-shrink:0;}.cover-ctrl.svelte-tn7o46 button:where(.svelte-tn7o46) {font-size:0.66rem;font-weight:500;padding:0.14rem 0.5rem;border-radius:0.38rem;color:var(--car-dim);transition:all 130ms ease;}.cover-ctrl.svelte-tn7o46 button.sel:where(.svelte-tn7o46) {background:rgba(255, 255, 255, 0.16);color:#fff;}.cover-ctrl.svelte-tn7o46 button.sel.open:where(.svelte-tn7o46) {background:rgba(245, 190, 79, 0.24);color:#ffd67a;}

	/* ================= PANEL 3: CHARGING ================= */.time-range.svelte-tn7o46 {display:inline-flex;align-items:center;gap:0.25rem;flex-shrink:0;}.time-input.svelte-tn7o46 {background:rgba(0, 0, 0, 0.32);border:1px solid rgba(255, 255, 255, 0.14);border-radius:0.45rem;padding:0.14rem 0.3rem;font-size:0.72rem;font-weight:600;color:#fff;width:4.5rem;text-align:center;color-scheme:dark;}.time-input.svelte-tn7o46:focus {outline:none;border-color:var(--car-ev);}

	/* ================= PANEL 4: DRIVING ================= */.split-bar.svelte-tn7o46 {display:flex;height:0.5rem;border-radius:99px;overflow:hidden;background:rgba(255, 255, 255, 0.08);margin:0.25rem 0 0.3rem;flex-shrink:0;}.split-bar.svelte-tn7o46 i:where(.svelte-tn7o46) {display:block;height:100%;}.split-bar.svelte-tn7o46 .ev:where(.svelte-tn7o46) {background:linear-gradient(90deg, #2b9cff, #63dbff);}.split-bar.svelte-tn7o46 .fuel:where(.svelte-tn7o46) {background:linear-gradient(90deg, #e08338, #f7bd72);}.split-legend.svelte-tn7o46 {display:flex;justify-content:space-between;font-size:0.7rem;color:var(--car-dim);margin-bottom:0.35rem;flex-shrink:0;}.split-legend.svelte-tn7o46 span:where(.svelte-tn7o46) {display:inline-flex;align-items:center;gap:0.2rem;}

	/* ================= PANEL 5: LOCATION ================= */.map-card.svelte-tn7o46 {position:relative;display:block;width:100%;height:6.5rem;margin-bottom:0.38rem;padding:0;border:1px solid rgba(255, 255, 255, 0.1);border-radius:0.8rem;overflow:hidden;background:linear-gradient(150deg, #1b313a 0%, #11222b 100%);}.map-cta.svelte-tn7o46 {position:absolute;right:0.45rem;bottom:0.45rem;z-index:2;font-size:0.65rem;font-weight:600;padding:0.18rem 0.5rem;border-radius:99px;background:rgba(10, 18, 26, 0.78);backdrop-filter:blur(6px);border:1px solid rgba(255, 255, 255, 0.16);color:#fff;}

	/* ================= PANEL 6: SERVICE ================= */.health-pills.svelte-tn7o46 {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:0.38rem;margin-bottom:0.38rem;flex-shrink:0;}.health-pill.svelte-tn7o46 {background:rgba(0, 0, 0, 0.2);border:1px solid rgba(255, 255, 255, 0.06);border-radius:0.62rem;padding:0.38rem 0.5rem;}.health-pill.svelte-tn7o46 .top:where(.svelte-tn7o46) {display:flex;justify-content:space-between;gap:0.3rem;font-size:0.65rem;color:var(--car-dim);margin-bottom:0.26rem;height:auto;}.health-pill.svelte-tn7o46 .top:where(.svelte-tn7o46) b:where(.svelte-tn7o46) {color:var(--car-ok);font-weight:650;white-space:nowrap;}.health-pill.warn.svelte-tn7o46 .top:where(.svelte-tn7o46) b:where(.svelte-tn7o46) {color:var(--car-warn);}.health-pill.bad.svelte-tn7o46 .top:where(.svelte-tn7o46) b:where(.svelte-tn7o46) {color:var(--car-bad);}.mini-bar.svelte-tn7o46 {height:4px;border-radius:99px;background:rgba(255, 255, 255, 0.09);overflow:hidden;}.mini-bar.svelte-tn7o46 > i:where(.svelte-tn7o46) {display:block;height:100%;background:var(--car-ok);border-radius:99px;}.health-pill.warn.svelte-tn7o46 .mini-bar:where(.svelte-tn7o46) > i:where(.svelte-tn7o46) {background:var(--car-warn);}.health-pill.bad.svelte-tn7o46 .mini-bar:where(.svelte-tn7o46) > i:where(.svelte-tn7o46) {background:var(--car-bad);}

	/* ================= FOOTER ================= */.foot.svelte-tn7o46 {display:flex;justify-content:space-between;gap:1rem;margin-top:0.65rem;color:var(--car-muted);font-size:0.69rem;flex-shrink:0;}

	/* ================= MEDIUM CONTAINER (2-col bento) ================= */
	@container (max-width: 1080px) {.layout.svelte-tn7o46 {grid-template-columns:clamp(16.5rem, 34%, 22rem) 1fr;gap:0.65rem;}.bento.svelte-tn7o46 {grid-template-columns:repeat(2, minmax(0, 1fr));gap:0.55rem;}
	}

	/* ================= NARROW CONTAINER / PHONE ================= */
	@container (max-width: 760px) {.layout.svelte-tn7o46 {display:flex;flex-direction:column;}.hero-stage.svelte-tn7o46 {height:10.5rem;max-height:none;}.bento.svelte-tn7o46 {grid-template-columns:1fr;}.map-card.svelte-tn7o46 {height:8rem;}.foot.svelte-tn7o46 {flex-direction:column;gap:0.2rem;}
	}`
};
function Pu(e, t) {
  mr(t, !0), Ar(e, Ou);
  const r = (j, L = He, Q = He, Ee = He, Ne) => {
    let et = /* @__PURE__ */ pn(() => Gl(Ne?.(), !1));
    var tt = Wt(), ze = Ye(tt);
    {
      var Se = (Je) => {
        var We = Bv(), De = h(We), rt = J(De, !0), Xe = f(De, 2);
        let Oe;
        z(() => {
          R(rt, L()), Oe = ye(Xe, 1, "toggle svelte-tn7o46", null, Oe, { on: Ee(), heat: n(et), busy: G[Q()] }), te(Xe, "aria-checked", Ee()), te(Xe, "aria-label", L()), Xe.disabled = n(u);
        }), we("click", Xe, () => bs(Q())), k(Je, We);
      };
      O(ze, (Je) => {
        n(i)?.ids[Q()] && Ee() !== void 0 && Je(Se);
      });
    }
    k(j, tt);
  }, a = (j, L = He, Q = He, Ee = He) => {
    var Ne = Wt(), et = Ye(Ne);
    {
      var tt = (ze) => {
        var Se = Vv(), Je = h(Se);
        {
          let De = /* @__PURE__ */ M(() => Q() === "heat" ? "mdi:car-seat-heater" : "mdi:fan");
          de(Je, {
            get icon() {
              return n(De);
            },
            size: "0.85rem"
          });
        }
        var We = f(Je, 2);
        _t(We, 22, () => L().options, (De) => De, (De, rt, Xe) => {
          var Oe = Zv();
          let At;
          var Xt = J(Oe, !0);
          z(
            (Gt) => {
              te(Oe, "aria-checked", L().value === rt), Oe.disabled = n(u), At = ye(Oe, 1, "svelte-tn7o46", null, At, {
                sel: L().value === rt,
                lvl: n(Xe) > 0,
                busy: G[`seat-${L().entity_id}`]
              }), R(Xt, Gt);
            },
            [() => As(n(Xe))]
          ), we("click", Oe, () => ws(L(), rt)), k(De, Oe);
        }), z(() => {
          ye(Se, 1, `seat-ctrl ${Q() ?? ""}`, "svelte-tn7o46"), te(We, "aria-label", Ee());
        }), k(ze, Se);
      };
      O(et, (ze) => {
        L() && ze(tt);
      });
    }
    k(j, Ne);
  }, o = (j, L = He, Q = He, Ee = He) => {
    var Ne = Wt(), et = Ye(Ne);
    {
      var tt = (ze) => {
        const Se = /* @__PURE__ */ M(() => Ee() !== "closed");
        var Je = Dv(), We = h(Je), De = J(We, !0), rt = f(We, 2);
        let Xe;
        var Oe = h(rt);
        let At;
        var Xt = J(Oe, !0), Gt = f(Oe, 2);
        let Br;
        var Zr = J(Gt, !0);
        z(
          (Vr, xn) => {
            R(De, L()), Xe = ye(rt, 1, "cover-ctrl svelte-tn7o46", null, Xe, { busy: G[`cover-${Q()}`] }), Oe.disabled = n(u), At = ye(Oe, 1, "svelte-tn7o46", null, At, { sel: !n(Se) }), R(Xt, Vr), Gt.disabled = n(u), Br = ye(Gt, 1, "svelte-tn7o46", null, Br, { sel: n(Se), open: n(Se) }), R(Zr, xn);
          },
          [
            () => n(s)("car_action_close"),
            () => n(s)("car_action_open")
          ]
        ), we("click", We, () => Wr(Q())), we("click", Oe, () => Ea(Q(), !1)), we("click", Gt, () => Ea(Q(), !0)), k(ze, Je);
      };
      O(et, (ze) => {
        n(i)?.ids[Q()] && Ee() !== void 0 && ze(tt);
      });
    }
    k(j, Ne);
  }, l = (j, L = He) => {
    const Q = /* @__PURE__ */ M(() => ks(L()));
    var Ee = Wt(), Ne = Ye(Ee);
    {
      var et = (ze) => {
        var Se = Uv();
        let Je;
        var We = h(Se), De = h(We), rt = f(We, 2), Xe = J(rt);
        z(
          (Oe, At, Xt) => {
            Je = ye(Se, 1, "tire-pill svelte-tn7o46", null, Je, {
              warn: n(Q).level === "low",
              bad: n(Q).level === "flat"
            }), R(De, `${Oe ?? ""} `), R(Xe, `${At ?? ""}${Xt ?? ""}`);
          },
          [
            () => g(n(Q).pressure, 2),
            () => n(s)(ys[L()]),
            () => n(Q).temperature !== void 0 ? ` · ${g(n(Q).temperature)} °C` : ""
          ]
        ), k(ze, Se);
      }, tt = (ze) => {
        var Se = qv();
        k(ze, Se);
      };
      O(Ne, (ze) => {
        n(Q) ? ze(et) : ze(tt, -1);
      });
    }
    k(j, Ee);
  };
  let c = /* @__PURE__ */ M(() => hv(t.config?.language || t.hass?.locale?.language || t.hass?.language)), s = /* @__PURE__ */ M(() => mv(n(c))), v = /* @__PURE__ */ M(() => {
    const j = t.hass?.states, L = t.hass?.entities;
    if (t.config?.entity_prefix) {
      const Ne = qd(j, t.config.entity_prefix), et = t.config.entity_prefix.replace(/_+$/, "");
      return {
        registry: Ne,
        deviceId: et,
        deviceName: t.config.name || "Geely"
      };
    }
    const Q = Dd(L, t.config?.device_id);
    if (!Q)
      return {
        registry: L,
        deviceId: void 0,
        deviceName: t.config?.name
      };
    const Ee = t.config?.name || gs(t.hass?.devices?.[Q]);
    return { registry: L, deviceId: Q, deviceName: Ee };
  }), i = /* @__PURE__ */ M(() => n(v).deviceId ? rv(t.hass?.states, n(v).registry, n(v).deviceId, n(v).deviceName) : void 0), d = /* @__PURE__ */ M(() => n(i) ? fv(n(i)) : {}), u = /* @__PURE__ */ M(() => n(i)?.driving ?? !1), m = /* @__PURE__ */ M(() => n(i) ? Object.keys(n(i).ids).length > 0 : !1), w = /* @__PURE__ */ it(mt(Date.now()));
  Ad(() => {
    const j = setInterval(() => at(w, Date.now(), !0), 3e4);
    return () => clearInterval(j);
  });
  const g = (j, L = 0) => j === void 0 ? "" : new Intl.NumberFormat(n(c), { maximumFractionDigits: L }).format(j), y = (j) => j === void 0 ? "" : new Date(j).toLocaleTimeString(n(c), { hour: "2-digit", minute: "2-digit" }), b = (j) => {
    if (j === void 0) return "";
    const L = Math.floor(j / 60), Q = Math.round(j % 60);
    return L ? `${L} h ${Q} min` : `${Q} min`;
  }, A = (j) => {
    if (j === void 0) return "";
    const L = Math.round((j - n(w)) / 6e4), Q = new Intl.RelativeTimeFormat(n(c), { numeric: "auto", style: "short" });
    return Math.abs(L) < 60 ? Q.format(L, "minute") : Math.abs(L) < 2880 ? Q.format(Math.round(L / 60), "hour") : Q.format(Math.round(L / 1440), "day");
  };
  let C = /* @__PURE__ */ M(() => n(i) ? n(i).chargeDoneAt ?? (n(i).timeToFull !== void 0 ? n(w) + n(i).timeToFull * 6e4 : void 0) : void 0);
  const T = { home: "car_home", not_home: "car_away" };
  let E = /* @__PURE__ */ M(() => n(i)?.zone === void 0 ? void 0 : T[n(i).zone] ? n(s)(T[n(i).zone]) : n(i).zone), ae = /* @__PURE__ */ M(() => n(i) ? n(i).openings.map((j) => n(s)(hs[j])).join(", ") : ""), fe = /* @__PURE__ */ M(() => n(i) ? nv(n(i), n(s)) : { level: "ok", text: "" }), I = /* @__PURE__ */ M(() => n(i) ? av(n(i)) : []);
  const B = {
    ok: "mdi:check-circle",
    warn: "mdi:lock-open-variant",
    bad: "mdi:alert-circle"
  };
  let oe = /* @__PURE__ */ M(() => n(i) ? n(i).charging ? "rgba(76, 201, 255, 0.26)" : n(i).switches.defrost || n(i).climateOn ? "rgba(255, 126, 71, 0.22)" : n(i).allClosed ? "rgba(91, 224, 157, 0.16)" : "rgba(255, 107, 107, 0.22)" : "rgba(76, 201, 255, 0.16)"), G = mt({}), H = /* @__PURE__ */ it(void 0), re;
  function je(j) {
    at(H, j, !0), clearTimeout(re), re = setTimeout(() => at(H, void 0), 4500);
  }
  async function ge(j, L) {
    if (!(!L || !t.hass || G[j])) {
      G[j] = !0;
      try {
        await t.hass.callService(L.domain, L.service, L.data);
      } catch (Q) {
        const Ee = Q;
        je(`${n(s)("car_failed")}: ${Ee?.message ?? Ee?.code ?? String(Q)}`);
      } finally {
        G[j] = !1;
      }
    }
  }
  let ee = /* @__PURE__ */ it(void 0);
  ha(() => {
    n(i)?.targetTemp !== void 0 && at(ee, n(i).targetTemp, !0);
  });
  let Re = /* @__PURE__ */ M(() => n(ee) ?? n(i)?.targetTemp ?? 21.5), Ve = /* @__PURE__ */ M(() => n(i)?.minTemp ?? 16), It = /* @__PURE__ */ M(() => n(i)?.maxTemp ?? 30), ct = /* @__PURE__ */ M(() => n(i)?.tempStep ?? 0.5);
  function Jt(j) {
    if (n(u) || !n(i)?.ids.climate) return;
    const L = Math.min(n(It), Math.max(n(Ve), Number((n(Re) + j * n(ct)).toFixed(1))));
    at(ee, L, !0), ge("climate-temp", lv(n(i).ids.climate, L));
  }
  let Qe = /* @__PURE__ */ it(void 0), bt;
  function U(j) {
    const L = n(d)[j];
    if (!(!L || n(u))) {
      if (L.confirm && n(Qe) !== j) {
        at(Qe, j, !0), clearTimeout(bt), bt = setTimeout(() => at(Qe, void 0), ov);
        return;
      }
      at(Qe, void 0), clearTimeout(bt), ge(j, L.call);
    }
  }
  const ve = {
    lock: { icon: "mdi:lock-open-variant-outline", label: "car_unlock" },
    climate: { icon: "mdi:fan", label: "car_climate_action" },
    defrost: {
      icon: "mdi:car-defrost-front",
      label: "car_defrost_action",
      heat: !0
    },
    seat: {
      icon: "mdi:car-seat-heater",
      label: "car_seat_action",
      heat: !0
    },
    ventilate: {
      icon: "mdi:window-shutter-open",
      label: "car_ventilate_action"
    },
    trunk: { icon: "mdi:car-back", label: "car_trunk_action" },
    find: { icon: "mdi:car-search-outline", label: "car_find_action" },
    charging: { icon: "mdi:ev-station", label: "car_charging_action" }
  }, Pe = (j) => j === "lock" && n(i)?.locked === !1 ? { icon: "mdi:lock-outline", label: "car_lock", heat: !1 } : ve[j], bs = (j) => ge(j, n(i)?.ids[j] ? sv(n(i).ids[j]) : void 0), As = (j) => j === 0 ? n(s)("car_off") : String(j);
  function ws(j, L) {
    n(u) || !j || j.value === L || ge(`seat-${j.entity_id}`, ms(j.entity_id, L));
  }
  function Ea(j, L) {
    const Q = n(i)?.ids[j];
    n(u) || !Q || ge(`cover-${j}`, cv(Q, L));
  }
  function za(j, L) {
    const Q = n(i)?.ids[j];
    n(u) || !Q || !L || ge(`time-${j}`, dv(Q, L));
  }
  const ys = {
    fl: "car_tire_fl",
    fr: "car_tire_fr",
    rl: "car_tire_rl",
    rr: "car_tire_rr"
  }, ks = (j) => n(i)?.tires.find((L) => L.position === j);
  let Sa = /* @__PURE__ */ M(() => {
    if (n(i))
      return n(i).charging ? `${n(s)("car_charging_now")} (${n(i).dc ? "DC" : "AC"})` : n(i).plugged ? n(s)("car_plugged") : n(i).chargeConnection === void 0 ? void 0 : n(s)("car_unplugged");
  }), xs = /* @__PURE__ */ M(() => {
    if (!n(i) || n(i).scheduledTripWeekly === void 0 && n(i).scheduledTripOneOff === void 0) return;
    const j = [];
    return n(i).scheduledTripWeekly && j.push(n(s)("car_scheduled_trip_weekly")), n(i).scheduledTripOneOff && j.push(n(s)("car_scheduled_trip_one_off")), j.length ? j.join(" · ") : n(s)("car_inactive");
  }), Cs = /* @__PURE__ */ M(() => {
    if (!n(i)) return;
    const j = [];
    if (n(i).packPower !== void 0 && j.push(`${g(n(i).packPower, 1)} kW`), n(i).dc && (n(i).dcChargeVoltage || n(i).dcChargeCurrent)) {
      const L = [
        n(i).dcChargeVoltage ? `${g(n(i).dcChargeVoltage)} V` : "",
        n(i).dcChargeCurrent ? `${g(n(i).dcChargeCurrent, 1)} A` : ""
      ].filter(Boolean);
      L.length && j.push(`${L.join(" / ")} DC`);
    } else if (n(i).dischargeVoltage || n(i).dischargeCurrent) {
      const L = [
        n(i).dischargeVoltage ? `${g(n(i).dischargeVoltage)} V` : "",
        n(i).dischargeCurrent ? `${g(n(i).dischargeCurrent, 1)} A` : ""
      ].filter(Boolean);
      L.length && j.push(L.join(" / "));
    } else n(i).chargeVoltage !== void 0 && j.push(`${g(n(i).chargeVoltage)} V AC`);
    return j.length ? j.join(" · ") : void 0;
  }), tr = /* @__PURE__ */ M(() => {
    if (!n(i)) return;
    const j = n(i).kmOnBattery ?? 0, L = n(i).kmOnFuel ?? 0, Q = j + L;
    return Q > 0 ? { battery: j, fuel: L, share: j / Q * 100 } : void 0;
  }), js = /* @__PURE__ */ M(() => !!(n(i) && (n(i).seatHeatDriver || n(i).seatHeatPassenger || n(i).seatVentDriver || n(i).seatVentPassenger))), Ms = /* @__PURE__ */ M(() => n(i) ? [
    n(i).averageConsumption !== void 0 ? `${g(n(i).averageConsumption, 1)} kWh` : "",
    n(i).fuelConsumption !== void 0 ? `${g(n(i).fuelConsumption, 1)} L` : ""
  ].filter(Boolean).join(" · ") : ""), Ts = /* @__PURE__ */ M(() => n(i) ? [
    n(i).averageSpeed !== void 0 ? `${g(n(i).averageSpeed)} km/h` : "",
    n(i).tripInProgress ? n(s)("car_trip_in_progress") : n(i).efficiency !== void 0 && n(i).efficiency > 0 ? `${g(n(i).efficiency, 1)}` : ""
  ].filter(Boolean).join(" · ") : "");
  const Wr = (j) => {
    const L = n(i)?.ids[j];
    L && t.onMoreInfo?.(L);
  };
  let Rs = /* @__PURE__ */ M(() => t.config?.show_header !== !1), Es = /* @__PURE__ */ M(() => t.config?.show_chips !== !1), zs = /* @__PURE__ */ M(() => t.config?.show_footer !== !1);
  var La = Iu(), Ss = h(La);
  {
    var Ls = (j) => {
      var L = Qv(), Q = h(L), Ee = h(Q);
      de(Ee, { icon: "mdi:car-electric-outline", size: "1.5rem" });
      var Ne = f(Q, 2), et = J(Ne, !0), tt = f(Ne, 2), ze = J(tt, !0);
      z(
        (Se, Je) => {
          R(et, Se), R(ze, Je);
        },
        [
          () => n(s)("car_not_found"),
          () => n(s)("car_not_found_hint")
        ]
      ), k(j, L);
    }, Is = (j) => {
      var L = Lu(), Q = Ye(L);
      {
        var Ee = (p) => {
          var x = Kv(), S = h(x);
          de(S, { icon: "mdi:alert-circle", size: "1rem" });
          var F = f(S, 2), V = J(F, !0);
          z(() => R(V, n(H))), k(p, x);
        };
        O(Q, (p) => {
          n(H) && p(Ee);
        });
      }
      var Ne = f(Q, 2);
      {
        var et = (p) => {
          var x = $v(), S = h(x), F = h(S);
          de(F, { icon: "mdi:car-electric-outline", size: "1.35rem" });
          var V = f(S, 2), q = h(V), X = J(q, !0), K = f(q, 2), _ = h(K);
          let Y;
          var D = f(_, 2), Z = J(D, !0), W = f(V, 2);
          {
            var ne = (le) => {
              var ie = _v();
              let N;
              var $ = h(ie);
              de($, { icon: "mdi:refresh", size: "1.1rem" }), z(
                (ce, be) => {
                  N = ye(ie, 1, "iconbtn svelte-tn7o46", null, N, { spin: G.refresh }), te(ie, "aria-label", ce), te(ie, "title", be);
                },
                [() => n(s)("car_refresh"), () => n(s)("car_refresh")]
              ), we("click", ie, () => ge("refresh", vv(n(i)))), k(le, ie);
            };
            O(W, (le) => {
              n(i).ids.refresh_data && le(ne);
            });
          }
          z(
            (le) => {
              R(X, n(i).name), Y = ye(_, 1, "live-dot svelte-tn7o46", null, Y, { offline: n(i).connected === !1 }), R(Z, le);
            },
            [
              () => [
                n(i).reportedAt !== void 0 ? `${n(s)("car_reported")} ${A(n(i).reportedAt)}` : "",
                n(i).totalKm !== void 0 ? `${n(s)("car_total")} ${g(n(i).totalKm)} km` : ""
              ].filter(Boolean).join(" · ")
            ]
          ), k(p, x);
        };
        O(Ne, (p) => {
          n(Rs) && p(et);
        });
      }
      var tt = f(Ne, 2);
      {
        var ze = (p) => {
          var x = ru(), S = h(x);
          {
            var F = (se) => {
              var Ae = Fi();
              let xe;
              var me = h(Ae);
              {
                let nt = /* @__PURE__ */ M(() => n(i).allLocked ? "mdi:lock" : "mdi:lock-open-variant");
                de(me, {
                  get icon() {
                    return n(nt);
                  },
                  size: "0.85rem"
                });
              }
              var Me = f(me);
              z(
                (nt) => {
                  xe = ye(Ae, 1, "chip svelte-tn7o46", null, xe, { ok: n(i).allLocked, warn: !n(i).allLocked }), R(Me, ` ${nt ?? ""}`);
                },
                [
                  () => n(i).allLocked ? n(s)("car_locked") : n(s)("car_unlocked")
                ]
              ), k(se, Ae);
            };
            O(S, (se) => {
              n(i).locked !== void 0 && se(F);
            });
          }
          var V = f(S, 2);
          let q;
          var X = h(V);
          de(X, { icon: "mdi:car-door", size: "0.85rem" });
          var K = f(X, 2), _ = J(K, !0), Y = f(V, 2);
          {
            var D = (se) => {
              var Ae = eu(), xe = h(Ae);
              de(xe, { icon: "mdi:ev-plug-type2", size: "0.85rem" });
              var me = f(xe);
              z((Me) => R(me, ` ${Me ?? ""}`), [
                () => n(i).charging ? n(s)("car_charging_now") : n(s)("car_plugged")
              ]), k(se, Ae);
            };
            O(Y, (se) => {
              n(i).plugged && se(D);
            });
          }
          var Z = f(Y, 2);
          {
            var W = (se) => {
              var Ae = Nn(), xe = h(Ae);
              {
                let Me = /* @__PURE__ */ M(() => n(i).zone === "home" ? "mdi:home" : "mdi:road-variant");
                de(xe, {
                  get icon() {
                    return n(Me);
                  },
                  size: "0.85rem"
                });
              }
              var me = f(xe);
              z(() => R(me, ` ${n(E) ?? ""}`)), k(se, Ae);
            };
            O(Z, (se) => {
              n(E) && se(W);
            });
          }
          var ne = f(Z, 2);
          {
            var le = (se) => {
              var Ae = Nn(), xe = h(Ae);
              de(xe, { icon: "mdi:car-brake-parking", size: "0.85rem" });
              var me = f(xe, 1, !0);
              z((Me) => R(me, Me), [() => n(s)("car_park_brake")]), k(se, Ae);
            };
            O(ne, (se) => {
              n(i).parkBrake && se(le);
            });
          }
          var ie = f(ne, 2);
          {
            var N = (se) => {
              var Ae = Nn(), xe = h(Ae);
              de(xe, { icon: "mdi:thermometer", size: "0.85rem" });
              var me = f(xe);
              z(
                (Me, nt) => R(me, `${Me ?? ""}
						${nt ?? ""} °C`),
                [() => n(s)("car_outside"), () => g(n(i).outside)]
              ), k(se, Ae);
            };
            O(ie, (se) => {
              n(i).outside !== void 0 && se(N);
            });
          }
          var $ = f(ie, 2);
          {
            var ce = (se) => {
              var Ae = Fi();
              let xe;
              var me = h(Ae);
              de(me, { icon: "mdi:car-tire-alert", size: "0.85rem" });
              var Me = f(me, 1, !0);
              z(
                (nt) => {
                  xe = ye(Ae, 1, "chip svelte-tn7o46", null, xe, {
                    warn: n(i).lowTire === "low",
                    bad: n(i).lowTire === "flat"
                  }), R(Me, nt);
                },
                [() => n(s)("car_low_tire")]
              ), k(se, Ae);
            };
            O($, (se) => {
              n(i).lowTire !== "ok" && se(ce);
            });
          }
          var be = f($, 2);
          {
            var wt = (se) => {
              var Ae = tu(), xe = h(Ae);
              de(xe, { icon: "mdi:cloud-off-outline", size: "0.85rem" });
              var me = f(xe, 1, !0);
              z((Me) => R(me, Me), [() => n(s)("car_offline")]), k(se, Ae);
            };
            O(be, (se) => {
              n(i).connected === !1 && se(wt);
            });
          }
          z(
            (se) => {
              q = ye(V, 1, "chip svelte-tn7o46", null, q, { ok: n(i).allClosed, bad: !n(i).allClosed }), te(V, "title", n(i).allClosed ? void 0 : n(ae)), R(_, se);
            },
            [
              () => n(i).allClosed ? n(s)("car_all_closed") : `${n(s)("car_open")}: ${n(ae)}`
            ]
          ), k(p, x);
        };
        O(tt, (p) => {
          n(Es) && p(ze);
        });
      }
      var Se = f(tt, 2), Je = h(Se), We = h(Je);
      let De;
      var rt = h(We);
      {
        var Xe = (p) => {
          var x = Yi(), S = h(x);
          de(S, {
            icon: "mdi:steering",
            size: "0.85rem",
            style: "color: var(--car-warn)"
          });
          var F = f(S, 2), V = J(F);
          z((q, X) => R(V, `${q ?? ""}${X ?? ""}`), [
            () => n(s)("car_driving"),
            () => n(i).speed !== void 0 ? ` · ${g(n(i).speed)} km/h` : ""
          ]), k(p, x);
        }, Oe = (p) => {
          var x = Yi(), S = h(x);
          {
            let q = /* @__PURE__ */ M(() => n(i).allLocked ? "mdi:lock" : "mdi:lock-open-variant"), X = /* @__PURE__ */ M(() => n(i).allLocked ? "var(--car-ok)" : "var(--car-warn)");
            de(S, {
              get icon() {
                return n(q);
              },
              size: "0.85rem",
              get style() {
                return `color: ${n(X) ?? ""}`;
              }
            });
          }
          var F = f(S, 2), V = J(F, !0);
          z((q) => R(V, q), [
            () => [
              n(i).locked !== void 0 ? n(i).allLocked ? n(s)("car_locked") : n(s)("car_unlocked") : "",
              n(E) ?? ""
            ].filter(Boolean).join(" · ")
          ]), k(p, x);
        };
        O(rt, (p) => {
          n(i).driving ? p(Xe) : (n(i).locked !== void 0 || n(E)) && p(Oe, 1);
        });
      }
      var At = f(rt, 2);
      {
        var Xt = (p) => {
          var x = nu(), S = h(x);
          de(S, { icon: "mdi:ev-plug-type2", size: "0.85rem" });
          var F = f(S, 2), V = J(F, !0);
          z((q) => R(V, q), [
            () => n(i).charging && n(i).chargePower !== void 0 ? `${g(n(i).chargePower, 2)} kW ${n(i).dc ? "DC" : "AC"}` : n(s)("car_plugged")
          ]), k(p, x);
        };
        O(At, (p) => {
          n(i).plugged && p(Xt);
        });
      }
      var Gt = f(At, 2), Br = h(Gt);
      {
        let p = /* @__PURE__ */ M(() => t.config?.image);
        Tv(Br, {
          get src() {
            return n(p);
          },
          charging: !1,
          get alt() {
            return n(i).name;
          }
        });
      }
      var Zr = f(We, 2), Vr = h(Zr);
      {
        var xn = (p) => {
          var x = lu(), S = h(x), F = h(S), V = J(F, !0), q = f(F, 2), X = h(q), K = J(X, !0), _ = f(S, 2);
          {
            var Y = (D) => {
              var Z = su(), W = h(Z);
              {
                var ne = (N) => {
                  var $ = iu(), ce = h($);
                  {
                    var be = (me) => {
                      var Me = Ui(), nt = Ye(Me);
                      de(nt, {
                        icon: "mdi:lightning-bolt",
                        size: "0.8rem",
                        style: "color: var(--car-ev)"
                      });
                      var Cn = f(nt, 2), jn = J(Cn);
                      z((Mn) => R(jn, `${Mn ?? ""} km`), [() => g(n(i).electricRange)]), k(me, Me);
                    };
                    O(ce, (me) => {
                      n(i).electricRange !== void 0 && me(be);
                    });
                  }
                  var wt = f(ce, 2);
                  {
                    var se = (me) => {
                      var Me = au();
                      k(me, Me);
                    };
                    O(wt, (me) => {
                      n(i).electricRange !== void 0 && n(i).fuelRange !== void 0 && me(se);
                    });
                  }
                  var Ae = f(wt, 2);
                  {
                    var xe = (me) => {
                      var Me = Ui(), nt = Ye(Me);
                      de(nt, {
                        icon: "mdi:gas-station",
                        size: "0.8rem",
                        style: "color: var(--car-fuel)"
                      });
                      var Cn = f(nt, 2), jn = J(Cn);
                      z((Mn) => R(jn, `${Mn ?? ""} km`), [() => g(n(i).fuelRange)]), k(me, Me);
                    };
                    O(Ae, (me) => {
                      n(i).fuelRange !== void 0 && me(xe);
                    });
                  }
                  k(N, $);
                };
                O(W, (N) => {
                  (n(i).electricRange !== void 0 || n(i).fuelRange !== void 0) && N(ne);
                });
              }
              var le = f(W, 2);
              {
                var ie = (N) => {
                  var $ = ou(), ce = h($), be = f(ce), wt = J(be);
                  z(
                    (se, Ae) => {
                      R(ce, `${se ?? ""} `), R(wt, `${Ae ?? ""} km`);
                    },
                    [
                      () => n(s)("car_full_range"),
                      () => g(n(i).fullChargeRange)
                    ]
                  ), k(N, $);
                };
                O(le, (N) => {
                  n(i).fullChargeRange !== void 0 && N(ie);
                });
              }
              k(D, Z);
            };
            O(_, (D) => {
              (n(i).electricRange !== void 0 || n(i).fuelRange !== void 0 || n(i).fullChargeRange !== void 0) && D(Y);
            });
          }
          z(
            (D, Z) => {
              R(V, D), R(K, Z);
            },
            [
              () => n(s)("car_total_range"),
              () => g(n(i).totalRange)
            ]
          ), k(p, x);
        };
        O(Vr, (p) => {
          n(i).totalRange !== void 0 && p(xn);
        });
      }
      var Ia = f(Vr, 2);
      {
        var Os = (p) => {
          var x = cu(), S = h(x), F = h(S);
          de(F, { icon: "mdi:battery-charging-50", size: "0.95rem" });
          var V = f(S, 2), q = h(V), X = h(q), K = h(X), _ = f(K), Y = J(_), D = f(X, 2);
          {
            var Z = (ie) => {
              var N = qi(), $ = J(N);
              z((ce, be) => R($, `${ce ?? ""} km ${be ?? ""}`), [
                () => g(n(i).electricRange),
                () => n(s)("car_electric")
              ]), k(ie, N);
            };
            O(D, (ie) => {
              n(i).electricRange !== void 0 && ie(Z);
            });
          }
          var W = f(q, 2), ne = h(W);
          let le;
          z(
            (ie, N, $) => {
              R(K, `${ie ?? ""} `), R(Y, `${N ?? ""} %`), le = xt(ne, "", le, { width: $ });
            },
            [
              () => n(s)("car_battery"),
              () => g(n(i).battery),
              () => `${Math.min(100, n(i).battery)}%`
            ]
          ), k(p, x);
        };
        O(Ia, (p) => {
          n(i).battery !== void 0 && p(Os);
        });
      }
      var Oa = f(Ia, 2);
      {
        var Ps = (p) => {
          var x = uu(), S = h(x), F = h(S);
          de(F, { icon: "mdi:gas-station", size: "0.95rem" });
          var V = f(S, 2), q = h(V), X = h(q), K = h(X), _ = f(K);
          {
            var Y = (N) => {
              var $ = du(), ce = J($);
              z((be) => R(ce, `${be ?? ""} %`), [() => g(n(i).fuelPercent)]), k(N, $);
            };
            O(_, (N) => {
              n(i).fuelPercent !== void 0 && N(Y);
            });
          }
          var D = f(_, 2);
          {
            var Z = (N) => {
              var $ = zn();
              z((ce) => R($, `· ${ce ?? ""} L`), [() => g(n(i).fuelLiters, 1)]), k(N, $);
            };
            O(D, (N) => {
              n(i).fuelLiters !== void 0 && N(Z);
            });
          }
          var W = f(X, 2);
          {
            var ne = (N) => {
              var $ = qi(), ce = J($);
              z((be) => R(ce, `${be ?? ""} km`), [() => g(n(i).fuelRange)]), k(N, $);
            };
            O(W, (N) => {
              n(i).fuelRange !== void 0 && N(ne);
            });
          }
          var le = f(q, 2);
          {
            var ie = (N) => {
              var $ = vu(), ce = h($);
              let be;
              z((wt) => be = xt(ce, "", be, { width: wt }), [() => `${Math.min(100, n(i).fuelPercent)}%`]), k(N, $);
            };
            O(le, (N) => {
              n(i).fuelPercent !== void 0 && N(ie);
            });
          }
          z((N) => R(K, `${N ?? ""} `), [() => n(s)("car_fuel")]), k(p, x);
        };
        O(Oa, (p) => {
          (n(i).fuelPercent !== void 0 || n(i).fuelLiters !== void 0) && p(Ps);
        });
      }
      var Ns = f(Oa, 2);
      {
        var Js = (p) => {
          var x = pu(), S = h(x);
          de(S, {
            icon: "mdi:lightning-bolt",
            size: "1.25rem",
            style: "color: var(--car-ev)"
          });
          var F = f(S, 2), V = h(F);
          {
            var q = (K) => {
              var _ = fu(), Y = Ye(_), D = h(Y), Z = J(D), W = f(D, 2), ne = J(W, !0), le = f(Y, 2), ie = J(le, !0);
              z(
                (N, $, ce, be) => {
                  R(Z, `${N ?? ""} ${$ ?? ""} kW`), R(ne, ce), R(ie, be);
                },
                [
                  () => n(s)("car_charging_label"),
                  () => g(n(i).chargePower, 2),
                  () => [
                    n(i).chargeCurrent !== void 0 ? `${g(n(i).chargeCurrent, 1)} A` : "",
                    n(i).chargeVoltage !== void 0 ? `${g(n(i).chargeVoltage)} V` : ""
                  ].filter(Boolean).map((N) => ` · ${N}`).join(""),
                  () => [
                    n(C) !== void 0 ? `${n(s)("car_full_at")} ${y(n(C))}` + (n(i).timeToFull !== void 0 ? ` (${n(s)("car_in")} ${b(n(i).timeToFull)})` : "") : "",
                    n(i).fullChargeRange !== void 0 ? `${n(s)("car_full_range")} ${g(n(i).fullChargeRange)} km` : ""
                  ].filter(Boolean).join(" · ")
                ]
              ), k(K, _);
            }, X = (K) => {
              var _ = gu(), Y = Ye(_), D = h(Y), Z = J(D, !0), W = f(Y, 2), ne = h(W);
              {
                var le = (N) => {
                  var $ = zn();
                  z((ce) => R($, `${ce ?? ""} ${n(i).scheduleStart ?? ""} – ${n(i).scheduleEnd ?? "" ?? ""}`), [() => n(s)("car_scheduled")]), k(N, $);
                }, ie = (N) => {
                  var $ = zn();
                  z((ce) => R($, ce), [() => n(s)("car_ready_to_charge")]), k(N, $);
                };
                O(ne, (N) => {
                  n(i).scheduledCharging && n(i).scheduleStart ? N(le) : N(ie, -1);
                });
              }
              z((N) => R(Z, N), [() => n(s)("car_plugged")]), k(K, _);
            };
            O(V, (K) => {
              n(i).charging ? K(q) : K(X, -1);
            });
          }
          k(p, x);
        };
        O(Ns, (p) => {
          n(i).plugged && p(Js);
        });
      }
      var Gs = f(Zr, 2);
      {
        var Hs = (p) => {
          var x = hu(), S = h(x);
          de(S, {
            icon: "mdi:steering",
            size: "1.5rem",
            style: "color: var(--car-warn)"
          });
          var F = f(S, 2), V = h(F), q = J(V), X = f(V, 2), K = J(X, !0);
          z(
            (_, Y, D) => {
              R(q, `${_ ?? ""}${Y ?? ""}`), R(K, D);
            },
            [
              () => n(s)("car_driving"),
              () => n(i).speed !== void 0 ? ` · ${g(n(i).speed)} km/h` : "",
              () => n(s)("car_driving_hint")
            ]
          ), k(p, x);
        }, Ws = (p) => {
          var x = bu();
          _t(x, 20, () => iv, (S) => S, (S, F) => {
            const V = /* @__PURE__ */ M(() => n(d)[F]);
            var q = Wt(), X = Ye(q);
            {
              var K = (_) => {
                const Y = /* @__PURE__ */ M(() => Pe(F));
                var D = mu();
                let Z;
                var W = h(D);
                de(W, {
                  get icon() {
                    return n(Y).icon;
                  },
                  size: "1.2rem"
                });
                var ne = f(W, 2), le = J(ne, !0);
                z(
                  (ie) => {
                    Z = ye(D, 1, "quick-btn svelte-tn7o46", null, Z, {
                      on: n(V).active && !n(Y).heat,
                      "heat-on": n(V).active && n(Y).heat,
                      confirm: n(Qe) === F,
                      busy: G[F]
                    }), R(le, ie);
                  },
                  [
                    () => n(Qe) === F ? n(s)("car_sure") : n(s)(n(Y).label)
                  ]
                ), we("click", D, () => U(F)), k(_, D);
              };
              O(X, (_) => {
                n(V) && _(K);
              });
            }
            k(S, q);
          }), k(p, x);
        };
        O(Gs, (p) => {
          n(u) ? p(Hs) : p(Ws, -1);
        });
      }
      var Bs = f(Je, 2), Pa = h(Bs), Na = h(Pa), Ja = h(Na);
      de(Ja, {
        icon: "mdi:air-conditioner",
        size: "0.95rem",
        style: "color: var(--car-ev)"
      });
      var Ga = f(Ja, 2), Zs = J(Ga, !0), Vs = f(Ga, 2);
      {
        var Ds = (p) => {
          var x = Au(), S = h(x);
          de(S, { icon: "mdi:tune-variant", size: "0.8rem" }), z(
            (F, V) => {
              te(x, "aria-label", F), te(x, "title", V);
            },
            [
              () => n(s)("car_climate_dialog"),
              () => n(s)("car_climate_dialog")
            ]
          ), we("click", x, () => Wr("climate")), k(p, x);
        };
        O(Vs, (p) => {
          n(i).ids.climate && p(Ds);
        });
      }
      var Xs = f(Na, 2), Ha = h(Xs);
      {
        var Fs = (p) => {
          var x = xu(), S = h(x), F = h(S);
          {
            var V = (Y) => {
              var D = wu(), Z = h(D), W = J(Z), ne = f(Z, 2), le = J(ne);
              z(
                (ie, N, $) => {
                  R(W, `${ie ?? ""}°`), R(le, `${N ?? ""}${$ ?? ""}`);
                },
                [
                  () => g(n(i).inside, 1),
                  () => n(s)("car_inside"),
                  () => n(i).cabinHumidity !== void 0 ? ` · ${g(n(i).cabinHumidity)} %` : ""
                ]
              ), k(Y, D);
            };
            O(F, (Y) => {
              n(i).inside !== void 0 && Y(V);
            });
          }
          var q = f(F, 2);
          {
            var X = (Y) => {
              var D = yu(), Z = h(D), W = J(Z), ne = f(Z, 2), le = J(ne, !0);
              z(
                (ie, N) => {
                  R(W, `${ie ?? ""}°`), R(le, N);
                },
                [
                  () => g(n(i).outside, 1),
                  () => n(s)("car_outside")
                ]
              ), k(Y, D);
            };
            O(q, (Y) => {
              n(i).outside !== void 0 && Y(X);
            });
          }
          var K = f(S, 2);
          {
            var _ = (Y) => {
              var D = ku();
              let Z;
              var W = h(D), ne = f(W, 2), le = h(ne), ie = J(le), N = f(le, 2), $ = J(N, !0), ce = f(ne, 2);
              z(
                (be, wt, se) => {
                  Z = ye(D, 1, "thermostat svelte-tn7o46", null, Z, {
                    active: n(i).climateOn,
                    busy: G.climate || G["climate-temp"]
                  }), W.disabled = n(u), ne.disabled = n(u), te(ne, "title", be), R(ie, `${wt ?? ""}°`), R($, se), ce.disabled = n(u);
                },
                [
                  () => n(s)("car_preconditioning"),
                  () => g(n(Re), 1),
                  () => n(i).climateOn ? n(s)("car_auto") : n(s)("car_off")
                ]
              ), we("click", W, () => Jt(-1)), we("click", ne, () => U("climate")), we("click", ce, () => Jt(1)), k(Y, D);
            };
            O(K, (Y) => {
              n(i).ids.climate && n(i).climateOn !== void 0 && Y(_);
            });
          }
          k(p, x);
        };
        O(Ha, (p) => {
          (n(i).inside !== void 0 || n(i).outside !== void 0 || n(i).ids.climate && n(i).climateOn !== void 0) && p(Fs);
        });
      }
      var Wa = f(Ha, 2);
      {
        var Ys = (p) => {
          var x = Cu(), S = h(x);
          {
            var F = (X) => {
              var K = Qi(), _ = h(K), Y = J(_, !0), D = f(_, 2);
              {
                let W = /* @__PURE__ */ M(() => n(s)("car_seat_driver"));
                a(D, () => n(i).seatHeatDriver, () => "heat", () => n(W));
              }
              var Z = f(D, 2);
              {
                let W = /* @__PURE__ */ M(() => n(s)("car_seat_vent"));
                a(Z, () => n(i).seatVentDriver, () => "vent", () => n(W));
              }
              z((W) => R(Y, W), [() => n(s)("car_driver")]), k(X, K);
            };
            O(S, (X) => {
              (n(i).seatHeatDriver || n(i).seatVentDriver) && X(F);
            });
          }
          var V = f(S, 2);
          {
            var q = (X) => {
              var K = Qi(), _ = h(K), Y = J(_, !0), D = f(_, 2);
              {
                let W = /* @__PURE__ */ M(() => n(s)("car_seat_passenger"));
                a(D, () => n(i).seatHeatPassenger, () => "heat", () => n(W));
              }
              var Z = f(D, 2);
              {
                let W = /* @__PURE__ */ M(() => n(s)("car_seat_vent"));
                a(Z, () => n(i).seatVentPassenger, () => "vent", () => n(W));
              }
              z((W) => R(Y, W), [() => n(s)("car_passenger")]), k(X, K);
            };
            O(V, (X) => {
              (n(i).seatHeatPassenger || n(i).seatVentPassenger) && X(q);
            });
          }
          k(p, x);
        };
        O(Wa, (p) => {
          n(js) && p(Ys);
        });
      }
      var Ba = f(Wa, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_steering_heat"));
        r(Ba, () => n(p), () => "steering_wheel_heat", () => n(i).switches.steering_wheel_heat, () => !0);
      }
      var Za = f(Ba, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_defrost"));
        r(Za, () => n(p), () => "defrost", () => n(i).switches.defrost, () => !0);
      }
      var Va = f(Za, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_parking_comfort"));
        r(Va, () => n(p), () => "parking_comfort", () => n(i).switches.parking_comfort);
      }
      var Da = f(Va, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_g_clean"));
        r(Da, () => n(p), () => "g_clean", () => n(i).switches.g_clean);
      }
      var Us = f(Da, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_scheduled_trip"));
        Fe(Us, () => n(p), () => n(xs), () => {
        }, () => n(i).scheduledTripWeekly || n(i).scheduledTripOneOff ? "ev" : "dim");
      }
      var Xa = f(Pa, 2), Fa = h(Xa), Ya = h(Fa);
      de(Ya, {
        icon: "mdi:car-door-lock",
        size: "0.95rem",
        style: "color: var(--car-ev)"
      });
      var qs = f(Ya, 2), Qs = J(qs, !0), Ks = f(Fa, 2), Ua = h(Ks), qa = h(Ua), Qa = h(qa);
      l(Qa, () => "fl");
      var _s = f(Qa, 2);
      l(_s, () => "rl");
      var Ka = f(qa, 2), $s = h(Ka);
      {
        let p = /* @__PURE__ */ M(() => t.config?.top_image);
        Nv($s, {
          get open() {
            return n(I);
          },
          get alt() {
            return n(fe).text;
          },
          get src() {
            return n(p);
          }
        });
      }
      var el = f(Ka, 2), _a = h(el);
      l(_a, () => "fr");
      var tl = f(_a, 2);
      l(tl, () => "rr");
      var Dr = f(Ua, 2), $a = h(Dr);
      de($a, {
        get icon() {
          return B[n(fe).level];
        },
        size: "0.95rem"
      });
      var rl = f($a, 2), nl = J(rl, !0), ei = f(Dr, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_windows"));
        o(ei, () => n(p), () => "all_windows", () => n(i).windows);
      }
      var ti = f(ei, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_sunroof_label"));
        o(ti, () => n(p), () => "sunroof", () => n(i).sunroof);
      }
      var al = f(ti, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_sunshade"));
        o(al, () => n(p), () => "sunshade", () => n(i).sunshade);
      }
      var ri = f(Xa, 2), ni = h(ri), ai = h(ni);
      de(ai, {
        icon: "mdi:ev-station",
        size: "0.95rem",
        style: "color: var(--car-ev)"
      });
      var il = f(ai, 2), ol = J(il, !0), sl = f(ni, 2), ii = h(sl);
      {
        var ll = (p) => {
          var x = ju(), S = h(x), F = J(S, !0), V = f(S, 2);
          let q;
          var X = J(V, !0);
          z(
            (K, _) => {
              R(F, K), q = ye(V, 1, "v svelte-tn7o46", null, q, { ev: n(i).plugged }), R(X, _);
            },
            [
              () => n(s)("car_status"),
              () => [
                n(Sa),
                n(i).charging && n(i).chargePower !== void 0 ? `${g(n(i).chargePower, 2)} kW` : ""
              ].filter(Boolean).join(" · ")
            ]
          ), k(p, x);
        };
        O(ii, (p) => {
          n(Sa) && p(ll);
        });
      }
      var oi = f(ii, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_to_full")), x = /* @__PURE__ */ M(() => n(i).charging && n(i).timeToFull !== void 0 ? `${b(n(i).timeToFull)}${n(C) !== void 0 ? ` · ${y(n(C))}` : ""}` : void 0);
        Fe(oi, () => n(p), () => n(x));
      }
      var si = f(oi, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_charging"));
        r(si, () => n(p), () => "charging", () => n(i).switches.charging);
      }
      var li = f(si, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_scheduled_charging"));
        r(li, () => n(p), () => "scheduled_charging", () => n(i).switches.scheduled_charging);
      }
      var ci = f(li, 2);
      {
        var cl = (p) => {
          var x = Tu(), S = h(x), F = J(S, !0), V = f(S, 2), q = h(V);
          {
            var X = (Z) => {
              var W = Ki();
              z(
                (ne) => {
                  ir(W, n(i).scheduleStart ?? ""), W.disabled = n(u) || G["time-scheduled_charging_start"], te(W, "aria-label", ne);
                },
                [() => n(s)("car_schedule_start")]
              ), we("change", W, (ne) => za("scheduled_charging_start", ne.currentTarget.value)), k(Z, W);
            };
            O(q, (Z) => {
              n(i).ids.scheduled_charging_start && Z(X);
            });
          }
          var K = f(q, 2);
          {
            var _ = (Z) => {
              var W = Mu();
              k(Z, W);
            };
            O(K, (Z) => {
              n(i).ids.scheduled_charging_start && n(i).ids.scheduled_charging_end && Z(_);
            });
          }
          var Y = f(K, 2);
          {
            var D = (Z) => {
              var W = Ki();
              z(
                (ne) => {
                  ir(W, n(i).scheduleEnd ?? ""), W.disabled = n(u) || G["time-scheduled_charging_end"], te(W, "aria-label", ne);
                },
                [() => n(s)("car_schedule_end")]
              ), we("change", W, (ne) => za("scheduled_charging_end", ne.currentTarget.value)), k(Z, W);
            };
            O(Y, (Z) => {
              n(i).ids.scheduled_charging_end && Z(D);
            });
          }
          z((Z) => R(F, Z), [() => n(s)("car_schedule")]), k(p, x);
        };
        O(ci, (p) => {
          (n(i).ids.scheduled_charging_start || n(i).ids.scheduled_charging_end) && p(cl);
        });
      }
      var di = f(ci, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_battery_temp_maint")), x = /* @__PURE__ */ M(() => n(i).batteryTempMaintenance !== void 0 ? n(i).batteryTempMaintenance ? n(s)("car_active") : n(s)("car_standby") : void 0);
        Fe(di, () => n(p), () => n(x), () => {
        }, () => n(i).batteryTempMaintenance ? "ev" : "dim");
      }
      var dl = f(di, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_hv_telemetry"));
        Fe(dl, () => n(p), () => n(Cs));
      }
      var vi = f(ri, 2), ui = h(vi), fi = h(ui);
      de(fi, {
        icon: "mdi:chart-donut",
        size: "0.95rem",
        style: "color: var(--car-ev)"
      });
      var vl = f(fi, 2), ul = J(vl, !0), fl = f(ui, 2), gi = h(fl);
      {
        var gl = (p) => {
          var x = Ru(), S = Ye(x), F = J(S, !0), V = f(S, 2), q = h(V);
          let X;
          var K = f(q, 2);
          let _;
          var Y = f(V, 2), D = h(Y), Z = h(D);
          de(Z, {
            icon: "mdi:lightning-bolt",
            size: "0.8rem",
            style: "color: var(--car-ev)"
          });
          var W = f(Z), ne = f(D, 2), le = h(ne);
          de(le, {
            icon: "mdi:gas-station",
            size: "0.8rem",
            style: "color: var(--car-fuel)"
          });
          var ie = f(le);
          z(
            (N, $, ce, be) => {
              R(F, N), X = xt(q, "", X, { width: `${n(tr).share ?? ""}%` }), _ = xt(K, "", _, { width: `${100 - n(tr).share}%` }), R(W, ` ${$ ?? ""} km (${ce ?? ""} %)`), R(ie, ` ${be ?? ""} km`);
            },
            [
              () => n(s)("car_split"),
              () => g(n(tr).battery, 1),
              () => g(n(tr).share),
              () => g(n(tr).fuel, 1)
            ]
          ), k(p, x);
        };
        O(gi, (p) => {
          n(tr) && p(gl);
        });
      }
      var pi = f(gi, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_avg_consumption"));
        Fe(pi, () => n(p), () => n(Ms) || void 0);
      }
      var hi = f(pi, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_last_trip")), x = /* @__PURE__ */ M(() => [
          n(i).tripConsumption !== void 0 ? `${g(n(i).tripConsumption, 1)} kWh` : "",
          n(i).tripFuelConsumption !== void 0 ? `${g(n(i).tripFuelConsumption, 1)} L/100` : ""
        ].filter(Boolean).join(" · "));
        Fe(hi, () => n(p), () => n(x));
      }
      var mi = f(hi, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_trips")), x = /* @__PURE__ */ M(() => n(i).tripA !== void 0 || n(i).tripB !== void 0 ? `${[n(i).tripA, n(i).tripB].filter((S) => S !== void 0).map((S) => g(S, 1)).join(" · ")} km` : void 0);
        Fe(mi, () => n(p), () => n(x));
      }
      var pl = f(mi, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_avg_speed"));
        Fe(pl, () => n(p), () => n(Ts) || void 0, () => {
        }, () => n(i).tripInProgress ? "ev" : void 0);
      }
      var bi = f(vi, 2), Ai = h(bi), wi = h(Ai);
      de(wi, {
        icon: "mdi:map-marker",
        size: "0.95rem",
        style: "color: var(--car-ev)"
      });
      var hl = f(wi, 2), ml = J(hl, !0), bl = f(Ai, 2), yi = h(bl);
      {
        var Al = (p) => {
          var x = Eu(), S = h(x);
          Wv(S, {
            get lat() {
              return n(i).lat;
            },
            get lon() {
              return n(i).lon;
            },
            zoom: 14
          });
          var F = f(S, 2), V = J(F);
          z(
            (q, X) => {
              te(x, "aria-label", q), R(V, `${X ?? ""} ↗`);
            },
            [
              () => n(s)("car_open_map"),
              () => n(s)("car_open_map")
            ]
          ), we("click", x, () => Wr("location")), k(p, x);
        };
        O(yi, (p) => {
          n(i).lat !== void 0 && n(i).lon !== void 0 && p(Al);
        });
      }
      var ki = f(yi, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_where"));
        Fe(ki, () => n(p), () => n(E), () => n(i).ids.location ? () => Wr("location") : void 0);
      }
      var wl = f(ki, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_altitude")), x = /* @__PURE__ */ M(() => n(i).altitude !== void 0 ? `${g(n(i).altitude)} m` : void 0);
        Fe(wl, () => n(p), () => n(x));
      }
      var yl = f(bi, 2), xi = h(yl), Ci = h(xi);
      de(Ci, {
        icon: "mdi:wrench-outline",
        size: "0.95rem",
        style: "color: var(--car-ev)"
      });
      var kl = f(Ci, 2), xl = J(kl, !0), Cl = f(xi, 2), ji = h(Cl);
      {
        var jl = (p) => {
          var x = zu(), S = h(x);
          {
            var F = (X) => {
              var K = _i();
              let _;
              var Y = h(K), D = h(Y), Z = J(D, !0), W = f(D, 2), ne = J(W), le = f(Y, 2), ie = h(le);
              let N;
              z(
                ($, ce, be) => {
                  _ = ye(K, 1, "health-pill svelte-tn7o46", null, _, {
                    warn: n(i).oilHealth < 25,
                    bad: n(i).oilHealth < 10
                  }), R(Z, $), R(ne, `${ce ?? ""} %`), N = xt(ie, "", N, { width: be });
                },
                [
                  () => n(s)("car_oil"),
                  () => g(n(i).oilHealth),
                  () => `${Math.min(100, Math.max(0, n(i).oilHealth))}%`
                ]
              ), k(X, K);
            };
            O(S, (X) => {
              n(i).oilHealth !== void 0 && X(F);
            });
          }
          var V = f(S, 2);
          {
            var q = (X) => {
              var K = _i();
              let _;
              var Y = h(K), D = h(Y), Z = J(D), W = f(D, 2), ne = J(W), le = f(Y, 2), ie = h(le);
              let N;
              z(
                ($, ce, be) => {
                  _ = ye(K, 1, "health-pill svelte-tn7o46", null, _, {
                    warn: n(i).battery12v < 50,
                    bad: n(i).battery12v < 25
                  }), R(Z, `12 V${$ ?? ""}`), R(ne, `${ce ?? ""} %`), N = xt(ie, "", N, { width: be });
                },
                [
                  () => n(i).voltage12v !== void 0 ? ` · ${g(n(i).voltage12v, 2)} V` : "",
                  () => g(n(i).battery12v),
                  () => `${Math.min(100, Math.max(0, n(i).battery12v))}%`
                ]
              ), k(X, K);
            };
            O(V, (X) => {
              n(i).battery12v !== void 0 && X(q);
            });
          }
          k(p, x);
        }, Ml = (p) => {
          {
            let x = /* @__PURE__ */ M(() => n(s)("car_12v")), S = /* @__PURE__ */ M(() => `${g(n(i).voltage12v, 2)} V`);
            Fe(p, () => n(x), () => n(S));
          }
        };
        O(ji, (p) => {
          n(i).oilHealth !== void 0 || n(i).battery12v !== void 0 ? p(jl) : n(i).voltage12v !== void 0 && p(Ml, 1);
        });
      }
      var Mi = f(ji, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_service_due")), x = /* @__PURE__ */ M(() => [
          n(i).daysToService !== void 0 ? `${n(s)("car_in")} ${g(n(i).daysToService)} ${n(s)("car_days")}` : "",
          n(i).distanceToService !== void 0 ? `${g(n(i).distanceToService)} km` : ""
        ].filter(Boolean).join(" · "));
        Fe(Mi, () => n(p), () => n(x));
      }
      var Ti = f(Mi, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_engine")), x = /* @__PURE__ */ M(() => [
          n(i).engineOn === void 0 ? "" : n(i).engineOn ? n(s)("car_engine_on") : n(s)("car_engine_off"),
          n(i).engineSpeed !== void 0 ? `${g(n(i).engineSpeed)} rpm` : "",
          n(i).coolant !== void 0 ? `${g(n(i).coolant)} °C` : ""
        ].filter(Boolean).join(" · "));
        Fe(Ti, () => n(p), () => n(x));
      }
      var Ri = f(Ti, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_engine_service")), x = /* @__PURE__ */ M(() => n(i).engineHoursToService !== void 0 ? `${g(n(i).engineHoursToService)} h` : void 0);
        Fe(Ri, () => n(p), () => n(x));
      }
      var Tl = f(Ri, 2);
      {
        let p = /* @__PURE__ */ M(() => n(s)("car_seatbelt")), x = /* @__PURE__ */ M(() => n(i).driverSeatbelt !== void 0 ? n(i).driverSeatbelt ? n(s)("car_seatbelt_fastened") : n(s)("car_seatbelt_unfastened") : void 0);
        Fe(Tl, () => n(p), () => n(x), () => {
        }, () => n(i).driverSeatbelt ? "ok" : "dim");
      }
      var Rl = f(Se, 2);
      {
        var El = (p) => {
          var x = Su(), S = h(x), F = J(S), V = f(S, 2), q = J(V, !0);
          z(
            (X, K, _) => {
              R(F, `${X ?? ""}${K ?? ""}`), R(q, _);
            },
            [
              () => n(s)("car_source"),
              () => n(i).reportedAt !== void 0 ? ` · ${n(s)("car_reported_at")} ${y(n(i).reportedAt)}` : "",
              () => n(s)("car_locked_while_driving")
            ]
          ), k(p, x);
        };
        O(Rl, (p) => {
          n(zs) && p(El);
        });
      }
      z(
        (p, x, S, F, V, q) => {
          De = xt(We, "", De, { "--hero-glow": n(oe) }), R(Zs, p), R(Qs, x), ye(Dr, 1, `body-status ${n(fe).level ?? ""}`, "svelte-tn7o46"), te(Dr, "title", n(fe).text), R(nl, n(fe).text), R(ol, S), R(ul, F), R(ml, V), R(xl, q);
        },
        [
          () => n(s)("car_climate_panel"),
          () => n(s)("car_body"),
          () => n(s)("car_charging_panel"),
          () => n(s)("car_driving_panel"),
          () => n(s)("car_location"),
          () => n(s)("car_service_panel")
        ]
      ), k(j, L);
    };
    O(Ss, (j) => {
      !n(i) || !n(m) ? j(Ls) : j(Is, -1);
    });
  }
  k(e, La), br();
}
ja(["click", "change"]);
var Nu = /* @__PURE__ */ P("<option> </option>"), Ju = /* @__PURE__ */ P('<div class="editor svelte-1akj943"><label class="field svelte-1akj943"><span class="svelte-1akj943">Vehicle (auto-detected if empty)</span> <select class="svelte-1akj943"><option>Auto-detect first Geely Connect vehicle</option><!></select></label> <label class="field svelte-1akj943"><span class="svelte-1akj943">Custom Name</span> <input type="text" placeholder="Geely Starray EM-i" class="svelte-1akj943"/></label> <label class="field svelte-1akj943"><span class="svelte-1akj943">Entity Prefix Fallback (optional)</span> <input type="text" placeholder="garaza_geely_starray_em_i" class="svelte-1akj943"/></label> <label class="field svelte-1akj943"><span class="svelte-1akj943">Language</span> <select class="svelte-1akj943"><option>Home Assistant default</option><option>English (en)</option><option>Hrvatski (hr)</option></select></label> <label class="field svelte-1akj943"><span class="svelte-1akj943">Custom Side Image URL (optional)</span> <input type="text" placeholder="/local/my-geely-side.webp" class="svelte-1akj943"/></label> <label class="field svelte-1akj943"><span class="svelte-1akj943">Custom Top-Down Image URL (optional)</span> <input type="text" placeholder="/local/my-geely-top.webp" class="svelte-1akj943"/></label> <div class="toggles svelte-1akj943"><label class="check svelte-1akj943"><input type="checkbox"/> <span>Show header</span></label> <label class="check svelte-1akj943"><input type="checkbox"/> <span>Show status chips</span></label> <label class="check svelte-1akj943"><input type="checkbox"/> <span>Show footer</span></label></div></div>');
const Gu = {
  hash: "svelte-1akj943",
  code: `.editor.svelte-1akj943 {display:flex;flex-direction:column;gap:0.75rem;padding:0.5rem 0;font-family:var(--primary-font-family, system-ui, -apple-system, sans-serif);color:var(--primary-text-color, inherit);}.field.svelte-1akj943 {display:flex;flex-direction:column;gap:0.3rem;font-size:0.85rem;}.field.svelte-1akj943 span:where(.svelte-1akj943) {font-weight:500;opacity:0.85;}.field.svelte-1akj943 input:where(.svelte-1akj943),
	.field.svelte-1akj943 select:where(.svelte-1akj943) {padding:0.45rem 0.6rem;border-radius:6px;border:1px solid var(--divider-color, rgba(128, 128, 128, 0.35));background:var(--card-background-color, transparent);color:inherit;font:inherit;}.toggles.svelte-1akj943 {display:flex;flex-wrap:wrap;gap:1rem;padding-top:0.25rem;}.check.svelte-1akj943 {display:inline-flex;align-items:center;gap:0.4rem;font-size:0.85rem;cursor:pointer;}`
};
function Hu(e, t) {
  mr(t, !0), Ar(e, Gu);
  let r = /* @__PURE__ */ M(() => {
    const ee = fs(t.hass?.entities);
    return Object.keys(ee).map((Re) => ({ id: Re, label: gs(t.hass?.devices?.[Re]) || Re }));
  });
  function a(ee) {
    const Re = { ...t.config, ...ee };
    for (const Ve of [
      "device_id",
      "entity_prefix",
      "name",
      "image",
      "top_image",
      "language"
    ])
      Re[Ve] === "" && delete Re[Ve];
    t.onConfigChange(Re);
  }
  var o = Ju(), l = h(o), c = f(h(l), 2), s = h(c);
  s.value = s.__value = "";
  var v = f(s);
  _t(v, 17, () => n(r), (ee) => ee.id, (ee, Re) => {
    var Ve = Nu(), It = J(Ve, !0), ct = {};
    z(() => {
      R(It, n(Re).label), ct !== (ct = n(Re).id) && (Ve.value = (Ve.__value = ct) ?? "");
    }), k(ee, Ve);
  });
  var i;
  ra(c);
  var d = f(l, 2), u = f(h(d), 2), m = f(d, 2), w = f(h(m), 2), g = f(m, 2), y = f(h(g), 2), b = h(y);
  b.value = b.__value = "";
  var A = f(b);
  A.value = A.__value = "en";
  var C = f(A);
  C.value = C.__value = "hr";
  var T;
  ra(y);
  var E = f(g, 2), ae = f(h(E), 2), fe = f(E, 2), I = f(h(fe), 2), B = f(fe, 2), oe = h(B), G = h(oe), H = f(oe, 2), re = h(H), je = f(H, 2), ge = h(je);
  z(() => {
    i !== (i = t.config.device_id ?? "") && (c.value = (c.__value = i) ?? "", Or(c, i)), ir(u, t.config.name ?? ""), ir(w, t.config.entity_prefix ?? ""), T !== (T = t.config.language ?? "") && (y.value = (y.__value = T) ?? "", Or(y, T)), ir(ae, t.config.image ?? ""), ir(I, t.config.top_image ?? ""), On(G, t.config.show_header !== !1), On(re, t.config.show_chips !== !1), On(ge, t.config.show_footer !== !1);
  }), we("change", c, (ee) => a({ device_id: ee.currentTarget.value })), we("input", u, (ee) => a({ name: ee.currentTarget.value })), we("input", w, (ee) => a({ entity_prefix: ee.currentTarget.value })), we("change", y, (ee) => a({ language: ee.currentTarget.value || void 0 })), we("input", ae, (ee) => a({ image: ee.currentTarget.value })), we("input", I, (ee) => a({ top_image: ee.currentTarget.value })), we("change", G, (ee) => a({ show_header: ee.currentTarget.checked })), we("change", re, (ee) => a({ show_chips: ee.currentTarget.checked })), we("change", ge, (ee) => a({ show_footer: ee.currentTarget.checked })), k(e, o), br();
}
ja(["change", "input"]);
const $t = "geely-connect-card", la = "geely-connect-card-editor";
class Wu extends HTMLElement {
  #e;
  get _props() {
    return n(this.#e);
  }
  set _props(t) {
    at(this.#e, t, !0);
  }
  _shadow;
  _mounted;
  constructor() {
    super(), this._shadow = this.attachShadow({ mode: "open" }), this.#e = /* @__PURE__ */ it(mt({
      hass: void 0,
      config: { type: `custom:${$t}` },
      onMoreInfo: (t) => {
        this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: !0, composed: !0, detail: { entityId: t } }));
      }
    }));
  }
  connectedCallback() {
    this._mounted || (this._mounted = as(Pu, { target: this._shadow, props: this._props }));
  }
  disconnectedCallback() {
    this._mounted && (is(this._mounted), this._mounted = void 0);
  }
  setConfig(t) {
    if (!t)
      throw new Error("Invalid configuration for geely-connect-card");
    this._props.config = { ...t };
  }
  set hass(t) {
    this._props.hass = t;
  }
  getCardSize() {
    return 8;
  }
  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }
  static getStubConfig() {
    return { type: `custom:${$t}` };
  }
  static getConfigElement() {
    return document.createElement(la);
  }
}
class Bu extends HTMLElement {
  #e;
  get _props() {
    return n(this.#e);
  }
  set _props(t) {
    at(this.#e, t, !0);
  }
  _shadow;
  _mounted;
  constructor() {
    super(), this._shadow = this.attachShadow({ mode: "open" }), this.#e = /* @__PURE__ */ it(mt({
      hass: void 0,
      config: { type: `custom:${$t}` },
      onConfigChange: (t) => {
        this._props.config = t, this.dispatchEvent(new CustomEvent("config-changed", { bubbles: !0, composed: !0, detail: { config: t } }));
      }
    }));
  }
  connectedCallback() {
    this._mounted || (this._mounted = as(Hu, { target: this._shadow, props: this._props }));
  }
  disconnectedCallback() {
    this._mounted && (is(this._mounted), this._mounted = void 0);
  }
  setConfig(t) {
    this._props.config = { ...t };
  }
  set hass(t) {
    this._props.hass = t;
  }
}
customElements.get($t) || customElements.define($t, Wu);
customElements.get(la) || customElements.define(la, Bu);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === $t) || window.customCards.push({
  type: $t,
  name: "Geely Connect Card",
  description: "Full-featured vehicle dashboard card for Geely cars using the geely_connect integration.",
  preview: !1,
  documentationURL: "https://github.com/slamek10/geely-connect-card"
});
