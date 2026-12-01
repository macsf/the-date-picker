import { jsxs as H, jsx as T, Fragment as na } from "react/jsx-runtime";
import { useState as $, useEffect as bn, useMemo as Dn, useCallback as S, useRef as vt, useLayoutEffect as aa } from "react";
import { createPortal as ra } from "react-dom";
const En = 6048e5, ia = 864e5, Ht = /* @__PURE__ */ Symbol.for("constructDateFrom");
function L(n, e) {
  return typeof n == "function" ? n(e) : n && typeof n == "object" && Ht in n ? n[Ht](e) : n instanceof Date ? new n.constructor(e) : new Date(e);
}
function P(n, e) {
  return L(e || n, n);
}
function le(n, e, t) {
  const a = P(n, t?.in);
  return isNaN(e) ? L(t?.in || n, NaN) : (e && a.setDate(a.getDate() + e), a);
}
function J(n, e, t) {
  const a = P(n, t?.in);
  if (isNaN(e)) return L(t?.in || n, NaN);
  if (!e)
    return a;
  const r = a.getDate(), i = L(t?.in || n, a.getTime());
  i.setMonth(a.getMonth() + e + 1, 0);
  const s = i.getDate();
  return r >= s ? i : (a.setFullYear(
    i.getFullYear(),
    i.getMonth(),
    r
  ), a);
}
let sa = {};
function be() {
  return sa;
}
function te(n, e) {
  const t = be(), a = e?.weekStartsOn ?? e?.locale?.options?.weekStartsOn ?? t.weekStartsOn ?? t.locale?.options?.weekStartsOn ?? 0, r = P(n, e?.in), i = r.getDay(), s = (i < a ? 7 : 0) + i - a;
  return r.setDate(r.getDate() - s), r.setHours(0, 0, 0, 0), r;
}
function Be(n, e) {
  return te(n, { ...e, weekStartsOn: 1 });
}
function Mn(n, e) {
  const t = P(n, e?.in), a = t.getFullYear(), r = L(t, 0);
  r.setFullYear(a + 1, 0, 4), r.setHours(0, 0, 0, 0);
  const i = Be(r), s = L(t, 0);
  s.setFullYear(a, 0, 4), s.setHours(0, 0, 0, 0);
  const o = Be(s);
  return t.getTime() >= i.getTime() ? a + 1 : t.getTime() >= o.getTime() ? a : a - 1;
}
function Yt(n) {
  const e = P(n), t = new Date(
    Date.UTC(
      e.getFullYear(),
      e.getMonth(),
      e.getDate(),
      e.getHours(),
      e.getMinutes(),
      e.getSeconds(),
      e.getMilliseconds()
    )
  );
  return t.setUTCFullYear(e.getFullYear()), +n - +t;
}
function ze(n, ...e) {
  const t = L.bind(
    null,
    e.find((a) => typeof a == "object")
  );
  return e.map(t);
}
function x(n, e) {
  const t = P(n, e?.in);
  return t.setHours(0, 0, 0, 0), t;
}
function oa(n, e, t) {
  const [a, r] = ze(
    t?.in,
    n,
    e
  ), i = x(a), s = x(r), o = +i - Yt(i), l = +s - Yt(s);
  return Math.round((o - l) / ia);
}
function la(n, e) {
  const t = Mn(n, e), a = L(n, 0);
  return a.setFullYear(t, 0, 4), a.setHours(0, 0, 0, 0), Be(a);
}
function ge(n, e, t) {
  return le(n, e * 7, t);
}
function Pn(n, e, t) {
  return J(n, e * 12, t);
}
function K(n, e, t) {
  const [a, r] = ze(
    t?.in,
    n,
    e
  );
  return +x(a) == +x(r);
}
function ca(n) {
  return n instanceof Date || typeof n == "object" && Object.prototype.toString.call(n) === "[object Date]";
}
function ua(n) {
  return !(!ca(n) && typeof n != "number" || isNaN(+P(n)));
}
function Se(n, e) {
  const t = P(n, e?.in), a = t.getMonth();
  return t.setFullYear(t.getFullYear(), a + 1, 0), t.setHours(23, 59, 59, 999), t;
}
function da(n, e) {
  const [t, a] = ze(n, e.start, e.end);
  return { start: t, end: a };
}
function fa(n, e) {
  const { start: t, end: a } = da(e?.in, n);
  let r = +t > +a;
  const i = r ? +t : +a, s = r ? a : t;
  s.setHours(0, 0, 0, 0);
  let o = 1;
  const l = [];
  for (; +s <= i; )
    l.push(L(t, s)), s.setDate(s.getDate() + o), s.setHours(0, 0, 0, 0);
  return r ? l.reverse() : l;
}
function ke(n, e) {
  const t = P(n, e?.in);
  return t.setDate(1), t.setHours(0, 0, 0, 0), t;
}
function ma(n, e) {
  const t = P(n, e?.in);
  return t.setFullYear(t.getFullYear(), 0, 1), t.setHours(0, 0, 0, 0), t;
}
function Pt(n, e) {
  const t = be(), a = e?.weekStartsOn ?? e?.locale?.options?.weekStartsOn ?? t.weekStartsOn ?? t.locale?.options?.weekStartsOn ?? 0, r = P(n, e?.in), i = r.getDay(), s = (i < a ? -7 : 0) + 6 - (i - a);
  return r.setDate(r.getDate() + s), r.setHours(23, 59, 59, 999), r;
}
const ha = {
  lessThanXSeconds: {
    one: "less than a second",
    other: "less than {{count}} seconds"
  },
  xSeconds: {
    one: "1 second",
    other: "{{count}} seconds"
  },
  halfAMinute: "half a minute",
  lessThanXMinutes: {
    one: "less than a minute",
    other: "less than {{count}} minutes"
  },
  xMinutes: {
    one: "1 minute",
    other: "{{count}} minutes"
  },
  aboutXHours: {
    one: "about 1 hour",
    other: "about {{count}} hours"
  },
  xHours: {
    one: "1 hour",
    other: "{{count}} hours"
  },
  xDays: {
    one: "1 day",
    other: "{{count}} days"
  },
  aboutXWeeks: {
    one: "about 1 week",
    other: "about {{count}} weeks"
  },
  xWeeks: {
    one: "1 week",
    other: "{{count}} weeks"
  },
  aboutXMonths: {
    one: "about 1 month",
    other: "about {{count}} months"
  },
  xMonths: {
    one: "1 month",
    other: "{{count}} months"
  },
  aboutXYears: {
    one: "about 1 year",
    other: "about {{count}} years"
  },
  xYears: {
    one: "1 year",
    other: "{{count}} years"
  },
  overXYears: {
    one: "over 1 year",
    other: "over {{count}} years"
  },
  almostXYears: {
    one: "almost 1 year",
    other: "almost {{count}} years"
  }
}, ga = (n, e, t) => {
  let a;
  const r = ha[n];
  return typeof r == "string" ? a = r : e === 1 ? a = r.one : a = r.other.replace("{{count}}", e.toString()), t?.addSuffix ? t.comparison && t.comparison > 0 ? "in " + a : a + " ago" : a;
};
function ct(n) {
  return (e = {}) => {
    const t = e.width ? String(e.width) : n.defaultWidth;
    return n.formats[t] || n.formats[n.defaultWidth];
  };
}
const ya = {
  full: "EEEE, MMMM do, y",
  long: "MMMM do, y",
  medium: "MMM d, y",
  short: "MM/dd/yyyy"
}, pa = {
  full: "h:mm:ss a zzzz",
  long: "h:mm:ss a z",
  medium: "h:mm:ss a",
  short: "h:mm a"
}, Ta = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, wa = {
  date: ct({
    formats: ya,
    defaultWidth: "full"
  }),
  time: ct({
    formats: pa,
    defaultWidth: "full"
  }),
  dateTime: ct({
    formats: Ta,
    defaultWidth: "full"
  })
}, ba = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: "P"
}, Da = (n, e, t, a) => ba[n];
function Pe(n) {
  return (e, t) => {
    const a = t?.context ? String(t.context) : "standalone";
    let r;
    if (a === "formatting" && n.formattingValues) {
      const s = n.defaultFormattingWidth || n.defaultWidth, o = t?.width ? String(t.width) : s;
      r = n.formattingValues[o] || n.formattingValues[s];
    } else {
      const s = n.defaultWidth, o = t?.width ? String(t.width) : n.defaultWidth;
      r = n.values[o] || n.values[s];
    }
    const i = n.argumentCallback ? n.argumentCallback(e) : e;
    return r[i];
  };
}
const Ea = {
  narrow: ["B", "A"],
  abbreviated: ["BC", "AD"],
  wide: ["Before Christ", "Anno Domini"]
}, Ma = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
}, Pa = {
  narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  abbreviated: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ],
  wide: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ]
}, Na = {
  narrow: ["S", "M", "T", "W", "T", "F", "S"],
  short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  wide: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ]
}, Aa = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  }
}, Oa = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  }
}, Sa = (n, e) => {
  const t = Number(n), a = t % 100;
  if (a > 20 || a < 10)
    switch (a % 10) {
      case 1:
        return t + "st";
      case 2:
        return t + "nd";
      case 3:
        return t + "rd";
    }
  return t + "th";
}, ka = {
  ordinalNumber: Sa,
  era: Pe({
    values: Ea,
    defaultWidth: "wide"
  }),
  quarter: Pe({
    values: Ma,
    defaultWidth: "wide",
    argumentCallback: (n) => n - 1
  }),
  month: Pe({
    values: Pa,
    defaultWidth: "wide"
  }),
  day: Pe({
    values: Na,
    defaultWidth: "wide"
  }),
  dayPeriod: Pe({
    values: Aa,
    defaultWidth: "wide",
    formattingValues: Oa,
    defaultFormattingWidth: "wide"
  })
};
function Ne(n) {
  return (e, t = {}) => {
    const a = t.width, r = a && n.matchPatterns[a] || n.matchPatterns[n.defaultMatchWidth], i = e.match(r);
    if (!i)
      return null;
    const s = i[0], o = a && n.parsePatterns[a] || n.parsePatterns[n.defaultParseWidth], l = Array.isArray(o) ? Ca(o, (d) => d.test(s)) : (
      // [TODO] -- I challenge you to fix the type
      xa(o, (d) => d.test(s))
    );
    let c;
    c = n.valueCallback ? n.valueCallback(l) : l, c = t.valueCallback ? (
      // [TODO] -- I challenge you to fix the type
      t.valueCallback(c)
    ) : c;
    const u = e.slice(s.length);
    return { value: c, rest: u };
  };
}
function xa(n, e) {
  for (const t in n)
    if (Object.prototype.hasOwnProperty.call(n, t) && e(n[t]))
      return t;
}
function Ca(n, e) {
  for (let t = 0; t < n.length; t++)
    if (e(n[t]))
      return t;
}
function Ra(n) {
  return (e, t = {}) => {
    const a = e.match(n.matchPattern);
    if (!a) return null;
    const r = a[0], i = e.match(n.parsePattern);
    if (!i) return null;
    let s = n.valueCallback ? n.valueCallback(i[0]) : i[0];
    s = t.valueCallback ? t.valueCallback(s) : s;
    const o = e.slice(r.length);
    return { value: s, rest: o };
  };
}
const Fa = /^(\d+)(th|st|nd|rd)?/i, va = /\d+/i, Ha = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i
}, Ya = {
  any: [/^b/i, /^(a|c)/i]
}, Wa = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i
}, $a = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, _a = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
}, Ia = {
  narrow: [
    /^j/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ],
  any: [
    /^ja/i,
    /^f/i,
    /^mar/i,
    /^ap/i,
    /^may/i,
    /^jun/i,
    /^jul/i,
    /^au/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ]
}, Ba = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
}, Ua = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
}, La = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
}, za = {
  any: {
    am: /^a/i,
    pm: /^p/i,
    midnight: /^mi/i,
    noon: /^no/i,
    morning: /morning/i,
    afternoon: /afternoon/i,
    evening: /evening/i,
    night: /night/i
  }
}, ja = {
  ordinalNumber: Ra({
    matchPattern: Fa,
    parsePattern: va,
    valueCallback: (n) => parseInt(n, 10)
  }),
  era: Ne({
    matchPatterns: Ha,
    defaultMatchWidth: "wide",
    parsePatterns: Ya,
    defaultParseWidth: "any"
  }),
  quarter: Ne({
    matchPatterns: Wa,
    defaultMatchWidth: "wide",
    parsePatterns: $a,
    defaultParseWidth: "any",
    valueCallback: (n) => n + 1
  }),
  month: Ne({
    matchPatterns: _a,
    defaultMatchWidth: "wide",
    parsePatterns: Ia,
    defaultParseWidth: "any"
  }),
  day: Ne({
    matchPatterns: Ba,
    defaultMatchWidth: "wide",
    parsePatterns: Ua,
    defaultParseWidth: "any"
  }),
  dayPeriod: Ne({
    matchPatterns: La,
    defaultMatchWidth: "any",
    parsePatterns: za,
    defaultParseWidth: "any"
  })
}, Ga = {
  code: "en-US",
  formatDistance: ga,
  formatLong: wa,
  formatRelative: Da,
  localize: ka,
  match: ja,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
};
function Va(n, e) {
  const t = P(n, e?.in);
  return oa(t, ma(t)) + 1;
}
function Nn(n, e) {
  const t = P(n, e?.in), a = +Be(t) - +la(t);
  return Math.round(a / En) + 1;
}
function An(n, e) {
  const t = P(n, e?.in), a = t.getFullYear(), r = be(), i = e?.firstWeekContainsDate ?? e?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, s = L(e?.in || n, 0);
  s.setFullYear(a + 1, 0, i), s.setHours(0, 0, 0, 0);
  const o = te(s, e), l = L(e?.in || n, 0);
  l.setFullYear(a, 0, i), l.setHours(0, 0, 0, 0);
  const c = te(l, e);
  return +t >= +o ? a + 1 : +t >= +c ? a : a - 1;
}
function Ka(n, e) {
  const t = be(), a = e?.firstWeekContainsDate ?? e?.locale?.options?.firstWeekContainsDate ?? t.firstWeekContainsDate ?? t.locale?.options?.firstWeekContainsDate ?? 1, r = An(n, e), i = L(e?.in || n, 0);
  return i.setFullYear(r, 0, a), i.setHours(0, 0, 0, 0), te(i, e);
}
function On(n, e) {
  const t = P(n, e?.in), a = +te(t, e) - +Ka(t, e);
  return Math.round(a / En) + 1;
}
function E(n, e) {
  const t = n < 0 ? "-" : "", a = Math.abs(n).toString().padStart(e, "0");
  return t + a;
}
const Z = {
  // Year
  y(n, e) {
    const t = n.getFullYear(), a = t > 0 ? t : 1 - t;
    return E(e === "yy" ? a % 100 : a, e.length);
  },
  // Month
  M(n, e) {
    const t = n.getMonth();
    return e === "M" ? String(t + 1) : E(t + 1, 2);
  },
  // Day of the month
  d(n, e) {
    return E(n.getDate(), e.length);
  },
  // AM or PM
  a(n, e) {
    const t = n.getHours() / 12 >= 1 ? "pm" : "am";
    switch (e) {
      case "a":
      case "aa":
        return t.toUpperCase();
      case "aaa":
        return t;
      case "aaaaa":
        return t[0];
      default:
        return t === "am" ? "a.m." : "p.m.";
    }
  },
  // Hour [1-12]
  h(n, e) {
    return E(n.getHours() % 12 || 12, e.length);
  },
  // Hour [0-23]
  H(n, e) {
    return E(n.getHours(), e.length);
  },
  // Minute
  m(n, e) {
    return E(n.getMinutes(), e.length);
  },
  // Second
  s(n, e) {
    return E(n.getSeconds(), e.length);
  },
  // Fraction of second
  S(n, e) {
    const t = e.length, a = n.getMilliseconds(), r = Math.trunc(
      a * Math.pow(10, t - 3)
    );
    return E(r, e.length);
  }
}, fe = {
  midnight: "midnight",
  noon: "noon",
  morning: "morning",
  afternoon: "afternoon",
  evening: "evening",
  night: "night"
}, Wt = {
  // Era
  G: function(n, e, t) {
    const a = n.getFullYear() > 0 ? 1 : 0;
    switch (e) {
      // AD, BC
      case "G":
      case "GG":
      case "GGG":
        return t.era(a, { width: "abbreviated" });
      // A, B
      case "GGGGG":
        return t.era(a, { width: "narrow" });
      default:
        return t.era(a, { width: "wide" });
    }
  },
  // Year
  y: function(n, e, t) {
    if (e === "yo") {
      const a = n.getFullYear(), r = a > 0 ? a : 1 - a;
      return t.ordinalNumber(r, { unit: "year" });
    }
    return Z.y(n, e);
  },
  // Local week-numbering year
  Y: function(n, e, t, a) {
    const r = An(n, a), i = r > 0 ? r : 1 - r;
    if (e === "YY") {
      const s = i % 100;
      return E(s, 2);
    }
    return e === "Yo" ? t.ordinalNumber(i, { unit: "year" }) : E(i, e.length);
  },
  // ISO week-numbering year
  R: function(n, e) {
    const t = Mn(n);
    return E(t, e.length);
  },
  // Extended year. This is a single number designating the year of this calendar system.
  // The main difference between `y` and `u` localizers are B.C. years:
  // | Year | `y` | `u` |
  // |------|-----|-----|
  // | AC 1 |   1 |   1 |
  // | BC 1 |   1 |   0 |
  // | BC 2 |   2 |  -1 |
  // Also `yy` always returns the last two digits of a year,
  // while `uu` pads single digit years to 2 characters and returns other years unchanged.
  u: function(n, e) {
    const t = n.getFullYear();
    return E(t, e.length);
  },
  // Quarter
  Q: function(n, e, t) {
    const a = Math.ceil((n.getMonth() + 1) / 3);
    switch (e) {
      // 1, 2, 3, 4
      case "Q":
        return String(a);
      // 01, 02, 03, 04
      case "QQ":
        return E(a, 2);
      // 1st, 2nd, 3rd, 4th
      case "Qo":
        return t.ordinalNumber(a, { unit: "quarter" });
      // Q1, Q2, Q3, Q4
      case "QQQ":
        return t.quarter(a, {
          width: "abbreviated",
          context: "formatting"
        });
      // 1, 2, 3, 4 (narrow quarter; could be not numerical)
      case "QQQQQ":
        return t.quarter(a, {
          width: "narrow",
          context: "formatting"
        });
      default:
        return t.quarter(a, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone quarter
  q: function(n, e, t) {
    const a = Math.ceil((n.getMonth() + 1) / 3);
    switch (e) {
      // 1, 2, 3, 4
      case "q":
        return String(a);
      // 01, 02, 03, 04
      case "qq":
        return E(a, 2);
      // 1st, 2nd, 3rd, 4th
      case "qo":
        return t.ordinalNumber(a, { unit: "quarter" });
      // Q1, Q2, Q3, Q4
      case "qqq":
        return t.quarter(a, {
          width: "abbreviated",
          context: "standalone"
        });
      // 1, 2, 3, 4 (narrow quarter; could be not numerical)
      case "qqqqq":
        return t.quarter(a, {
          width: "narrow",
          context: "standalone"
        });
      default:
        return t.quarter(a, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // Month
  M: function(n, e, t) {
    const a = n.getMonth();
    switch (e) {
      case "M":
      case "MM":
        return Z.M(n, e);
      // 1st, 2nd, ..., 12th
      case "Mo":
        return t.ordinalNumber(a + 1, { unit: "month" });
      // Jan, Feb, ..., Dec
      case "MMM":
        return t.month(a, {
          width: "abbreviated",
          context: "formatting"
        });
      // J, F, ..., D
      case "MMMMM":
        return t.month(a, {
          width: "narrow",
          context: "formatting"
        });
      default:
        return t.month(a, { width: "wide", context: "formatting" });
    }
  },
  // Stand-alone month
  L: function(n, e, t) {
    const a = n.getMonth();
    switch (e) {
      // 1, 2, ..., 12
      case "L":
        return String(a + 1);
      // 01, 02, ..., 12
      case "LL":
        return E(a + 1, 2);
      // 1st, 2nd, ..., 12th
      case "Lo":
        return t.ordinalNumber(a + 1, { unit: "month" });
      // Jan, Feb, ..., Dec
      case "LLL":
        return t.month(a, {
          width: "abbreviated",
          context: "standalone"
        });
      // J, F, ..., D
      case "LLLLL":
        return t.month(a, {
          width: "narrow",
          context: "standalone"
        });
      default:
        return t.month(a, { width: "wide", context: "standalone" });
    }
  },
  // Local week of year
  w: function(n, e, t, a) {
    const r = On(n, a);
    return e === "wo" ? t.ordinalNumber(r, { unit: "week" }) : E(r, e.length);
  },
  // ISO week of year
  I: function(n, e, t) {
    const a = Nn(n);
    return e === "Io" ? t.ordinalNumber(a, { unit: "week" }) : E(a, e.length);
  },
  // Day of the month
  d: function(n, e, t) {
    return e === "do" ? t.ordinalNumber(n.getDate(), { unit: "date" }) : Z.d(n, e);
  },
  // Day of year
  D: function(n, e, t) {
    const a = Va(n);
    return e === "Do" ? t.ordinalNumber(a, { unit: "dayOfYear" }) : E(a, e.length);
  },
  // Day of week
  E: function(n, e, t) {
    const a = n.getDay();
    switch (e) {
      // Tue
      case "E":
      case "EE":
      case "EEE":
        return t.day(a, {
          width: "abbreviated",
          context: "formatting"
        });
      // T
      case "EEEEE":
        return t.day(a, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "EEEEEE":
        return t.day(a, {
          width: "short",
          context: "formatting"
        });
      default:
        return t.day(a, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Local day of week
  e: function(n, e, t, a) {
    const r = n.getDay(), i = (r - a.weekStartsOn + 8) % 7 || 7;
    switch (e) {
      // Numerical value (Nth day of week with current locale or weekStartsOn)
      case "e":
        return String(i);
      // Padded numerical value
      case "ee":
        return E(i, 2);
      // 1st, 2nd, ..., 7th
      case "eo":
        return t.ordinalNumber(i, { unit: "day" });
      case "eee":
        return t.day(r, {
          width: "abbreviated",
          context: "formatting"
        });
      // T
      case "eeeee":
        return t.day(r, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "eeeeee":
        return t.day(r, {
          width: "short",
          context: "formatting"
        });
      default:
        return t.day(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone local day of week
  c: function(n, e, t, a) {
    const r = n.getDay(), i = (r - a.weekStartsOn + 8) % 7 || 7;
    switch (e) {
      // Numerical value (same as in `e`)
      case "c":
        return String(i);
      // Padded numerical value
      case "cc":
        return E(i, e.length);
      // 1st, 2nd, ..., 7th
      case "co":
        return t.ordinalNumber(i, { unit: "day" });
      case "ccc":
        return t.day(r, {
          width: "abbreviated",
          context: "standalone"
        });
      // T
      case "ccccc":
        return t.day(r, {
          width: "narrow",
          context: "standalone"
        });
      // Tu
      case "cccccc":
        return t.day(r, {
          width: "short",
          context: "standalone"
        });
      default:
        return t.day(r, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // ISO day of week
  i: function(n, e, t) {
    const a = n.getDay(), r = a === 0 ? 7 : a;
    switch (e) {
      // 2
      case "i":
        return String(r);
      // 02
      case "ii":
        return E(r, e.length);
      // 2nd
      case "io":
        return t.ordinalNumber(r, { unit: "day" });
      // Tue
      case "iii":
        return t.day(a, {
          width: "abbreviated",
          context: "formatting"
        });
      // T
      case "iiiii":
        return t.day(a, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "iiiiii":
        return t.day(a, {
          width: "short",
          context: "formatting"
        });
      default:
        return t.day(a, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM or PM
  a: function(n, e, t) {
    const r = n.getHours() / 12 >= 1 ? "pm" : "am";
    switch (e) {
      case "a":
      case "aa":
        return t.dayPeriod(r, {
          width: "abbreviated",
          context: "formatting"
        });
      case "aaa":
        return t.dayPeriod(r, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "aaaaa":
        return t.dayPeriod(r, {
          width: "narrow",
          context: "formatting"
        });
      default:
        return t.dayPeriod(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM, PM, midnight, noon
  b: function(n, e, t) {
    const a = n.getHours();
    let r;
    switch (a === 12 ? r = fe.noon : a === 0 ? r = fe.midnight : r = a / 12 >= 1 ? "pm" : "am", e) {
      case "b":
      case "bb":
        return t.dayPeriod(r, {
          width: "abbreviated",
          context: "formatting"
        });
      case "bbb":
        return t.dayPeriod(r, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "bbbbb":
        return t.dayPeriod(r, {
          width: "narrow",
          context: "formatting"
        });
      default:
        return t.dayPeriod(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // in the morning, in the afternoon, in the evening, at night
  B: function(n, e, t) {
    const a = n.getHours();
    let r;
    switch (a >= 17 ? r = fe.evening : a >= 12 ? r = fe.afternoon : a >= 4 ? r = fe.morning : r = fe.night, e) {
      case "B":
      case "BB":
      case "BBB":
        return t.dayPeriod(r, {
          width: "abbreviated",
          context: "formatting"
        });
      case "BBBBB":
        return t.dayPeriod(r, {
          width: "narrow",
          context: "formatting"
        });
      default:
        return t.dayPeriod(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Hour [1-12]
  h: function(n, e, t) {
    if (e === "ho") {
      let a = n.getHours() % 12;
      return a === 0 && (a = 12), t.ordinalNumber(a, { unit: "hour" });
    }
    return Z.h(n, e);
  },
  // Hour [0-23]
  H: function(n, e, t) {
    return e === "Ho" ? t.ordinalNumber(n.getHours(), { unit: "hour" }) : Z.H(n, e);
  },
  // Hour [0-11]
  K: function(n, e, t) {
    const a = n.getHours() % 12;
    return e === "Ko" ? t.ordinalNumber(a, { unit: "hour" }) : E(a, e.length);
  },
  // Hour [1-24]
  k: function(n, e, t) {
    let a = n.getHours();
    return a === 0 && (a = 24), e === "ko" ? t.ordinalNumber(a, { unit: "hour" }) : E(a, e.length);
  },
  // Minute
  m: function(n, e, t) {
    return e === "mo" ? t.ordinalNumber(n.getMinutes(), { unit: "minute" }) : Z.m(n, e);
  },
  // Second
  s: function(n, e, t) {
    return e === "so" ? t.ordinalNumber(n.getSeconds(), { unit: "second" }) : Z.s(n, e);
  },
  // Fraction of second
  S: function(n, e) {
    return Z.S(n, e);
  },
  // Timezone (ISO-8601. If offset is 0, output is always `'Z'`)
  X: function(n, e, t) {
    const a = n.getTimezoneOffset();
    if (a === 0)
      return "Z";
    switch (e) {
      // Hours and optional minutes
      case "X":
        return _t(a);
      // Hours, minutes and optional seconds without `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `XX`
      case "XXXX":
      case "XX":
        return se(a);
      // Hours and minutes with `:` delimiter
      default:
        return se(a, ":");
    }
  },
  // Timezone (ISO-8601. If offset is 0, output is `'+00:00'` or equivalent)
  x: function(n, e, t) {
    const a = n.getTimezoneOffset();
    switch (e) {
      // Hours and optional minutes
      case "x":
        return _t(a);
      // Hours, minutes and optional seconds without `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `xx`
      case "xxxx":
      case "xx":
        return se(a);
      // Hours and minutes with `:` delimiter
      default:
        return se(a, ":");
    }
  },
  // Timezone (GMT)
  O: function(n, e, t) {
    const a = n.getTimezoneOffset();
    switch (e) {
      // Short
      case "O":
      case "OO":
      case "OOO":
        return "GMT" + $t(a, ":");
      default:
        return "GMT" + se(a, ":");
    }
  },
  // Timezone (specific non-location)
  z: function(n, e, t) {
    const a = n.getTimezoneOffset();
    switch (e) {
      // Short
      case "z":
      case "zz":
      case "zzz":
        return "GMT" + $t(a, ":");
      default:
        return "GMT" + se(a, ":");
    }
  },
  // Seconds timestamp
  t: function(n, e, t) {
    const a = Math.trunc(+n / 1e3);
    return E(a, e.length);
  },
  // Milliseconds timestamp
  T: function(n, e, t) {
    return E(+n, e.length);
  }
};
function $t(n, e = "") {
  const t = n > 0 ? "-" : "+", a = Math.abs(n), r = Math.trunc(a / 60), i = a % 60;
  return i === 0 ? t + String(r) : t + String(r) + e + E(i, 2);
}
function _t(n, e) {
  return n % 60 === 0 ? (n > 0 ? "-" : "+") + E(Math.abs(n) / 60, 2) : se(n, e);
}
function se(n, e = "") {
  const t = n > 0 ? "-" : "+", a = Math.abs(n), r = E(Math.trunc(a / 60), 2), i = E(a % 60, 2);
  return t + r + e + i;
}
const It = (n, e) => {
  switch (n) {
    case "P":
      return e.date({ width: "short" });
    case "PP":
      return e.date({ width: "medium" });
    case "PPP":
      return e.date({ width: "long" });
    default:
      return e.date({ width: "full" });
  }
}, Sn = (n, e) => {
  switch (n) {
    case "p":
      return e.time({ width: "short" });
    case "pp":
      return e.time({ width: "medium" });
    case "ppp":
      return e.time({ width: "long" });
    default:
      return e.time({ width: "full" });
  }
}, qa = (n, e) => {
  const t = n.match(/(P+)(p+)?/) || [], a = t[1], r = t[2];
  if (!r)
    return It(n, e);
  let i;
  switch (a) {
    case "P":
      i = e.dateTime({ width: "short" });
      break;
    case "PP":
      i = e.dateTime({ width: "medium" });
      break;
    case "PPP":
      i = e.dateTime({ width: "long" });
      break;
    default:
      i = e.dateTime({ width: "full" });
      break;
  }
  return i.replace("{{date}}", It(a, e)).replace("{{time}}", Sn(r, e));
}, Qa = {
  p: Sn,
  P: qa
}, Xa = /^D+$/, Ja = /^Y+$/, Za = ["D", "DD", "YY", "YYYY"];
function er(n) {
  return Xa.test(n);
}
function tr(n) {
  return Ja.test(n);
}
function nr(n, e, t) {
  const a = ar(n, e, t);
  if (console.warn(a), Za.includes(n)) throw new RangeError(a);
}
function ar(n, e, t) {
  const a = n[0] === "Y" ? "years" : "days of the month";
  return `Use \`${n.toLowerCase()}\` instead of \`${n}\` (in \`${e}\`) for formatting ${a} to the input \`${t}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
const rr = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, ir = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, sr = /^'([^]*?)'?$/, or = /''/g, lr = /[a-zA-Z]/;
function ut(n, e, t) {
  const a = be(), r = a.locale ?? Ga, i = a.firstWeekContainsDate ?? a.locale?.options?.firstWeekContainsDate ?? 1, s = a.weekStartsOn ?? a.locale?.options?.weekStartsOn ?? 0, o = P(n, t?.in);
  if (!ua(o))
    throw new RangeError("Invalid time value");
  let l = e.match(ir).map((u) => {
    const d = u[0];
    if (d === "p" || d === "P") {
      const b = Qa[d];
      return b(u, r.formatLong);
    }
    return u;
  }).join("").match(rr).map((u) => {
    if (u === "''")
      return { isToken: !1, value: "'" };
    const d = u[0];
    if (d === "'")
      return { isToken: !1, value: cr(u) };
    if (Wt[d])
      return { isToken: !0, value: u };
    if (d.match(lr))
      throw new RangeError(
        "Format string contains an unescaped latin alphabet character `" + d + "`"
      );
    return { isToken: !1, value: u };
  });
  r.localize.preprocessor && (l = r.localize.preprocessor(o, l));
  const c = {
    firstWeekContainsDate: i,
    weekStartsOn: s,
    locale: r
  };
  return l.map((u) => {
    if (!u.isToken) return u.value;
    const d = u.value;
    (tr(d) || er(d)) && nr(d, e, String(n));
    const b = Wt[d[0]];
    return b(o, d, r.localize, c);
  }).join("");
}
function cr(n) {
  const e = n.match(sr);
  return e ? e[1].replace(or, "'") : n;
}
function wt(n, e) {
  return P(n, e?.in).getDay();
}
function ur(n, e) {
  return P(n, e?.in).getMonth();
}
function dr(n, e) {
  return P(n, e?.in).getFullYear();
}
function fr(n, e) {
  return +P(n) > +P(e);
}
function Oe(n, e) {
  return +P(n) < +P(e);
}
function mr(n, e, t) {
  const a = be(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? a.weekStartsOn ?? a.locale?.options?.weekStartsOn ?? 0, i = P(n, t?.in), s = i.getDay(), l = (e % 7 + 7) % 7, c = 7 - r, u = e < 0 || e > 6 ? e - (s + c) % 7 : (l + c) % 7 - (s + c) % 7;
  return le(i, u, t);
}
function kn(n, e, t) {
  const [a, r] = ze(
    t?.in,
    n,
    e
  );
  return a.getFullYear() === r.getFullYear() && a.getMonth() === r.getMonth();
}
function hr(n, e, t) {
  const a = +P(n, t?.in), [r, i] = [
    +P(e.start, t?.in),
    +P(e.end, t?.in)
  ].sort((s, o) => s - o);
  return a >= r && a <= i;
}
function xe(n, e, t) {
  return le(n, -e, t);
}
function je(n, e, t) {
  return J(n, -e, t);
}
function Nt(n, e, t) {
  return ge(n, -e, t);
}
function gr(n, e, t) {
  return Pn(n, -e, t);
}
function yr(n, e = 0) {
  const t = ke(n), a = Se(n), r = te(t, { weekStartsOn: e }), i = Pt(a, { weekStartsOn: e }), s = fa({ start: r, end: i }), o = [];
  let l = [];
  return s.forEach((c, u) => {
    l.push({
      date: c,
      isCurrentMonth: c >= t && c <= a
    }), (u + 1) % 7 === 0 && (o.push(l), l = []);
  }), { weeks: o, month: n };
}
function pr(n, e = 0) {
  return e === 1 ? Nn(n) : On(n, { weekStartsOn: 0 });
}
function Ce(n, e, t, a) {
  const r = x(n);
  return !!(e && Oe(r, x(e)) || t && fr(r, x(t)) || a?.some((i) => K(i, r)));
}
function Tr(n, e) {
  const { today: t, selectionMode: a, selectedDate: r, activeRange: i, highlightWeekends: s } = e, o = a === "single" && r != null && K(n, r), l = a === "range" && i != null && K(n, i[0]), c = a === "range" && i != null && K(n, i[1]), u = a === "range" && i != null && !K(i[0], i[1]) && hr(x(n), {
    start: x(i[0]),
    end: x(i[1])
  }) && !K(n, i[0]) && !K(n, i[1]), d = K(n, t), b = s && (n.getDay() === 0 || n.getDay() === 6);
  return { isSelected: o, isRangeStart: l, isRangeEnd: c, isInRange: u, isToday: d, isWeekend: b };
}
function wr({
  date: n,
  isCurrentMonth: e,
  isSelected: t,
  isRangeStart: a,
  isRangeEnd: r,
  isInRange: i,
  isRowStart: s,
  isRowEnd: o,
  isDisabled: l,
  isToday: c,
  isWeekend: u,
  holidays: d,
  showHolidays: b,
  onClick: p,
  onMouseEnter: y,
  onMouseLeave: O
}) {
  const [_, z] = $(!1), Q = n.getDate(), f = ["dp-day"];
  e || f.push("dp-day--other-month"), l && f.push("dp-day--disabled"), c && f.push("dp-day--today"), u && f.push("dp-day--weekend"), (t || a || r) && f.push("dp-day--selected"), i && f.push("dp-day--in-range"), a && f.push("dp-day--range-start"), r && f.push("dp-day--range-end"), b || f.push("dp-day--no-holidays"), i && s && f.push("dp-day--row-start"), i && o && f.push("dp-day--row-end");
  const g = n.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  return /* @__PURE__ */ H("div", { className: "dp-day-wrapper", children: [
    (i || a || r) && /* @__PURE__ */ T(
      "div",
      {
        className: [
          "dp-range-fill",
          a ? "dp-range-fill--start" : "",
          r ? "dp-range-fill--end" : "",
          s && i ? "dp-range-fill--row-start" : "",
          o && i ? "dp-range-fill--row-end" : ""
        ].filter(Boolean).join(" "),
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ H(
      "button",
      {
        className: f.join(" "),
        onClick: () => !l && p(n),
        onMouseEnter: () => !l && y(n),
        onMouseLeave: O,
        disabled: l,
        "aria-label": g,
        "aria-pressed": t || a || r,
        tabIndex: e && !l ? 0 : -1,
        type: "button",
        children: [
          /* @__PURE__ */ T("span", { className: "dp-day-number", children: Q }),
          d.length > 0 && /* @__PURE__ */ H(
            "span",
            {
              className: "dp-holiday-dots",
              onMouseEnter: () => z(!0),
              onMouseLeave: () => z(!1),
              children: [
                d.slice(0, 2).map((M, C) => /* @__PURE__ */ T(
                  "span",
                  {
                    className: "dp-holiday-dot",
                    style: { backgroundColor: M.dotColor },
                    "aria-hidden": "true"
                  },
                  C
                )),
                _ && /* @__PURE__ */ T("span", { className: "dp-holiday-tooltip", role: "tooltip", children: d.map((M) => M.name).join(", ") })
              ]
            }
          )
        ]
      }
    )
  ] });
}
const br = 120, Dr = 10, Bt = 10;
function ye(n, e) {
  return new Date(n, e, 1);
}
function Te(n, e, t) {
  let a = ye(n.getFullYear(), n.getMonth());
  if (e) {
    const r = ye(e.getFullYear(), e.getMonth());
    a.getTime() < r.getTime() && (a = r);
  }
  if (t) {
    const r = ye(t.getFullYear(), t.getMonth());
    a.getTime() > r.getTime() && (a = r);
  }
  return a;
}
function Ae(n) {
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}
function Er(n, e, t = /* @__PURE__ */ new Date()) {
  const a = Ae(t);
  return e && a.getTime() > Ae(e).getTime() ? Ae(e) : n && a.getTime() < Ae(n).getTime() ? Ae(n) : a;
}
function Mr(n, e, t, a = /* @__PURE__ */ new Date()) {
  const r = Er(e, t, a), i = Te(ye(r.getFullYear(), r.getMonth()), e, t);
  return n === 1 ? { left: i, right: i } : { left: Te(
    ye(i.getFullYear(), i.getMonth() - 1),
    e,
    t
  ), right: i };
}
function Pr(n, e, t) {
  let a, r;
  e && t ? (a = e.getFullYear(), r = t.getFullYear()) : t ? (r = t.getFullYear(), a = r - br) : e ? (a = e.getFullYear(), r = Math.max(n, a) + Dr) : (a = n - Bt, r = n + Bt), r < a && (r = a);
  const i = [];
  for (let s = a; s <= r; s += 1) i.push(s);
  return i;
}
const Ut = {
  yearsAgo: gr,
  yearsFromNow: Pn,
  monthsAgo: je,
  monthsFromNow: J,
  weeksAgo: Nt,
  weeksFromNow: ge,
  daysAgo: xe,
  daysFromNow: le
};
function Nr(n) {
  if (!(typeof n != "number" || !Number.isFinite(n) || n < 0))
    return n;
}
function Lt(n, e) {
  if (!n) return;
  if (n === "today") return x(e);
  if (n === "yesterday") return x(xe(e, 1));
  if (typeof n != "object") return;
  const t = n, a = Object.keys(Ut).flatMap((s) => {
    if (!(s in n)) return [];
    const o = Nr(t[s]);
    return o == null ? [] : [[s, o]];
  });
  if (a.length !== 1) return;
  const [r, i] = a[0];
  return x(Ut[r](e, i));
}
function Ar(n) {
  const e = n.today ?? /* @__PURE__ */ new Date();
  let t = n.minDate, a = n.maxDate;
  const r = Lt(n.from, e);
  r && (!t || r.getTime() > x(t).getTime()) && (t = r);
  const i = Lt(n.until, e);
  return i && (!a || i.getTime() < x(a).getTime()) && (a = i), { minDate: t, maxDate: a };
}
function Or(n, e, t, a) {
  const r = ye(n, e), i = new Date(n, e + 1, 0);
  return !!(t && x(i).getTime() < x(t).getTime() || a && x(r).getTime() > x(a).getTime());
}
const Sr = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
], kr = [
  "มกราคม",
  "กุมภาพันธ์",
  "มีนาคม",
  "เมษายน",
  "พฤษภาคม",
  "มิถุนายน",
  "กรกฎาคม",
  "สิงหาคม",
  "กันยายน",
  "ตุลาคม",
  "พฤศจิกายน",
  "ธันวาคม"
];
function xr({
  month: n,
  onPrev: e,
  onNext: t,
  onMonthSelect: a,
  onYearSelect: r,
  locale: i,
  minDate: s,
  maxDate: o
}) {
  const l = ur(n), c = dr(n), u = i === "th" ? kr : Sr, d = Pr(c, s, o), b = s ? J(n, -1) < new Date(s.getFullYear(), s.getMonth(), 1) : !1, p = o ? J(n, 1) > new Date(o.getFullYear(), o.getMonth(), 1) : !1;
  return /* @__PURE__ */ H("div", { className: "dp-month-nav", children: [
    /* @__PURE__ */ T(
      "button",
      {
        className: "dp-nav-btn",
        onClick: e,
        disabled: b,
        "aria-label": "Previous month",
        children: "‹"
      }
    ),
    /* @__PURE__ */ H("div", { className: "dp-month-year-labels", children: [
      /* @__PURE__ */ T(
        "select",
        {
          className: "dp-month-select",
          value: l,
          onChange: (y) => a(Number(y.target.value)),
          "aria-label": "Select month",
          children: u.map((y, O) => /* @__PURE__ */ T("option", { value: O, disabled: Or(c, O, s, o), children: y }, O))
        }
      ),
      /* @__PURE__ */ T(
        "select",
        {
          className: "dp-year-select",
          value: c,
          onChange: (y) => r(Number(y.target.value)),
          "aria-label": "Select year",
          children: d.map((y) => /* @__PURE__ */ T("option", { value: y, children: i === "th" ? y + 543 : y }, y))
        }
      )
    ] }),
    /* @__PURE__ */ T(
      "button",
      {
        className: "dp-nav-btn",
        onClick: t,
        disabled: p,
        "aria-label": "Next month",
        children: "›"
      }
    )
  ] });
}
function Cr({ weekNumbers: n }) {
  return /* @__PURE__ */ H("div", { className: "dp-week-numbers", "aria-hidden": "true", children: [
    /* @__PURE__ */ T("div", { className: "dp-week-number-header", children: "W" }),
    n.map((e, t) => /* @__PURE__ */ T("div", { className: "dp-week-number", children: e }, t))
  ] });
}
const Rr = {
  2026: [{ date: "2026-01-01", name: "New Year’s Day", nameTH: "วันขึ้นปีใหม่", type: "public" }, { date: "2026-03-03", name: "Makha Bucha", nameTH: "วันมาฆบูชา", type: "public" }, { date: "2026-04-06", name: "Chakri Memorial Day", nameTH: "วันจักรี", type: "public" }, { date: "2026-04-13", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2026-04-14", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2026-04-15", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2026-05-01", name: "Labour Day", nameTH: "วันแรงงาน", type: "public" }, { date: "2026-05-04", name: "Coronation Day", nameTH: "วันฉัตรมงคล", type: "public" }, { date: "2026-05-31", name: "Vesak Day", nameTH: "วันวิสาขบูชา", type: "public" }, { date: "2026-06-01", name: "Substitution for Visakha Bucha Day", nameTH: "ชดเชยวันวิสาขบูชา", type: "public" }, { date: "2026-06-03", name: "Queen Suthida’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสุทิดา พัชรสุธาพิมลลักษณ พระบรมราชินี", type: "public" }, { date: "2026-07-28", name: "King’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระวชิรเกล้าเจ้าอยู่หัว", type: "public" }, { date: "2026-07-29", name: "Asalha Puja", nameTH: "วันอาสาฬหบูชา", type: "public" }, { date: "2026-07-30", name: "Buddhist Lent", nameTH: "วันเข้าพรรษา", type: "public" }, { date: "2026-08-12", name: "The Queen Mother’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง", type: "public" }, { date: "2026-10-13", name: "King Bhumibol Adulyadej Memorial Day", nameTH: "วันคล้ายวันสวรรคตพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2026-10-23", name: "King Chulalongkorn Day", nameTH: "วันปิยมหาราช", type: "public" }, { date: "2026-12-05", name: "King Bhumibol Adulyadej’s Birthday", nameTH: "วันคล้ายวันพระบรมราชสมภพ พระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2026-12-07", name: "Substitution for Father's Day", nameTH: "วันหยุดชดเชย วันพ่อแห่งชาติ", type: "public" }, { date: "2026-12-10", name: "Constitution Day", nameTH: "วันรัฐธรรมนูญ", type: "public" }, { date: "2026-12-31", name: "New Year’s Eve", nameTH: "วันสิ้นปี", type: "public" }],
  2027: [{ date: "2027-01-01", name: "New Year’s Day", nameTH: "วันขึ้นปีใหม่", type: "public" }, { date: "2027-04-06", name: "Chakri Memorial Day", nameTH: "วันจักรี", type: "public" }, { date: "2027-04-13", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2027-04-14", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2027-04-15", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2027-05-01", name: "Labour Day", nameTH: "วันแรงงาน", type: "public" }, { date: "2027-05-04", name: "Coronation Day", nameTH: "วันฉัตรมงคล", type: "public" }, { date: "2027-06-03", name: "Queen Suthida’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสุทิดา พัชรสุธาพิมลลักษณ พระบรมราชินี", type: "public" }, { date: "2027-07-28", name: "King’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระวชิรเกล้าเจ้าอยู่หัว", type: "public" }, { date: "2027-08-12", name: "The Queen Mother’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง", type: "public" }, { date: "2027-10-13", name: "King Bhumibol Adulyadej Memorial Day", nameTH: "วันคล้ายวันสวรรคตพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2027-10-23", name: "King Chulalongkorn Day", nameTH: "วันปิยมหาราช", type: "public" }, { date: "2027-12-05", name: "King Bhumibol Adulyadej’s Birthday", nameTH: "วันคล้ายวันพระบรมราชสมภพ พระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2027-12-10", name: "Constitution Day", nameTH: "วันรัฐธรรมนูญ", type: "public" }, { date: "2027-12-31", name: "New Year’s Eve", nameTH: "วันสิ้นปี", type: "public" }],
  2028: [{ date: "2028-01-01", name: "New Year’s Day", nameTH: "วันขึ้นปีใหม่", type: "public" }, { date: "2028-04-06", name: "Chakri Memorial Day", nameTH: "วันจักรี", type: "public" }, { date: "2028-04-13", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2028-04-14", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2028-04-15", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2028-05-01", name: "Labour Day", nameTH: "วันแรงงาน", type: "public" }, { date: "2028-05-04", name: "Coronation Day", nameTH: "วันฉัตรมงคล", type: "public" }, { date: "2028-06-03", name: "Queen Suthida’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสุทิดา พัชรสุธาพิมลลักษณ พระบรมราชินี", type: "public" }, { date: "2028-07-28", name: "King’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระวชิรเกล้าเจ้าอยู่หัว", type: "public" }, { date: "2028-08-12", name: "The Queen Mother’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง", type: "public" }, { date: "2028-10-13", name: "King Bhumibol Adulyadej Memorial Day", nameTH: "วันคล้ายวันสวรรคตพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2028-10-23", name: "King Chulalongkorn Day", nameTH: "วันปิยมหาราช", type: "public" }, { date: "2028-12-05", name: "King Bhumibol Adulyadej’s Birthday", nameTH: "วันคล้ายวันพระบรมราชสมภพ พระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2028-12-10", name: "Constitution Day", nameTH: "วันรัฐธรรมนูญ", type: "public" }, { date: "2028-12-31", name: "New Year’s Eve", nameTH: "วันสิ้นปี", type: "public" }],
  2029: [{ date: "2029-01-01", name: "New Year’s Day", nameTH: "วันขึ้นปีใหม่", type: "public" }, { date: "2029-04-06", name: "Chakri Memorial Day", nameTH: "วันจักรี", type: "public" }, { date: "2029-04-13", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2029-04-14", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2029-04-15", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2029-05-01", name: "Labour Day", nameTH: "วันแรงงาน", type: "public" }, { date: "2029-05-04", name: "Coronation Day", nameTH: "วันฉัตรมงคล", type: "public" }, { date: "2029-06-03", name: "Queen Suthida’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสุทิดา พัชรสุธาพิมลลักษณ พระบรมราชินี", type: "public" }, { date: "2029-07-28", name: "King’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระวชิรเกล้าเจ้าอยู่หัว", type: "public" }, { date: "2029-08-12", name: "The Queen Mother’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง", type: "public" }, { date: "2029-10-13", name: "King Bhumibol Adulyadej Memorial Day", nameTH: "วันคล้ายวันสวรรคตพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2029-10-23", name: "King Chulalongkorn Day", nameTH: "วันปิยมหาราช", type: "public" }, { date: "2029-12-05", name: "King Bhumibol Adulyadej’s Birthday", nameTH: "วันคล้ายวันพระบรมราชสมภพ พระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2029-12-10", name: "Constitution Day", nameTH: "วันรัฐธรรมนูญ", type: "public" }, { date: "2029-12-31", name: "New Year’s Eve", nameTH: "วันสิ้นปี", type: "public" }],
  2030: [{ date: "2030-01-01", name: "New Year’s Day", nameTH: "วันขึ้นปีใหม่", type: "public" }, { date: "2030-04-06", name: "Chakri Memorial Day", nameTH: "วันจักรี", type: "public" }, { date: "2030-04-13", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2030-04-14", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2030-04-15", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2030-05-01", name: "Labour Day", nameTH: "วันแรงงาน", type: "public" }, { date: "2030-05-04", name: "Coronation Day", nameTH: "วันฉัตรมงคล", type: "public" }, { date: "2030-06-03", name: "Queen Suthida’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสุทิดา พัชรสุธาพิมลลักษณ พระบรมราชินี", type: "public" }, { date: "2030-07-28", name: "King’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระวชิรเกล้าเจ้าอยู่หัว", type: "public" }, { date: "2030-08-12", name: "The Queen Mother’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง", type: "public" }, { date: "2030-10-13", name: "King Bhumibol Adulyadej Memorial Day", nameTH: "วันคล้ายวันสวรรคตพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2030-10-23", name: "King Chulalongkorn Day", nameTH: "วันปิยมหาราช", type: "public" }, { date: "2030-12-05", name: "King Bhumibol Adulyadej’s Birthday", nameTH: "วันคล้ายวันพระบรมราชสมภพ พระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2030-12-10", name: "Constitution Day", nameTH: "วันรัฐธรรมนูญ", type: "public" }, { date: "2030-12-31", name: "New Year’s Eve", nameTH: "วันสิ้นปี", type: "public" }],
  2031: [{ date: "2031-01-01", name: "New Year’s Day", nameTH: "วันขึ้นปีใหม่", type: "public" }, { date: "2031-04-06", name: "Chakri Memorial Day", nameTH: "วันจักรี", type: "public" }, { date: "2031-04-13", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2031-04-14", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2031-04-15", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2031-05-04", name: "Coronation Day", nameTH: "วันฉัตรมงคล", type: "public" }, { date: "2031-06-03", name: "Queen Suthida’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสุทิดา พัชรสุธาพิมลลักษณ พระบรมราชินี", type: "public" }, { date: "2031-07-28", name: "King’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระวชิรเกล้าเจ้าอยู่หัว", type: "public" }, { date: "2031-08-12", name: "The Queen Mother’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง", type: "public" }, { date: "2031-10-13", name: "King Bhumibol Adulyadej Memorial Day", nameTH: "วันคล้ายวันสวรรคตพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2031-10-23", name: "King Chulalongkorn Day", nameTH: "วันปิยมหาราช", type: "public" }, { date: "2031-12-05", name: "King Bhumibol Adulyadej’s Birthday", nameTH: "วันคล้ายวันพระบรมราชสมภพ พระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2031-12-10", name: "Constitution Day", nameTH: "วันรัฐธรรมนูญ", type: "public" }, { date: "2031-12-31", name: "New Year’s Eve", nameTH: "วันสิ้นปี", type: "public" }],
  2032: [{ date: "2032-01-01", name: "New Year’s Day", nameTH: "วันขึ้นปีใหม่", type: "public" }, { date: "2032-04-06", name: "Chakri Memorial Day", nameTH: "วันจักรี", type: "public" }, { date: "2032-04-13", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2032-04-14", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2032-04-15", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2032-05-04", name: "Coronation Day", nameTH: "วันฉัตรมงคล", type: "public" }, { date: "2032-06-03", name: "Queen Suthida’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสุทิดา พัชรสุธาพิมลลักษณ พระบรมราชินี", type: "public" }, { date: "2032-07-28", name: "King’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระวชิรเกล้าเจ้าอยู่หัว", type: "public" }, { date: "2032-08-12", name: "The Queen Mother’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง", type: "public" }, { date: "2032-10-13", name: "King Bhumibol Adulyadej Memorial Day", nameTH: "วันคล้ายวันสวรรคตพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2032-10-23", name: "King Chulalongkorn Day", nameTH: "วันปิยมหาราช", type: "public" }, { date: "2032-12-05", name: "King Bhumibol Adulyadej’s Birthday", nameTH: "วันคล้ายวันพระบรมราชสมภพ พระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2032-12-10", name: "Constitution Day", nameTH: "วันรัฐธรรมนูญ", type: "public" }, { date: "2032-12-31", name: "New Year’s Eve", nameTH: "วันสิ้นปี", type: "public" }],
  2033: [{ date: "2033-01-01", name: "New Year’s Day", nameTH: "วันขึ้นปีใหม่", type: "public" }, { date: "2033-04-06", name: "Chakri Memorial Day", nameTH: "วันจักรี", type: "public" }, { date: "2033-04-13", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2033-04-14", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2033-04-15", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2033-05-04", name: "Coronation Day", nameTH: "วันฉัตรมงคล", type: "public" }, { date: "2033-06-03", name: "Queen Suthida’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสุทิดา พัชรสุธาพิมลลักษณ พระบรมราชินี", type: "public" }, { date: "2033-07-28", name: "King’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระวชิรเกล้าเจ้าอยู่หัว", type: "public" }, { date: "2033-08-12", name: "The Queen Mother’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง", type: "public" }, { date: "2033-10-13", name: "King Bhumibol Adulyadej Memorial Day", nameTH: "วันคล้ายวันสวรรคตพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2033-10-23", name: "King Chulalongkorn Day", nameTH: "วันปิยมหาราช", type: "public" }, { date: "2033-12-05", name: "King Bhumibol Adulyadej’s Birthday", nameTH: "วันคล้ายวันพระบรมราชสมภพ พระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2033-12-10", name: "Constitution Day", nameTH: "วันรัฐธรรมนูญ", type: "public" }, { date: "2033-12-31", name: "New Year’s Eve", nameTH: "วันสิ้นปี", type: "public" }],
  2034: [{ date: "2034-01-01", name: "New Year’s Day", nameTH: "วันขึ้นปีใหม่", type: "public" }, { date: "2034-04-06", name: "Chakri Memorial Day", nameTH: "วันจักรี", type: "public" }, { date: "2034-04-13", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2034-04-14", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2034-04-15", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2034-05-04", name: "Coronation Day", nameTH: "วันฉัตรมงคล", type: "public" }, { date: "2034-06-03", name: "Queen Suthida’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสุทิดา พัชรสุธาพิมลลักษณ พระบรมราชินี", type: "public" }, { date: "2034-07-28", name: "King’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระวชิรเกล้าเจ้าอยู่หัว", type: "public" }, { date: "2034-08-12", name: "The Queen Mother’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง", type: "public" }, { date: "2034-10-13", name: "King Bhumibol Adulyadej Memorial Day", nameTH: "วันคล้ายวันสวรรคตพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2034-10-23", name: "King Chulalongkorn Day", nameTH: "วันปิยมหาราช", type: "public" }, { date: "2034-12-05", name: "King Bhumibol Adulyadej’s Birthday", nameTH: "วันคล้ายวันพระบรมราชสมภพ พระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2034-12-10", name: "Constitution Day", nameTH: "วันรัฐธรรมนูญ", type: "public" }, { date: "2034-12-31", name: "New Year’s Eve", nameTH: "วันสิ้นปี", type: "public" }],
  2035: [{ date: "2035-01-01", name: "New Year’s Day", nameTH: "วันขึ้นปีใหม่", type: "public" }, { date: "2035-04-06", name: "Chakri Memorial Day", nameTH: "วันจักรี", type: "public" }, { date: "2035-04-13", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2035-04-14", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2035-04-15", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2035-05-04", name: "Coronation Day", nameTH: "วันฉัตรมงคล", type: "public" }, { date: "2035-06-03", name: "Queen Suthida’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสุทิดา พัชรสุธาพิมลลักษณ พระบรมราชินี", type: "public" }, { date: "2035-07-28", name: "King’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระวชิรเกล้าเจ้าอยู่หัว", type: "public" }, { date: "2035-08-12", name: "The Queen Mother’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง", type: "public" }, { date: "2035-10-13", name: "King Bhumibol Adulyadej Memorial Day", nameTH: "วันคล้ายวันสวรรคตพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2035-10-23", name: "King Chulalongkorn Day", nameTH: "วันปิยมหาราช", type: "public" }, { date: "2035-12-05", name: "King Bhumibol Adulyadej’s Birthday", nameTH: "วันคล้ายวันพระบรมราชสมภพ พระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2035-12-10", name: "Constitution Day", nameTH: "วันรัฐธรรมนูญ", type: "public" }, { date: "2035-12-31", name: "New Year’s Eve", nameTH: "วันสิ้นปี", type: "public" }],
  2036: [{ date: "2036-01-01", name: "New Year’s Day", nameTH: "วันขึ้นปีใหม่", type: "public" }, { date: "2036-04-06", name: "Chakri Memorial Day", nameTH: "วันจักรี", type: "public" }, { date: "2036-04-13", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2036-04-14", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2036-04-15", name: "Songkran Festival", nameTH: "วันสงกรานต์", type: "public" }, { date: "2036-05-04", name: "Coronation Day", nameTH: "วันฉัตรมงคล", type: "public" }, { date: "2036-06-03", name: "Queen Suthida’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสุทิดา พัชรสุธาพิมลลักษณ พระบรมราชินี", type: "public" }, { date: "2036-07-28", name: "King’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระวชิรเกล้าเจ้าอยู่หัว", type: "public" }, { date: "2036-08-12", name: "The Queen Mother’s Birthday", nameTH: "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง", type: "public" }, { date: "2036-10-13", name: "King Bhumibol Adulyadej Memorial Day", nameTH: "วันคล้ายวันสวรรคตพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2036-10-23", name: "King Chulalongkorn Day", nameTH: "วันปิยมหาราช", type: "public" }, { date: "2036-12-05", name: "King Bhumibol Adulyadej’s Birthday", nameTH: "วันคล้ายวันพระบรมราชสมภพ พระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร", type: "public" }, { date: "2036-12-10", name: "Constitution Day", nameTH: "วันรัฐธรรมนูญ", type: "public" }, { date: "2036-12-31", name: "New Year’s Eve", nameTH: "วันสิ้นปี", type: "public" }]
};
function xn() {
  return JSON.parse(JSON.stringify(Rr));
}
const dt = /* @__PURE__ */ new Map();
function Fr(n) {
  const e = n.getFullYear(), t = String(n.getMonth() + 1).padStart(2, "0"), a = String(n.getDate()).padStart(2, "0");
  return `${e}-${t}-${a}`;
}
function vr(n, e, t) {
  return `${n}-${e}-${t.sort().join(",")}`;
}
const zt = "#EF4444";
function Hr(n, e, t = ["public"], a = !0, r = []) {
  const [i, s] = $([]);
  bn(() => {
    if (!a) return;
    const l = vr(n, e, t);
    if (dt.has(l)) {
      s(dt.get(l));
      return;
    }
    const b = (xn()[String(n)] ?? []).filter((p) => t.includes(p.type)).map((p) => ({
      ...p,
      name: e === "th" && p.nameTH ? p.nameTH : p.name
    }));
    dt.set(l, b), s(b);
  }, [n, e, JSON.stringify(t), a]);
  const o = Dn(() => {
    const l = /* @__PURE__ */ new Map();
    return i.forEach((c) => {
      const u = c.date.slice(0, 10), d = l.get(u) ?? [];
      d.push({ name: c.name, dotColor: zt }), l.set(u, d);
    }), r.forEach((c) => {
      const u = e === "th" ? c.nameTH : c.nameEN;
      l.set(c.date, [{ name: u, dotColor: c.dotColor ?? zt }]);
    }), l;
  }, [i, r, e]);
  return {
    getHolidaysForDate(l) {
      return o.get(Fr(l)) ?? [];
    }
  };
}
const Yr = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], Wr = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];
function jt({
  month: n,
  onMonthChange: e,
  selectionMode: t,
  selectedDate: a,
  rangeValue: r,
  previewRange: i,
  onDayClick: s,
  onDayHover: o,
  onAnnounce: l,
  config: c
}) {
  const {
    locale: u,
    weekStartsOn: d,
    highlightWeekends: b,
    showWeekNumbers: p,
    showHolidays: y,
    holidayTypes: O,
    customHolidays: _,
    minDate: z,
    maxDate: Q,
    disabledDates: f
  } = c, { weeks: g } = yr(n, d), M = n.getFullYear(), C = Hr(M, u, O, y, _), j = u === "th" ? Wr : Yr, I = d === 1 ? [...j.slice(1), j[0]] : j, V = d === 1 ? [1, 2, 3, 4, 5, 6, 0] : [0, 1, 2, 3, 4, 5, 6], Qe = g.map((w) => pr(w[0].date, d)), Ye = S(() => {
    const w = new Date(n.getFullYear(), n.getMonth() - 1, 1);
    e(w);
    const B = w.toLocaleString(u === "th" ? "th-TH" : "en-US", {
      month: "long",
      year: "numeric"
    });
    l(B);
  }, [n, e, u, l]), Xe = S(() => {
    const w = new Date(n.getFullYear(), n.getMonth() + 1, 1);
    e(w);
    const B = w.toLocaleString(u === "th" ? "th-TH" : "en-US", {
      month: "long",
      year: "numeric"
    });
    l(B);
  }, [n, e, u, l]), We = S(
    (w) => {
      e(new Date(n.getFullYear(), w, 1));
    },
    [n, e]
  ), Je = S(
    (w) => {
      e(new Date(w, n.getMonth(), 1));
    },
    [n, e]
  ), Ze = {
    today: /* @__PURE__ */ new Date(),
    selectionMode: t,
    selectedDate: a,
    activeRange: i ?? r,
    highlightWeekends: b
  };
  return /* @__PURE__ */ H("div", { className: "dp-calendar", children: [
    /* @__PURE__ */ T(
      xr,
      {
        month: n,
        onPrev: Ye,
        onNext: Xe,
        onMonthSelect: We,
        onYearSelect: Je,
        locale: u,
        minDate: z,
        maxDate: Q
      }
    ),
    /* @__PURE__ */ H("div", { className: "dp-grid-container", children: [
      p && /* @__PURE__ */ T(Cr, { weekNumbers: Qe }),
      /* @__PURE__ */ H("div", { className: "dp-grid", children: [
        /* @__PURE__ */ T("div", { className: "dp-weekday-row", children: I.map((w, B) => /* @__PURE__ */ T(
          "div",
          {
            className: [
              "dp-weekday-label",
              b && (V[B] === 0 || V[B] === 6) ? "dp-weekday-label--weekend" : ""
            ].filter(Boolean).join(" "),
            "aria-hidden": "true",
            children: w
          },
          B
        )) }),
        g.map((w, B) => /* @__PURE__ */ T("div", { className: "dp-week-row", children: w.map((ne, ue) => {
          const et = y ? C.getHolidaysForDate(ne.date) : [], $e = Ce(ne.date, z, Q, f), { isSelected: Me, isRangeStart: tt, isRangeEnd: nt, isInRange: at, isToday: rt, isWeekend: it } = Tr(ne.date, Ze);
          return /* @__PURE__ */ T(
            wr,
            {
              date: ne.date,
              isCurrentMonth: ne.isCurrentMonth,
              isSelected: Me,
              isRangeStart: tt,
              isRangeEnd: nt,
              isInRange: at,
              isRowStart: ue === 0,
              isRowEnd: ue === 6,
              isDisabled: $e,
              isToday: rt,
              isWeekend: it,
              holidays: et,
              showHolidays: y,
              onClick: s,
              onMouseEnter: o,
              onMouseLeave: () => o(null)
            },
            ue
          );
        }) }, B))
      ] })
    ] })
  ] });
}
const $r = [
  {
    label: "This week",
    resolve: () => {
      const n = /* @__PURE__ */ new Date();
      return [te(n, { weekStartsOn: 1 }), Pt(n, { weekStartsOn: 1 })];
    }
  },
  {
    label: "Last 7 days",
    resolve: () => {
      const n = /* @__PURE__ */ new Date();
      return [xe(n, 6), n];
    }
  },
  {
    label: "Last 30 days",
    resolve: () => {
      const n = /* @__PURE__ */ new Date();
      return [xe(n, 29), n];
    }
  },
  {
    label: "This month",
    resolve: () => {
      const n = /* @__PURE__ */ new Date();
      return [ke(n), Se(n)];
    }
  },
  {
    label: "Last month",
    resolve: () => {
      const n = je(/* @__PURE__ */ new Date(), 1);
      return [ke(n), Se(n)];
    }
  }
];
function _r({
  presets: n,
  value: e,
  minDate: t,
  maxDate: a,
  disabledDates: r,
  onSelect: i,
  display: s = "chips",
  dropdownPlaceholder: o = "Quick select range",
  dropdownAriaLabel: l = "Quick select presets"
}) {
  const c = n ?? $r, u = (p) => {
    const [y, O] = p.resolve();
    return Ce(y, t, a, r) || Ce(O, t, a, r);
  }, d = (p) => {
    if (!e) return !1;
    const [y, O] = p.resolve();
    return K(y, e[0]) && K(O, e[1]);
  }, b = c.findIndex((p) => d(p));
  return s === "dropdown" ? /* @__PURE__ */ T("div", { className: "dp-preset-dropdown-wrap", children: /* @__PURE__ */ H(
    "select",
    {
      className: "dp-preset-select",
      "aria-label": l,
      value: b >= 0 ? String(b) : "",
      onChange: (p) => {
        const y = p.target.value;
        y !== "" && i(c[Number(y)].resolve());
      },
      children: [
        /* @__PURE__ */ T("option", { value: "", children: o }),
        c.map((p, y) => /* @__PURE__ */ T("option", { value: y, disabled: u(p), children: p.label }, y))
      ]
    }
  ) }) : /* @__PURE__ */ T("div", { className: "dp-preset-chips", role: "group", "aria-label": "Quick select presets", children: c.map((p, y) => /* @__PURE__ */ T(
    "button",
    {
      className: ["dp-chip", d(p) ? "dp-chip--active" : ""].join(" "),
      onClick: () => i(p.resolve()),
      disabled: u(p),
      type: "button",
      children: p.label
    },
    y
  )) });
}
var D;
(function(n) {
  n[n.AM = 0] = "AM", n[n.PM = 1] = "PM";
})(D || (D = {}));
var A;
(function(n) {
  n[n.SUNDAY = 0] = "SUNDAY", n[n.MONDAY = 1] = "MONDAY", n[n.TUESDAY = 2] = "TUESDAY", n[n.WEDNESDAY = 3] = "WEDNESDAY", n[n.THURSDAY = 4] = "THURSDAY", n[n.FRIDAY = 5] = "FRIDAY", n[n.SATURDAY = 6] = "SATURDAY";
})(A || (A = {}));
var U;
(function(n) {
  n[n.JANUARY = 1] = "JANUARY", n[n.FEBRUARY = 2] = "FEBRUARY", n[n.MARCH = 3] = "MARCH", n[n.APRIL = 4] = "APRIL", n[n.MAY = 5] = "MAY", n[n.JUNE = 6] = "JUNE", n[n.JULY = 7] = "JULY", n[n.AUGUST = 8] = "AUGUST", n[n.SEPTEMBER = 9] = "SEPTEMBER", n[n.OCTOBER = 10] = "OCTOBER", n[n.NOVEMBER = 11] = "NOVEMBER", n[n.DECEMBER = 12] = "DECEMBER";
})(U || (U = {}));
function ce(n, e) {
  n.assign("day", e.getDate()), n.assign("month", e.getMonth() + 1), n.assign("year", e.getFullYear());
}
function Cn(n, e) {
  n.assign("hour", e.getHours()), n.assign("minute", e.getMinutes()), n.assign("second", e.getSeconds()), n.assign("millisecond", e.getMilliseconds()), n.assign("meridiem", e.getHours() < 12 ? D.AM : D.PM);
}
function he(n, e) {
  n.imply("day", e.getDate()), n.imply("month", e.getMonth() + 1), n.imply("year", e.getFullYear());
}
function At(n, e) {
  n.imply("hour", e.getHours()), n.imply("minute", e.getMinutes()), n.imply("second", e.getSeconds()), n.imply("millisecond", e.getMilliseconds()), n.imply("meridiem", e.getHours() < 12 ? D.AM : D.PM);
}
const Ir = {
  ACDT: 630,
  ACST: 570,
  ADT: -180,
  AEDT: 660,
  AEST: 600,
  AFT: 270,
  AKDT: -480,
  AKST: -540,
  ALMT: 360,
  AMST: -180,
  AMT: -240,
  ANAST: 720,
  ANAT: 720,
  AQTT: 300,
  ART: -180,
  AST: -240,
  AWDT: 540,
  AWST: 480,
  AZOST: 0,
  AZOT: -60,
  AZST: 300,
  AZT: 240,
  BNT: 480,
  BOT: -240,
  BRST: -120,
  BRT: -180,
  BST: 60,
  BTT: 360,
  CAST: 480,
  CAT: 120,
  CCT: 390,
  CDT: -300,
  CEST: 120,
  CET: {
    timezoneOffsetDuringDst: 120,
    timezoneOffsetNonDst: 60,
    dstStart: (n) => Gt(n, U.MARCH, A.SUNDAY, 2),
    dstEnd: (n) => Gt(n, U.OCTOBER, A.SUNDAY, 3)
  },
  CHADT: 825,
  CHAST: 765,
  CKT: -600,
  CLST: -180,
  CLT: -240,
  COT: -300,
  CST: -360,
  CT: {
    timezoneOffsetDuringDst: -300,
    timezoneOffsetNonDst: -360,
    dstStart: (n) => ee(n, U.MARCH, A.SUNDAY, 2, 2),
    dstEnd: (n) => ee(n, U.NOVEMBER, A.SUNDAY, 1, 2)
  },
  CVT: -60,
  CXT: 420,
  ChST: 600,
  DAVT: 420,
  EASST: -300,
  EAST: -360,
  EAT: 180,
  ECT: -300,
  EDT: -240,
  EEST: 180,
  EET: 120,
  EGST: 0,
  EGT: -60,
  EST: -300,
  ET: {
    timezoneOffsetDuringDst: -240,
    timezoneOffsetNonDst: -300,
    dstStart: (n) => ee(n, U.MARCH, A.SUNDAY, 2, 2),
    dstEnd: (n) => ee(n, U.NOVEMBER, A.SUNDAY, 1, 2)
  },
  FJST: 780,
  FJT: 720,
  FKST: -180,
  FKT: -240,
  FNT: -120,
  GALT: -360,
  GAMT: -540,
  GET: 240,
  GFT: -180,
  GILT: 720,
  GMT: 0,
  GST: 240,
  GYT: -240,
  HAA: -180,
  HAC: -300,
  HADT: -540,
  HAE: -240,
  HAP: -420,
  HAR: -360,
  HAST: -600,
  HAT: -90,
  HAY: -480,
  HKT: 480,
  HLV: -210,
  HNA: -240,
  HNC: -360,
  HNE: -300,
  HNP: -480,
  HNR: -420,
  HNT: -150,
  HNY: -540,
  HOVT: 420,
  ICT: 420,
  IDT: 180,
  IOT: 360,
  IRDT: 270,
  IRKST: 540,
  IRKT: 540,
  IRST: 210,
  IST: 330,
  JST: 540,
  KGT: 360,
  KRAST: 480,
  KRAT: 480,
  KST: 540,
  KUYT: 240,
  LHDT: 660,
  LHST: 630,
  LINT: 840,
  MAGST: 720,
  MAGT: 720,
  MART: -510,
  MAWT: 300,
  MDT: -360,
  MESZ: 120,
  MEZ: 60,
  MHT: 720,
  MMT: 390,
  MSD: 240,
  MSK: 180,
  MST: -420,
  MT: {
    timezoneOffsetDuringDst: -360,
    timezoneOffsetNonDst: -420,
    dstStart: (n) => ee(n, U.MARCH, A.SUNDAY, 2, 2),
    dstEnd: (n) => ee(n, U.NOVEMBER, A.SUNDAY, 1, 2)
  },
  MUT: 240,
  MVT: 300,
  MYT: 480,
  NCT: 660,
  NDT: -90,
  NFT: 690,
  NOVST: 420,
  NOVT: 360,
  NPT: 345,
  NST: -150,
  NUT: -660,
  NZDT: 780,
  NZST: 720,
  OMSST: 420,
  OMST: 420,
  PDT: -420,
  PET: -300,
  PETST: 720,
  PETT: 720,
  PGT: 600,
  PHOT: 780,
  PHT: 480,
  PKT: 300,
  PMDT: -120,
  PMST: -180,
  PONT: 660,
  PST: -480,
  PT: {
    timezoneOffsetDuringDst: -420,
    timezoneOffsetNonDst: -480,
    dstStart: (n) => ee(n, U.MARCH, A.SUNDAY, 2, 2),
    dstEnd: (n) => ee(n, U.NOVEMBER, A.SUNDAY, 1, 2)
  },
  PWT: 540,
  PYST: -180,
  PYT: -240,
  RET: 240,
  SAMT: 240,
  SAST: 120,
  SBT: 660,
  SCT: 240,
  SGT: 480,
  SRT: -180,
  SST: -660,
  TAHT: -600,
  TFT: 300,
  TJT: 300,
  TKT: 780,
  TLT: 540,
  TMT: 300,
  TVT: 720,
  ULAT: 480,
  UTC: 0,
  UYST: -120,
  UYT: -180,
  UZT: 300,
  VET: -210,
  VLAST: 660,
  VLAT: 660,
  VUT: 660,
  WAST: 120,
  WAT: 60,
  WEST: 60,
  WESZ: 60,
  WET: 0,
  WEZ: 0,
  WFT: 720,
  WGST: -120,
  WGT: -180,
  WIB: 420,
  WIT: 540,
  WITA: 480,
  WST: 780,
  WT: 0,
  YAKST: 600,
  YAKT: 600,
  YAPT: 600,
  YEKST: 360,
  YEKT: 360
};
function ee(n, e, t, a, r = 0) {
  let i = 0, s = 0;
  for (; s < a; )
    i++, new Date(n, e - 1, i).getDay() === t && s++;
  return new Date(n, e - 1, i, r);
}
function Gt(n, e, t, a = 0) {
  const r = t === 0 ? 7 : t, i = new Date(n, e - 1 + 1, 1, 12), s = i.getDay() === 0 ? 7 : i.getDay();
  let o;
  return s === r ? o = 7 : s < r ? o = 7 + s - r : o = s - r, i.setDate(i.getDate() - o), new Date(n, e - 1, i.getDate(), a);
}
function Rn(n, e, t = {}) {
  if (n == null)
    return null;
  if (typeof n == "number")
    return n;
  const a = t[n] ?? Ir[n];
  return a == null ? null : typeof a == "number" ? a : e == null ? null : e > a.dstStart(e.getFullYear()) && !(e > a.dstEnd(e.getFullYear())) ? a.timezoneOffsetDuringDst : a.timezoneOffsetNonDst;
}
const Br = {
  day: 0,
  second: 0,
  millisecond: 0
};
function v(n, e) {
  let t = new Date(n);
  if (e.y && (e.year = e.y, delete e.y), e.mo && (e.month = e.mo, delete e.mo), e.M && (e.month = e.M, delete e.M), e.w && (e.week = e.w, delete e.w), e.d && (e.day = e.d, delete e.d), e.h && (e.hour = e.h, delete e.h), e.m && (e.minute = e.m, delete e.m), e.s && (e.second = e.s, delete e.s), e.ms && (e.millisecond = e.ms, delete e.ms), "year" in e) {
    const a = Math.floor(e.year);
    t.setFullYear(t.getFullYear() + a);
    const r = e.year - a;
    r > 0 && (e.month = e?.month ?? 0, e.month += r * 12);
  }
  if ("quarter" in e) {
    const a = Math.floor(e.quarter);
    t.setMonth(t.getMonth() + a * 3);
    const r = e.quarter - a;
    r > 0 && (e.month = e?.month ?? 0, e.month += r * 3);
  }
  if ("month" in e) {
    const a = Math.floor(e.month);
    t.setMonth(t.getMonth() + a);
    const r = e.month - a;
    r > 0 && (e.week = e?.week ?? 0, e.week += r * 4);
  }
  if ("week" in e) {
    const a = Math.floor(e.week);
    t.setDate(t.getDate() + a * 7);
    const r = e.week - a;
    r > 0 && (e.day = e?.day ?? 0, e.day += Math.round(r * 7));
  }
  if ("day" in e) {
    const a = Math.floor(e.day);
    t.setDate(t.getDate() + a);
    const r = e.day - a;
    r > 0 && (e.hour = e?.hour ?? 0, e.hour += Math.round(r * 24));
  }
  if ("hour" in e) {
    const a = Math.floor(e.hour);
    t.setHours(t.getHours() + a);
    const r = e.hour - a;
    r > 0 && (e.minute = e?.minute ?? 0, e.minute += Math.round(r * 60));
  }
  if ("minute" in e) {
    const a = Math.floor(e.minute);
    t.setMinutes(t.getMinutes() + a);
    const r = e.minute - a;
    r > 0 && (e.second = e?.second ?? 0, e.second += Math.round(r * 60));
  }
  if ("second" in e) {
    const a = Math.floor(e.second);
    t.setSeconds(t.getSeconds() + a);
    const r = e.second - a;
    r > 0 && (e.millisecond = e?.millisecond ?? 0, e.millisecond += Math.round(r * 1e3));
  }
  if ("millisecond" in e) {
    const a = Math.floor(e.millisecond);
    t.setMilliseconds(t.getMilliseconds() + a);
  }
  return t;
}
function Ge(n) {
  const e = {};
  for (const t in n)
    e[t] = -n[t];
  return e;
}
class oe {
  instant;
  timezoneOffset;
  constructor(e, t) {
    this.instant = e ?? /* @__PURE__ */ new Date(), this.timezoneOffset = t ?? null;
  }
  static fromDate(e) {
    return new oe(e);
  }
  static fromInput(e, t) {
    if (e instanceof Date)
      return oe.fromDate(e);
    const a = e?.instant ?? /* @__PURE__ */ new Date(), r = Rn(e?.timezone, a, t);
    return new oe(a, r);
  }
  getDateWithAdjustedTimezone() {
    const e = new Date(this.instant);
    return this.timezoneOffset !== null && e.setMinutes(e.getMinutes() - this.getSystemTimezoneAdjustmentMinute(this.instant)), e;
  }
  getSystemTimezoneAdjustmentMinute(e, t) {
    e || (e = /* @__PURE__ */ new Date());
    const a = -e.getTimezoneOffset(), r = t ?? this.timezoneOffset ?? a;
    return a - r;
  }
  getTimezoneOffset() {
    return this.timezoneOffset ?? -this.instant.getTimezoneOffset();
  }
}
class N {
  knownValues;
  impliedValues;
  reference;
  _tags = /* @__PURE__ */ new Set();
  constructor(e, t) {
    if (this.reference = e, this.knownValues = {}, this.impliedValues = {}, t)
      for (const r in t)
        this.knownValues[r] = t[r];
    const a = e.getDateWithAdjustedTimezone();
    this.imply("day", a.getDate()), this.imply("month", a.getMonth() + 1), this.imply("year", a.getFullYear()), this.imply("hour", 12), this.imply("minute", 0), this.imply("second", 0), this.imply("millisecond", 0);
  }
  static createRelativeFromReference(e, t = Br) {
    let a = v(e.getDateWithAdjustedTimezone(), t);
    const r = new N(e);
    return r.addTag("result/relativeDate"), "hour" in t || "minute" in t || "second" in t || "millisecond" in t ? (r.addTag("result/relativeDateAndTime"), Cn(r, a), ce(r, a), r.assign("timezoneOffset", e.getTimezoneOffset())) : (At(r, a), r.imply("timezoneOffset", e.getTimezoneOffset()), "day" in t ? (r.assign("day", a.getDate()), r.assign("month", a.getMonth() + 1), r.assign("year", a.getFullYear()), r.assign("weekday", a.getDay())) : "week" in t ? (r.assign("day", a.getDate()), r.assign("month", a.getMonth() + 1), r.assign("year", a.getFullYear()), r.imply("weekday", a.getDay())) : (r.imply("day", a.getDate()), "month" in t ? (r.assign("month", a.getMonth() + 1), r.assign("year", a.getFullYear())) : (r.imply("month", a.getMonth() + 1), "year" in t ? r.assign("year", a.getFullYear()) : r.imply("year", a.getFullYear())))), r;
  }
  get(e) {
    return e in this.knownValues ? this.knownValues[e] : e in this.impliedValues ? this.impliedValues[e] : null;
  }
  isCertain(e) {
    return e in this.knownValues;
  }
  getCertainComponents() {
    return Object.keys(this.knownValues);
  }
  imply(e, t) {
    return e in this.knownValues ? this : (this.impliedValues[e] = t, this);
  }
  assign(e, t) {
    return this.knownValues[e] = t, delete this.impliedValues[e], this;
  }
  addDurationAsImplied(e) {
    const t = this.dateWithoutTimezoneAdjustment(), a = v(t, e);
    return ("day" in e || "week" in e || "month" in e || "year" in e) && (this.delete(["day", "weekday", "month", "year"]), this.imply("day", a.getDate()), this.imply("weekday", a.getDay()), this.imply("month", a.getMonth() + 1), this.imply("year", a.getFullYear())), ("second" in e || "minute" in e || "hour" in e) && (this.delete(["second", "minute", "hour"]), this.imply("second", a.getSeconds()), this.imply("minute", a.getMinutes()), this.imply("hour", a.getHours())), this;
  }
  delete(e) {
    typeof e == "string" && (e = [e]);
    for (const t of e)
      delete this.knownValues[t], delete this.impliedValues[t];
  }
  clone() {
    const e = new N(this.reference);
    e.knownValues = {}, e.impliedValues = {};
    for (const t in this.knownValues)
      e.knownValues[t] = this.knownValues[t];
    for (const t in this.impliedValues)
      e.impliedValues[t] = this.impliedValues[t];
    return e;
  }
  isOnlyDate() {
    return !this.isCertain("hour") && !this.isCertain("minute") && !this.isCertain("second");
  }
  isOnlyTime() {
    return !this.isCertain("weekday") && !this.isCertain("day") && !this.isCertain("month") && !this.isCertain("year");
  }
  isOnlyWeekdayComponent() {
    return this.isCertain("weekday") && !this.isCertain("day") && !this.isCertain("month");
  }
  isDateWithUnknownYear() {
    return this.isCertain("month") && !this.isCertain("year");
  }
  isValidDate() {
    const e = new Date(Date.UTC(this.get("year"), this.get("month") - 1, this.get("day"), this.get("hour"), this.get("minute"), this.get("second"), this.get("millisecond")));
    return e.setUTCFullYear(this.get("year")), !(e.getUTCFullYear() !== this.get("year") || e.getUTCMonth() !== this.get("month") - 1 || e.getUTCDate() !== this.get("day") || this.get("hour") != null && e.getUTCHours() != this.get("hour") || this.get("minute") != null && e.getUTCMinutes() != this.get("minute"));
  }
  toString() {
    return `[ParsingComponents {
            tags: ${JSON.stringify(Array.from(this._tags).sort())}, 
            knownValues: ${JSON.stringify(this.knownValues)}, 
            impliedValues: ${JSON.stringify(this.impliedValues)}}, 
            reference: ${JSON.stringify(this.reference)}]`;
  }
  date() {
    const e = this.get("timezoneOffset") ?? this.reference.timezoneOffset;
    if (e == null)
      return this.dateWithoutTimezoneAdjustment();
    const t = new Date(Date.UTC(this.get("year"), this.get("month") - 1, this.get("day"), this.get("hour"), this.get("minute"), this.get("second"), this.get("millisecond")));
    return t.setUTCFullYear(this.get("year")), new Date(t.getTime() - e * 6e4);
  }
  addTag(e) {
    return this._tags.add(e), this;
  }
  addTags(e) {
    for (const t of e)
      this._tags.add(t);
    return this;
  }
  tags() {
    return new Set(this._tags);
  }
  dateWithoutTimezoneAdjustment() {
    const e = new Date(this.get("year"), this.get("month") - 1, this.get("day"), this.get("hour"), this.get("minute"), this.get("second"), this.get("millisecond"));
    return e.setFullYear(this.get("year")), e;
  }
}
class De {
  refDate;
  index;
  text;
  reference;
  start;
  end;
  constructor(e, t, a, r, i) {
    this.reference = e, this.refDate = e.instant, this.index = t, this.text = a, this.start = r || new N(e), this.end = i;
  }
  clone() {
    const e = new De(this.reference, this.index, this.text);
    return e.start = this.start ? this.start.clone() : null, e.end = this.end ? this.end.clone() : null, e;
  }
  date() {
    return this.start.date();
  }
  addTag(e) {
    return this.start.addTag(e), this.end && this.end.addTag(e), this;
  }
  addTags(e) {
    return this.start.addTags(e), this.end && this.end.addTags(e), this;
  }
  tags() {
    const e = new Set(this.start.tags());
    if (this.end)
      for (const t of this.end.tags())
        e.add(t);
    return e;
  }
  toString() {
    const e = Array.from(this.tags()).sort();
    return `[ParsingResult {index: ${this.index}, text: '${this.text}', tags: ${JSON.stringify(e)} ...}]`;
  }
}
function Fn(n, e, t = "\\s{0,5},?\\s{0,5}") {
  const a = e.replace(/\((?!\?)/g, "(?:");
  return `${n}${a}(?:${t}${a}){0,10}`;
}
function Ur(n) {
  let e;
  return n instanceof Array ? e = [...n] : n instanceof Map ? e = Array.from(n.keys()) : e = Object.keys(n), e;
}
function G(n) {
  return `(?:${Ur(n).sort((t, a) => a.length - t.length).join("|").replace(/\./g, "\\.")})`;
}
function vn(n) {
  return n < 100 && (n > 50 ? n = n + 1900 : n = n + 2e3), n;
}
function Re(n, e, t) {
  let a = new Date(n);
  a.setMonth(t - 1), a.setDate(e);
  const r = v(a, { year: 1 }), i = v(a, { year: -1 });
  return Math.abs(r.getTime() - n.getTime()) < Math.abs(a.getTime() - n.getTime()) ? a = r : Math.abs(i.getTime() - n.getTime()) < Math.abs(a.getTime() - n.getTime()) && (a = i), a.getFullYear();
}
const bt = {
  sunday: 0,
  sun: 0,
  "sun.": 0,
  monday: 1,
  mon: 1,
  "mon.": 1,
  tuesday: 2,
  tue: 2,
  "tue.": 2,
  wednesday: 3,
  wed: 3,
  "wed.": 3,
  thursday: 4,
  thurs: 4,
  "thurs.": 4,
  thur: 4,
  "thur.": 4,
  thu: 4,
  "thu.": 4,
  friday: 5,
  fri: 5,
  "fri.": 5,
  saturday: 6,
  sat: 6,
  "sat.": 6
}, Hn = {
  january: 1,
  february: 2,
  march: 3,
  april: 4,
  may: 5,
  june: 6,
  july: 7,
  august: 8,
  september: 9,
  october: 10,
  november: 11,
  december: 12
}, q = {
  ...Hn,
  jan: 1,
  "jan.": 1,
  feb: 2,
  "feb.": 2,
  mar: 3,
  "mar.": 3,
  apr: 4,
  "apr.": 4,
  jun: 6,
  "jun.": 6,
  jul: 7,
  "jul.": 7,
  aug: 8,
  "aug.": 8,
  sep: 9,
  "sep.": 9,
  sept: 9,
  "sept.": 9,
  oct: 10,
  "oct.": 10,
  nov: 11,
  "nov.": 11,
  dec: 12,
  "dec.": 12
}, Dt = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12
}, Et = {
  first: 1,
  second: 2,
  third: 3,
  fourth: 4,
  fifth: 5,
  sixth: 6,
  seventh: 7,
  eighth: 8,
  ninth: 9,
  tenth: 10,
  eleventh: 11,
  twelfth: 12,
  thirteenth: 13,
  fourteenth: 14,
  fifteenth: 15,
  sixteenth: 16,
  seventeenth: 17,
  eighteenth: 18,
  nineteenth: 19,
  twentieth: 20,
  "twenty first": 21,
  "twenty-first": 21,
  "twenty second": 22,
  "twenty-second": 22,
  "twenty third": 23,
  "twenty-third": 23,
  "twenty fourth": 24,
  "twenty-fourth": 24,
  "twenty fifth": 25,
  "twenty-fifth": 25,
  "twenty sixth": 26,
  "twenty-sixth": 26,
  "twenty seventh": 27,
  "twenty-seventh": 27,
  "twenty eighth": 28,
  "twenty-eighth": 28,
  "twenty ninth": 29,
  "twenty-ninth": 29,
  thirtieth: 30,
  "thirty first": 31,
  "thirty-first": 31
}, Yn = {
  second: "second",
  seconds: "second",
  minute: "minute",
  minutes: "minute",
  hour: "hour",
  hours: "hour",
  day: "day",
  days: "day",
  week: "week",
  weeks: "week",
  month: "month",
  months: "month",
  quarter: "quarter",
  quarters: "quarter",
  year: "year",
  years: "year"
}, Ve = {
  s: "second",
  sec: "second",
  second: "second",
  seconds: "second",
  m: "minute",
  min: "minute",
  mins: "minute",
  minute: "minute",
  minutes: "minute",
  h: "hour",
  hr: "hour",
  hrs: "hour",
  hour: "hour",
  hours: "hour",
  d: "day",
  day: "day",
  days: "day",
  w: "week",
  week: "week",
  weeks: "week",
  mo: "month",
  mon: "month",
  mos: "month",
  month: "month",
  months: "month",
  qtr: "quarter",
  quarter: "quarter",
  quarters: "quarter",
  y: "year",
  yr: "year",
  year: "year",
  years: "year",
  ...Yn
}, Wn = `(?:${G(Dt)}|[0-9]+|[0-9]+\\.[0-9]+|half(?:\\s{0,2}an?)?|an?\\b(?:\\s{0,2}few)?|few|several|the|a?\\s{0,2}couple\\s{0,2}(?:of)?)`;
function Lr(n) {
  const e = n.toLowerCase();
  return Dt[e] !== void 0 ? Dt[e] : e === "a" || e === "an" || e == "the" ? 1 : e.match(/few/) ? 3 : e.match(/half/) ? 0.5 : e.match(/couple/) ? 2 : e.match(/several/) ? 7 : parseFloat(e);
}
const Ue = `(?:${G(Et)}|[0-9]{1,2}(?:st|nd|rd|th)?)`;
function Le(n) {
  let e = n.toLowerCase();
  return Et[e] !== void 0 ? Et[e] : (e = e.replace(/(?:st|nd|rd|th)$/i, ""), parseInt(e));
}
const Ke = "(?:[1-9][0-9]{0,3}\\s{0,2}(?:BE|AD|BC|BCE|CE)|[1-9][0-9]{3}|[0-9]{2}(?!\\w|:\\d|\\s+(?:am|pm|o\\s*clock|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)))";
function Fe(n) {
  if (/BE/i.test(n))
    return n = n.replace(/BE/i, ""), parseInt(n) - 543;
  if (/BCE?/i.test(n))
    return n = n.replace(/BCE?/i, ""), -parseInt(n);
  if (/(AD|CE)/i.test(n))
    return n = n.replace(/(AD|CE)/i, ""), parseInt(n);
  const e = parseInt(n);
  return vn(e);
}
const $n = `(${Wn})\\s{0,3}(${G(Ve)})`, Vt = new RegExp($n, "i"), zr = `(${Wn})\\s{0,3}(${G(Yn)})`, _n = "\\s{0,5},?(?:\\s*and)?\\s{0,5}", ve = Fn("(?:(?:about|around)\\s{0,3})?", $n, _n), qe = Fn("(?:(?:about|around)\\s{0,3})?", zr, _n);
function Ee(n) {
  const e = {};
  let t = n, a = Vt.exec(t);
  for (; a; )
    jr(e, a), t = t.substring(a[0].length).trim(), a = Vt.exec(t);
  return Object.keys(e).length == 0 ? null : e;
}
function jr(n, e) {
  if (e[0].match(/^[a-zA-Z]+$/))
    return;
  const t = Lr(e[1]), a = Ve[e[2].toLowerCase()];
  n[a] = t;
}
class R {
  innerPatternHasChange(e, t) {
    return this.innerPattern(e) !== t;
  }
  patternLeftBoundary() {
    return "(\\W|^)";
  }
  cachedInnerPattern = null;
  cachedPattern = null;
  pattern(e) {
    return this.cachedInnerPattern && !this.innerPatternHasChange(e, this.cachedInnerPattern) ? this.cachedPattern : (this.cachedInnerPattern = this.innerPattern(e), this.cachedPattern = new RegExp(`${this.patternLeftBoundary()}${this.cachedInnerPattern.source}`, this.cachedInnerPattern.flags), this.cachedPattern);
  }
  extract(e, t) {
    const a = t[1] ?? "";
    t.index = t.index + a.length, t[0] = t[0].substring(a.length);
    for (let r = 2; r < t.length; r++)
      t[r - 1] = t[r];
    return this.innerExtract(e, t);
  }
}
const Gr = new RegExp(`(?:(?:within|in|for)\\s*)?(?:(?:about|around|roughly|approximately|just)\\s*(?:~\\s*)?)?(${ve})(?=\\W|$)`, "i"), Vr = new RegExp(`(?:within|in|for)\\s*(?:(?:about|around|roughly|approximately|just)\\s*(?:~\\s*)?)?(${ve})(?=\\W|$)`, "i"), Kr = new RegExp(`(?:within|in|for)\\s*(?:(?:about|around|roughly|approximately|just)\\s*(?:~\\s*)?)?(${qe})(?=\\W|$)`, "i");
class qr extends R {
  strictMode;
  constructor(e) {
    super(), this.strictMode = e;
  }
  innerPattern(e) {
    return this.strictMode ? Kr : e.option.forwardDate ? Gr : Vr;
  }
  innerExtract(e, t) {
    if (t[0].match(/^for\s*the\s*\w+/i))
      return null;
    const a = Ee(t[1]);
    return a ? N.createRelativeFromReference(e.reference, a) : null;
  }
}
const Qr = new RegExp(`(?:on\\s{0,3})?(${Ue})(?:\\s{0,3}(?:to|\\-|\\–|until|through|till)\\s{0,3}(${Ue}))?(?:-|/|\\s{0,3}(?:of)?\\s{0,3})(${G(q)})(?:(?:-|/|,?\\s{0,3})(${Ke}(?!\\w)))?(?=\\W|$)`, "i"), Kt = 1, qt = 2, Xr = 3, Qt = 4;
class Jr extends R {
  innerPattern() {
    return Qr;
  }
  innerExtract(e, t) {
    const a = e.createParsingResult(t.index, t[0]), r = q[t[Xr].toLowerCase()], i = Le(t[Kt]);
    if (i > 31)
      return t.index = t.index + t[Kt].length, null;
    if (a.start.assign("month", r), a.start.assign("day", i), t[Qt]) {
      const s = Fe(t[Qt]);
      a.start.assign("year", s);
    } else {
      const s = Re(e.refDate, i, r);
      a.start.imply("year", s);
    }
    if (t[qt]) {
      const s = Le(t[qt]);
      a.end = a.start.clone(), a.end.assign("day", s);
    }
    return a;
  }
}
const Zr = new RegExp(`(${G(q)})(?:-|/|\\s*,?\\s*)(${Ue})(?!\\s*(?:am|pm))\\s*(?:(?:to|\\-)\\s*(${Ue})\\s*)?(?:(?:-|/|\\s*,\\s*|\\s+)(${Ke}))?(?=\\W|$)(?!\\:\\d)`, "i"), ei = 1, Xt = 2, ft = 3, mt = 4;
class ti extends R {
  shouldSkipYearLikeDate;
  constructor(e) {
    super(), this.shouldSkipYearLikeDate = e;
  }
  innerPattern() {
    return Zr;
  }
  innerExtract(e, t) {
    const a = q[t[ei].toLowerCase()], r = Le(t[Xt]);
    if (r > 31 || this.shouldSkipYearLikeDate && !t[ft] && !t[mt] && t[Xt].match(/^\d{2}$/))
      return null;
    const i = e.createParsingComponents({
      day: r,
      month: a
    }).addTag("parser/ENMonthNameMiddleEndianParser");
    if (t[mt]) {
      const l = Fe(t[mt]);
      i.assign("year", l);
    } else {
      const l = Re(e.refDate, r, a);
      i.imply("year", l);
    }
    if (!t[ft])
      return i;
    const s = Le(t[ft]), o = e.createParsingResult(t.index, t[0]);
    return o.start = i, o.end = i.clone(), o.end.assign("day", s), o;
  }
}
const ni = new RegExp(`((?:in)\\s*)?(${G(q)})\\s*(?:(?:,|-|of)?\\s*(${Ke})?)?(?=[^\\s\\w]|\\s+[^0-9]|\\s+$|$)`, "i"), ai = 1, ri = 2, Jt = 3;
class ii extends R {
  innerPattern() {
    return ni;
  }
  innerExtract(e, t) {
    const a = t[ri].toLowerCase();
    if (t[0].length <= 3 && !Hn[a])
      return null;
    const r = e.createParsingResult(t.index + (t[ai] || "").length, t.index + t[0].length);
    r.start.imply("day", 1), r.start.addTag("parser/ENMonthNameParser");
    const i = q[a];
    if (r.start.assign("month", i), t[Jt]) {
      const s = Fe(t[Jt]);
      r.start.assign("year", s);
    } else {
      const s = Re(e.refDate, 1, i);
      r.start.imply("year", s);
    }
    return r;
  }
}
const si = new RegExp(`([0-9]{4})[-\\.\\/\\s](?:(${G(q)})|([0-9]{1,2}))[-\\.\\/\\s]([0-9]{1,2})(?=\\W|$)`, "i"), oi = 1, li = 2, Zt = 3, ci = 4;
class ui extends R {
  strictMonthDateOrder;
  constructor(e) {
    super(), this.strictMonthDateOrder = e;
  }
  innerPattern() {
    return si;
  }
  innerExtract(e, t) {
    const a = parseInt(t[oi]);
    let r = parseInt(t[ci]), i = t[Zt] ? parseInt(t[Zt]) : q[t[li].toLowerCase()];
    if (i < 1 || i > 12) {
      if (this.strictMonthDateOrder)
        return null;
      r >= 1 && r <= 12 && ([i, r] = [r, i]);
    }
    return r < 1 || r > 31 ? null : {
      day: r,
      month: i,
      year: a
    };
  }
}
const di = "(?:[1-9][0-9]{0,3}\\s{0,2}(?:BE|AD|BC|BCE|CE)|[1-9][0-9]{3})", fi = new RegExp(`(${di})(?:\\s*[-.\\/,]?\\s*|\\s+of\\s+)(${G(q)})(?=[^\\s\\w]|\\s+[^0-9]|\\s+$|$)`, "i"), mi = 1, hi = 2;
class gi extends R {
  innerPattern() {
    return fi;
  }
  innerExtract(e, t) {
    const a = Fe(t[mi]), r = t[hi].toLowerCase(), i = q[r], s = e.createParsingResult(t.index, t[0]);
    return s.start.imply("day", 1), s.start.assign("month", i), s.start.assign("year", a), s.start.addTag("parser/ENYearMonthNameParser"), s;
  }
}
const yi = new RegExp("([0-9]|0[1-9]|1[012])/([0-9]{4})", "i"), pi = 1, Ti = 2;
class wi extends R {
  innerPattern() {
    return yi;
  }
  innerExtract(e, t) {
    if (/\d\/?$/.test(e.text.substring(0, t.index)))
      return null;
    const a = parseInt(t[Ti]), r = parseInt(t[pi]);
    return e.createParsingComponents().imply("day", 1).assign("month", r).assign("year", a);
  }
}
function bi(n, e, t, a) {
  return new RegExp(`${n}${e}(\\d{1,4})(?:(?:\\.|:|：)(\\d{1,2})(?:(?::|：)(\\d{2})(?:\\.(\\d{1,6}))?)?)?(?:\\s*(a\\.m\\.|p\\.m\\.|am?|pm?))?${t}`, a);
}
function Di(n, e) {
  return new RegExp(`^(${n})(\\d{1,4})(?:(?:\\.|\\:|\\：)(\\d{1,2})(?:(?:\\.|\\:|\\：)(\\d{1,2})(?:\\.(\\d{1,6}))?)?)?(?:\\s*(a\\.m\\.|p\\.m\\.|am?|pm?))?${e}`, "i");
}
const ht = 2, ie = 3, _e = 4, Ie = 5, me = 6;
class Ei {
  strictMode;
  constructor(e = !1) {
    this.strictMode = e;
  }
  patternFlags() {
    return "i";
  }
  primaryPatternLeftBoundary() {
    return "(^|\\s|T|\\b)";
  }
  primarySuffix() {
    return "(?!/)(?=\\W|$)";
  }
  followingSuffix() {
    return "(?!/)(?=\\W|$)";
  }
  pattern(e) {
    return this.getPrimaryTimePatternThroughCache();
  }
  extract(e, t) {
    const a = this.extractPrimaryTimeComponents(e, t);
    if (!a)
      return t[0].match(/^\d{4}/) ? (t.index += 4, null) : (t.index += t[0].length, null);
    const r = t.index + t[1].length, i = t[0].substring(t[1].length), s = e.createParsingResult(r, i, a);
    t.index += t[0].length;
    const o = e.text.substring(t.index), c = this.getFollowingTimePatternThroughCache().exec(o);
    return i.match(/^\d{3,4}/) && c && (c[0].match(/^\s*([+-])\s*\d{2,4}$/) || c[0].match(/^\s*([+-])\s*\d{2}\W\d{2}/)) ? null : !c || c[0].match(/^\s*([+-])\s*\d{3,4}$/) ? this.checkAndReturnWithoutFollowingPattern(s) : (s.end = this.extractFollowingTimeComponents(e, c, s), s.end && (s.text += c[0]), this.checkAndReturnWithFollowingPattern(s));
  }
  extractPrimaryTimeComponents(e, t, a = !1) {
    const r = e.createParsingComponents();
    let i = 0, s = null, o = parseInt(t[ht]);
    if (o > 100) {
      if (t[ht].length == 4 && t[ie] == null && !t[me] || this.strictMode || t[ie] != null)
        return null;
      i = o % 100, o = Math.floor(o / 100);
    }
    if (o > 24)
      return null;
    if (t[ie] != null) {
      if (t[ie].length == 1 && !t[me])
        return null;
      i = parseInt(t[ie]);
    }
    if (i >= 60)
      return null;
    if (o > 12 && (s = D.PM), t[me] != null) {
      if (o > 12)
        return null;
      const l = t[me][0].toLowerCase();
      l == "a" && (s = D.AM, o == 12 && (o = 0)), l == "p" && (s = D.PM, o != 12 && (o += 12));
    }
    if (r.assign("hour", o), r.assign("minute", i), s !== null ? r.assign("meridiem", s) : o < 12 ? r.imply("meridiem", D.AM) : r.imply("meridiem", D.PM), t[Ie] != null) {
      const l = parseInt(t[Ie].substring(0, 3));
      if (l >= 1e3)
        return null;
      r.assign("millisecond", l);
    }
    if (t[_e] != null) {
      const l = parseInt(t[_e]);
      if (l >= 60)
        return null;
      r.assign("second", l);
    }
    return r;
  }
  extractFollowingTimeComponents(e, t, a) {
    const r = e.createParsingComponents();
    if (t[Ie] != null) {
      const l = parseInt(t[Ie].substring(0, 3));
      if (l >= 1e3)
        return null;
      r.assign("millisecond", l);
    }
    if (t[_e] != null) {
      const l = parseInt(t[_e]);
      if (l >= 60)
        return null;
      r.assign("second", l);
    }
    let i = parseInt(t[ht]), s = 0, o = -1;
    if (t[ie] != null ? s = parseInt(t[ie]) : i > 100 && (s = i % 100, i = Math.floor(i / 100)), s >= 60 || i > 24)
      return null;
    if (i >= 12 && (o = D.PM), t[me] != null) {
      if (i > 12)
        return null;
      const l = t[me][0].toLowerCase();
      l == "a" && (o = D.AM, i == 12 && (i = 0, r.isCertain("day") || r.addDurationAsImplied({ day: 1 }))), l == "p" && (o = D.PM, i != 12 && (i += 12)), a.start.isCertain("meridiem") || (o == D.AM ? (a.start.imply("meridiem", D.AM), a.start.get("hour") == 12 && a.start.assign("hour", 0)) : (a.start.imply("meridiem", D.PM), a.start.get("hour") != 12 && a.start.assign("hour", a.start.get("hour") + 12)));
    }
    return r.assign("hour", i), r.assign("minute", s), o >= 0 ? r.assign("meridiem", o) : a.start.isCertain("meridiem") && a.start.get("hour") > 12 ? a.start.get("hour") - 12 > i ? r.imply("meridiem", D.AM) : i <= 12 && (r.assign("hour", i + 12), r.assign("meridiem", D.PM)) : i > 12 ? r.imply("meridiem", D.PM) : i <= 12 && r.imply("meridiem", D.AM), r.date().getTime() < a.start.date().getTime() && r.addDurationAsImplied({ day: 1 }), r;
  }
  checkAndReturnWithoutFollowingPattern(e) {
    if (e.text.match(/^\d$/) || e.text.match(/^\d\d\d+$/) || e.text.match(/\d[apAP]$/))
      return null;
    const t = e.text.match(/[^\d:.](\d[\d.]+)$/);
    if (t) {
      const a = t[1];
      if (this.strictMode || a.includes(".") && !a.match(/\d(\.\d{2})+$/) || parseInt(a) > 24)
        return null;
    }
    return e;
  }
  checkAndReturnWithFollowingPattern(e) {
    if (e.text.match(/^\d+-\d+$/))
      return null;
    const t = e.text.match(/[^\d:.](\d[\d.]+)\s*-\s*(\d[\d.]+)$/);
    if (t) {
      if (this.strictMode)
        return null;
      const a = t[1], r = t[2];
      if (r.includes(".") && !r.match(/\d(\.\d{2})+$/))
        return null;
      const i = parseInt(r), s = parseInt(a);
      if (i > 24 || s > 24)
        return null;
    }
    return e;
  }
  cachedPrimaryPrefix = null;
  cachedPrimarySuffix = null;
  cachedPrimaryTimePattern = null;
  getPrimaryTimePatternThroughCache() {
    const e = this.primaryPrefix(), t = this.primarySuffix();
    return this.cachedPrimaryPrefix === e && this.cachedPrimarySuffix === t ? this.cachedPrimaryTimePattern : (this.cachedPrimaryTimePattern = bi(this.primaryPatternLeftBoundary(), e, t, this.patternFlags()), this.cachedPrimaryPrefix = e, this.cachedPrimarySuffix = t, this.cachedPrimaryTimePattern);
  }
  cachedFollowingPhase = null;
  cachedFollowingSuffix = null;
  cachedFollowingTimePatten = null;
  getFollowingTimePatternThroughCache() {
    const e = this.followingPhase(), t = this.followingSuffix();
    return this.cachedFollowingPhase === e && this.cachedFollowingSuffix === t ? this.cachedFollowingTimePatten : (this.cachedFollowingTimePatten = Di(e, t), this.cachedFollowingPhase = e, this.cachedFollowingSuffix = t, this.cachedFollowingTimePatten);
  }
}
class Mi extends Ei {
  constructor(e) {
    super(e);
  }
  followingPhase() {
    return "\\s*(?:\\-|\\–|\\~|\\〜|to|until|through|till|\\?)\\s*";
  }
  primaryPrefix() {
    return "(?:(?:at|from)\\s*)??";
  }
  primarySuffix() {
    return "(?:\\s*(?:o\\W*clock|at\\s*night|in\\s*the\\s*(?:morning|afternoon)))?(?!/)(?=\\W|$)";
  }
  extractPrimaryTimeComponents(e, t) {
    const a = super.extractPrimaryTimeComponents(e, t);
    if (!a)
      return a;
    if (t[0].endsWith("night")) {
      const r = a.get("hour");
      r >= 6 && r < 12 ? (a.assign("hour", a.get("hour") + 12), a.assign("meridiem", D.PM)) : r < 6 && a.assign("meridiem", D.AM);
    }
    if (t[0].endsWith("afternoon")) {
      a.assign("meridiem", D.PM);
      const r = a.get("hour");
      r >= 0 && r <= 6 && a.assign("hour", a.get("hour") + 12);
    }
    return t[0].endsWith("morning") && (a.assign("meridiem", D.AM), a.get("hour") < 12 && a.assign("hour", a.get("hour"))), a.addTag("parser/ENTimeExpressionParser");
  }
  extractFollowingTimeComponents(e, t, a) {
    const r = super.extractFollowingTimeComponents(e, t, a);
    return r && r.addTag("parser/ENTimeExpressionParser"), r;
  }
}
const Pi = new RegExp(`(${ve})\\s{0,5}(?:ago|before|earlier)(?=\\W|$)`, "i"), Ni = new RegExp(`(${qe})\\s{0,5}(?:ago|before|earlier)(?=\\W|$)`, "i");
class Ai extends R {
  strictMode;
  constructor(e) {
    super(), this.strictMode = e;
  }
  innerPattern() {
    return this.strictMode ? Ni : Pi;
  }
  innerExtract(e, t) {
    const a = Ee(t[1]);
    return a ? N.createRelativeFromReference(e.reference, Ge(a)) : null;
  }
}
const Oi = new RegExp(`(${ve})\\s{0,5}(?:later|after|from now|henceforth|forward|out)(?=(?:\\W|$))`, "i"), Si = new RegExp(`(${qe})\\s{0,5}(later|after|from now)(?=\\W|$)`, "i"), ki = 1;
class xi extends R {
  strictMode;
  constructor(e) {
    super(), this.strictMode = e;
  }
  innerPattern() {
    return this.strictMode ? Si : Oi;
  }
  innerExtract(e, t) {
    const a = Ee(t[ki]);
    return a ? N.createRelativeFromReference(e.reference, a) : null;
  }
}
class In {
  refine(e, t) {
    return t.filter((a) => this.isValid(e, a));
  }
}
class He {
  refine(e, t) {
    if (t.length < 2)
      return t;
    const a = [];
    let r = t[0], i = null;
    for (let s = 1; s < t.length; s++) {
      i = t[s];
      const o = e.text.substring(r.index + r.text.length, i.index);
      if (!this.shouldMergeResults(o, r, i, e))
        a.push(r), r = i;
      else {
        const l = r, c = i, u = this.mergeResults(o, l, c, e);
        e.debug(() => {
          console.log(`${this.constructor.name} merged ${l} and ${c} into ${u}`);
        }), r = u;
      }
    }
    return r != null && a.push(r), a;
  }
}
class Ci extends He {
  shouldMergeResults(e, t, a) {
    return !t.end && !a.end && e.match(this.patternBetween()) != null;
  }
  mergeResults(e, t, a) {
    if (!t.start.isOnlyWeekdayComponent() && !a.start.isOnlyWeekdayComponent() && (a.start.getCertainComponents().forEach((i) => {
      t.start.isCertain(i) || t.start.imply(i, a.start.get(i));
    }), t.start.getCertainComponents().forEach((i) => {
      a.start.isCertain(i) || a.start.imply(i, t.start.get(i));
    })), t.start.date() > a.start.date()) {
      let i = t.start.date(), s = a.start.date();
      a.start.isOnlyWeekdayComponent() && v(s, { day: 7 }) > i ? (s = v(s, { day: 7 }), a.start.imply("day", s.getDate()), a.start.imply("month", s.getMonth() + 1), a.start.imply("year", s.getFullYear())) : t.start.isOnlyWeekdayComponent() && v(i, { day: -7 }) < s ? (i = v(i, { day: -7 }), t.start.imply("day", i.getDate()), t.start.imply("month", i.getMonth() + 1), t.start.imply("year", i.getFullYear())) : a.start.isDateWithUnknownYear() && v(s, { year: 1 }) > i ? (s = v(s, { year: 1 }), a.start.imply("year", s.getFullYear())) : t.start.isDateWithUnknownYear() && v(i, { year: -1 }) < s ? (i = v(i, { year: -1 }), t.start.imply("year", i.getFullYear())) : [a, t] = [t, a];
    }
    const r = t.clone();
    return r.start = t.start, r.end = a.start, r.index = Math.min(t.index, a.index), t.index < a.index ? r.text = t.text + e + a.text : r.text = a.text + e + t.text, r;
  }
}
class Ri extends Ci {
  patternBetween() {
    return /^\s*(to|-|–|until|through|till)\s*$/i;
  }
}
function en(n, e) {
  const t = n.clone(), a = n.start, r = e.start;
  if (t.start = tn(a, r), n.end != null || e.end != null) {
    const i = n.end == null ? n.start : n.end, s = e.end == null ? e.start : e.end, o = tn(i, s);
    if (n.end == null && o.date().getTime() < t.start.date().getTime()) {
      const l = new Date(o.date().getTime());
      l.setDate(l.getDate() + 1), o.isCertain("day") ? ce(o, l) : he(o, l);
    }
    t.end = o;
  }
  return t;
}
function tn(n, e) {
  const t = n.clone();
  e.isCertain("hour") ? (t.assign("hour", e.get("hour")), t.assign("minute", e.get("minute")), e.isCertain("second") ? (t.assign("second", e.get("second")), e.isCertain("millisecond") ? t.assign("millisecond", e.get("millisecond")) : t.imply("millisecond", e.get("millisecond"))) : (t.imply("second", e.get("second")), t.imply("millisecond", e.get("millisecond")))) : (t.imply("hour", e.get("hour")), t.imply("minute", e.get("minute")), t.imply("second", e.get("second")), t.imply("millisecond", e.get("millisecond"))), e.isCertain("timezoneOffset") && t.assign("timezoneOffset", e.get("timezoneOffset"));
  const a = n.get("meridiem") != null && (n.isCertain("meridiem") || Array.from(n.tags()).some((r) => r.startsWith("casualReference/")));
  return e.isCertain("meridiem") ? t.assign("meridiem", e.get("meridiem")) : e.get("meridiem") != null && !a && t.imply("meridiem", e.get("meridiem")), t.get("meridiem") == D.PM && t.get("hour") < 12 && (e.isCertain("hour") ? t.assign("hour", t.get("hour") + 12) : t.imply("hour", t.get("hour") + 12)), t.addTags(n.tags()), t.addTags(e.tags()), t;
}
class Fi extends He {
  shouldMergeResults(e, t, a) {
    const r = t.start.isOnlyDate() && a.start.isOnlyTime(), i = t.start.isOnlyTime() && a.start.isOnlyDate();
    return i && e.trim() === ":" ? !1 : (r || i) && e.match(this.patternBetween()) != null;
  }
  mergeResults(e, t, a) {
    const r = t.start.isOnlyDate() ? en(t, a) : en(a, t);
    return r.index = t.index, r.text = t.text + e + a.text, r;
  }
}
class nn extends Fi {
  patternBetween() {
    return new RegExp("^\\s*(T|at|after|before|on|of|,|-|\\.|∙|:)?\\s*$");
  }
}
const vi = new RegExp("^\\s*,?\\s*\\(?([A-Z]{2,4})\\)?(?=\\W|$)", "i");
class Hi {
  timezoneOverrides;
  constructor(e) {
    this.timezoneOverrides = e;
  }
  refine(e, t) {
    const a = e.option.timezones ?? {};
    return t.forEach((r) => {
      const i = e.text.substring(r.index + r.text.length), s = vi.exec(i);
      if (!s)
        return;
      const o = s[1].toUpperCase(), l = r.start.date() ?? r.refDate ?? /* @__PURE__ */ new Date(), c = { ...this.timezoneOverrides, ...a }, u = Rn(o, l, c);
      if (u == null)
        return;
      e.debug(() => {
        console.log(`Extracting timezone: '${o}' into: ${u} for: ${r.start}`);
      });
      const d = r.start.get("timezoneOffset");
      d !== null && u != d && (r.start.isCertain("timezoneOffset") || o != s[1]) || r.start.isOnlyDate() && o != s[1] || (r.text += s[0], r.start.isCertain("timezoneOffset") || r.start.assign("timezoneOffset", u), r.end != null && !r.end.isCertain("timezoneOffset") && r.end.assign("timezoneOffset", u));
    }), t;
  }
}
const Yi = new RegExp("^\\s*(?:\\(?(?:GMT|UTC)\\s?)?([+-])(\\d{1,2})(?::?(\\d{2}))?\\)?", "i"), Wi = 1, $i = 2, _i = 3;
class Ii {
  refine(e, t) {
    return t.forEach(function(a) {
      if (a.start.isCertain("timezoneOffset"))
        return;
      const r = e.text.substring(a.index + a.text.length), i = Yi.exec(r);
      if (!i)
        return;
      e.debug(() => {
        console.log(`Extracting timezone: '${i[0]}' into : ${a}`);
      });
      const s = parseInt(i[$i]), o = parseInt(i[_i] || "0");
      let l = s * 60 + o;
      l > 840 || (i[Wi] === "-" && (l = -l), a.end != null && a.end.assign("timezoneOffset", l), a.start.assign("timezoneOffset", l), a.text += i[0]);
    }), t;
  }
}
class Mt {
  refine(e, t) {
    if (t.length < 2)
      return t;
    const a = [];
    let r = t[0];
    for (let i = 1; i < t.length; i++) {
      const s = t[i];
      if (s.index >= r.index + r.text.length) {
        a.push(r), r = s;
        continue;
      }
      let o = null, l = null;
      s.text.length > r.text.length ? (o = s, l = r) : (o = r, l = s), e.debug(() => {
        console.log(`${this.constructor.name} remove ${l} by ${o}`);
      }), r = o;
    }
    return r != null && a.push(r), a;
  }
}
function Bi(n, e, t) {
  const a = n.getDateWithAdjustedTimezone(), r = Ui(a, e, t);
  let i = new N(n);
  return i = i.addDurationAsImplied({ day: r }), i.assign("weekday", e), i;
}
function Ui(n, e, t) {
  const a = n.getDay();
  switch (t) {
    case "this":
      return pe(n, e);
    case "last":
      return Bn(n, e);
    case "next":
      return a == A.SUNDAY ? e == A.SUNDAY ? 7 : e : a == A.SATURDAY ? e == A.SATURDAY ? 7 : e == A.SUNDAY ? 8 : 1 + e : e < a && e != A.SUNDAY ? pe(n, e) : pe(n, e) + 7;
  }
  return Li(n, e);
}
function Li(n, e) {
  const t = Bn(n, e), a = pe(n, e);
  return a < -t ? a : t;
}
function pe(n, e) {
  const t = n.getDay();
  let a = e - t;
  return a < 0 && (a += 7), a;
}
function Bn(n, e) {
  const t = n.getDay();
  let a = e - t;
  return a >= 0 && (a -= 7), a;
}
class zi {
  refine(e, t) {
    return e.option.forwardDate && t.forEach((a) => {
      let r = e.reference.getDateWithAdjustedTimezone();
      if (a.start.isOnlyTime() && e.reference.instant > a.start.date()) {
        const i = e.reference.getDateWithAdjustedTimezone(), s = new Date(i);
        s.setDate(s.getDate() + 1), he(a.start, s), e.debug(() => {
          console.log(`${this.constructor.name} adjusted ${a} time from the ref date (${i}) to the following day (${s})`);
        }), a.end && a.end.isOnlyTime() && (he(a.end, s), a.start.date() > a.end.date() && (s.setDate(s.getDate() + 1), he(a.end, s)));
      }
      if (a.start.isOnlyWeekdayComponent() && r > a.start.date()) {
        let i = pe(r, a.start.get("weekday")) || 7;
        const s = v(r, { day: i });
        if (he(a.start, s), e.debug(() => {
          console.log(`${this.constructor.name} adjusted ${a} weekday (${a.start})`);
        }), a.end && a.start.date() > a.end.date()) {
          let o = pe(r, a.start.get("weekday")) || 7;
          const l = v(r, { day: o });
          he(a.end, l), e.debug(() => {
            console.log(`${this.constructor.name} adjusted ${a} weekday (${a.end})`);
          });
        }
      }
      if (a.start.isDateWithUnknownYear() && r > a.start.date())
        for (let i = 0; i < 3 && r > a.start.date(); i++)
          a.start.imply("year", a.start.get("year") + 1), e.debug(() => {
            console.log(`${this.constructor.name} adjusted ${a} year (${a.start})`);
          }), a.end && !a.end.isCertain("year") && (a.end.imply("year", a.end.get("year") + 1), e.debug(() => {
            console.log(`${this.constructor.name} adjusted ${a} month (${a.start})`);
          }));
    }), t;
  }
}
class ji extends In {
  strictMode;
  constructor(e) {
    super(), this.strictMode = e;
  }
  isValid(e, t) {
    return t.text.replace(" ", "").match(/^\d*(\.\d*)?$/) ? (e.debug(() => {
      console.log(`Removing unlikely result '${t.text}'`);
    }), !1) : t.start.isValidDate() ? t.end && !t.end.isValidDate() ? (e.debug(() => {
      console.log(`Removing invalid result: ${t} (${t.end})`);
    }), !1) : this.strictMode ? this.isStrictModeValid(e, t) : !0 : (e.debug(() => {
      console.log(`Removing invalid result: ${t} (${t.start})`);
    }), !1);
  }
  isStrictModeValid(e, t) {
    return t.start.isOnlyWeekdayComponent() ? (e.debug(() => {
      console.log(`(Strict) Removing weekday only component: ${t} (${t.end})`);
    }), !1) : !0;
  }
}
const Gi = new RegExp("([0-9]{4})\\-([0-9]{1,2})\\-([0-9]{1,2})(?:T([0-9]{1,2}):([0-9]{1,2})(?::([0-9]{1,2})(?:\\.(\\d{1,4}))?)?(Z|([+-]\\d{2}):?(\\d{2})?)?)?(?=\\W|$)", "i"), Vi = 1, Ki = 2, qi = 3, an = 4, Qi = 5, rn = 6, sn = 7, Xi = 8, on = 9, ln = 10;
class Ji extends R {
  innerPattern() {
    return Gi;
  }
  innerExtract(e, t) {
    const a = e.createParsingComponents({
      year: parseInt(t[Vi]),
      month: parseInt(t[Ki]),
      day: parseInt(t[qi])
    });
    if (t[an] != null && (a.assign("hour", parseInt(t[an])), a.assign("minute", parseInt(t[Qi])), t[rn] != null && a.assign("second", parseInt(t[rn])), t[sn] != null && a.assign("millisecond", parseInt(t[sn])), t[Xi] != null)) {
      let r = 0;
      if (t[on]) {
        const i = parseInt(t[on]);
        let s = 0;
        t[ln] != null && (s = parseInt(t[ln])), r = i * 60, r < 0 ? r -= s : r += s;
      }
      a.assign("timezoneOffset", r);
    }
    return a.addTag("parser/ISOFormatParser");
  }
}
class Zi extends He {
  mergeResults(e, t, a) {
    const r = a.clone();
    return r.index = t.index, r.text = t.text + e + r.text, r.start.assign("weekday", t.start.get("weekday")), r.end && r.end.assign("weekday", t.start.get("weekday")), r;
  }
  shouldMergeResults(e, t, a) {
    return t.start.isOnlyWeekdayComponent() && !t.start.isCertain("hour") && a.start.isCertain("day") && !a.start.tags().has("result/relativeDate") && e.match(/^,?\s*$/) != null;
  }
}
function es(n, e = !1) {
  return n.parsers.unshift(new Ji()), n.refiners.unshift(new Zi()), n.refiners.unshift(new Ii()), n.refiners.unshift(new Mt()), n.refiners.push(new Hi()), n.refiners.push(new Mt()), n.refiners.push(new zi()), n.refiners.push(new ji(e)), n;
}
function ts(n) {
  const e = n.getDateWithAdjustedTimezone(), t = new N(n, {});
  return ce(t, e), Cn(t, e), t.assign("timezoneOffset", n.getTimezoneOffset()), t.addTag("casualReference/now"), t;
}
function ns(n) {
  const e = n.getDateWithAdjustedTimezone(), t = new N(n, {});
  return ce(t, e), At(t, e), t.delete("meridiem"), t.addTag("casualReference/today"), t;
}
function as(n) {
  return is(n).addTag("casualReference/yesterday");
}
function rs(n) {
  return Ot(n, 1).addTag("casualReference/tomorrow");
}
function is(n, e) {
  return Ot(n, -1);
}
function Ot(n, e) {
  const t = n.getDateWithAdjustedTimezone(), a = new N(n, {}), r = new Date(t.getTime());
  return r.setDate(r.getDate() + e), ce(a, r), At(a, r), a.delete("meridiem"), a;
}
function ss(n, e = 22) {
  const t = n.getDateWithAdjustedTimezone(), a = new N(n, {});
  return ce(a, t), a.imply("hour", e), a.imply("meridiem", D.PM), a.addTag("casualReference/tonight"), a;
}
function os(n, e = 20) {
  const t = new N(n, {});
  return t.imply("meridiem", D.PM), t.imply("hour", e), t.addTag("casualReference/evening"), t;
}
function ls(n) {
  const e = new N(n, {});
  return n.getDateWithAdjustedTimezone().getHours() > 2 && e.addDurationAsImplied({ day: 1 }), e.assign("hour", 0), e.imply("minute", 0), e.imply("second", 0), e.imply("millisecond", 0), e.addTag("casualReference/midnight"), e;
}
function cs(n, e = 6) {
  const t = new N(n, {});
  return t.imply("meridiem", D.AM), t.imply("hour", e), t.imply("minute", 0), t.imply("second", 0), t.imply("millisecond", 0), t.addTag("casualReference/morning"), t;
}
function us(n, e = 15) {
  const t = new N(n, {});
  return t.imply("meridiem", D.PM), t.imply("hour", e), t.imply("minute", 0), t.imply("second", 0), t.imply("millisecond", 0), t.addTag("casualReference/afternoon"), t;
}
function ds(n) {
  const e = new N(n, {});
  return e.imply("meridiem", D.AM), e.assign("hour", 12), e.imply("minute", 0), e.imply("second", 0), e.imply("millisecond", 0), e.addTag("casualReference/noon"), e;
}
const fs = /(now|today|tonight|tomorrow|overmorrow|tmr|tmrw|yesterday|last\s*night)(?=\W|$)/i;
class ms extends R {
  innerPattern(e) {
    return fs;
  }
  innerExtract(e, t) {
    let a = e.refDate;
    const r = t[0].toLowerCase();
    let i = e.createParsingComponents();
    switch (r) {
      case "now":
        i = ts(e.reference);
        break;
      case "today":
        i = ns(e.reference);
        break;
      case "yesterday":
        i = as(e.reference);
        break;
      case "tomorrow":
      case "tmr":
      case "tmrw":
        i = rs(e.reference);
        break;
      case "tonight":
        i = ss(e.reference);
        break;
      case "overmorrow":
        i = Ot(e.reference, 2);
        break;
      default:
        if (r.match(/last\s*night/)) {
          if (a.getHours() > 6) {
            const s = new Date(a.getTime());
            s.setDate(s.getDate() - 1), a = s;
          }
          ce(i, a), i.imply("hour", 0);
        }
        break;
    }
    return i.addTag("parser/ENCasualDateParser"), i;
  }
}
const hs = /(?:this)?\s{0,3}(morning|afternoon|evening|night|midnight|midday|noon)(?=\W|$)/i;
class gs extends R {
  innerPattern() {
    return hs;
  }
  innerExtract(e, t) {
    let a = null;
    switch (t[1].toLowerCase()) {
      case "afternoon":
        a = us(e.reference);
        break;
      case "evening":
      case "night":
        a = os(e.reference);
        break;
      case "midnight":
        a = ls(e.reference);
        break;
      case "morning":
        a = cs(e.reference);
        break;
      case "noon":
      case "midday":
        a = ds(e.reference);
        break;
    }
    return a && a.addTag("parser/ENCasualTimeParser"), a;
  }
}
const ys = new RegExp(`(?:(?:\\,|\\(|\\（)\\s*)?(?:on\\s*?)?(?:(this|last|past|next)\\s*)?(${G(bt)}|weekend|weekday)(?:\\s*(?:\\,|\\)|\\）))?(?:\\s*(?:of\\s*)?(this|last|past|next)\\s*week)?(?=\\W|$)`, "i"), ps = 1, Ts = 2, ws = 3;
class bs extends R {
  innerPattern() {
    return ys;
  }
  innerExtract(e, t) {
    const a = t[ps], r = t[ws];
    let i = a || r;
    i = i || "", i = i.toLowerCase();
    let s = null;
    i == "last" || i == "past" ? s = "last" : i == "next" ? s = "next" : i == "this" && (s = "this");
    const o = t[Ts].toLowerCase();
    let l;
    if (bt[o] !== void 0)
      l = bt[o];
    else if (o == "weekend")
      l = s == "last" ? A.SUNDAY : A.SATURDAY;
    else if (o == "weekday") {
      const c = e.reference.getDateWithAdjustedTimezone().getDay();
      c == A.SUNDAY || c == A.SATURDAY ? l = s == "last" ? A.FRIDAY : A.MONDAY : (l = c - 1, l = s == "last" ? l - 1 : l + 1, l = l % 5 + 1);
    } else
      return null;
    return Bi(e.reference, l, s);
  }
}
const Ds = new RegExp(`(this|last|past|next|after\\s*this)\\s*(${G(Ve)})(?=\\s*)(?=\\W|$)`, "i"), Es = 1, Ms = 2;
class Ps extends R {
  innerPattern() {
    return Ds;
  }
  innerExtract(e, t) {
    const a = t[Es].toLowerCase(), r = t[Ms].toLowerCase(), i = Ve[r];
    if (a == "next" || a.startsWith("after")) {
      const l = {};
      return l[i] = 1, N.createRelativeFromReference(e.reference, l);
    }
    if (a == "last" || a == "past") {
      const l = {};
      return l[i] = -1, N.createRelativeFromReference(e.reference, l);
    }
    const s = e.createParsingComponents();
    let o = new Date(e.reference.instant.getTime());
    return r.match(/week/i) ? (o.setDate(o.getDate() - o.getDay()), s.imply("day", o.getDate()), s.imply("month", o.getMonth() + 1), s.imply("year", o.getFullYear())) : r.match(/month/i) ? (o.setDate(1), s.imply("day", o.getDate()), s.assign("year", o.getFullYear()), s.assign("month", o.getMonth() + 1)) : r.match(/year/i) && (o.setDate(1), o.setMonth(0), s.imply("day", o.getDate()), s.imply("month", o.getMonth() + 1), s.assign("year", o.getFullYear())), s;
  }
}
const Ns = new RegExp("([^\\d]|^)([0-3]{0,1}[0-9]{1})[\\/\\.\\-]([0-3]{0,1}[0-9]{1})(?:[\\/\\.\\-]([0-9]{4}|[0-9]{2}))?(\\W|$)", "i"), As = 1, Os = 5, cn = 2, un = 3, gt = 4;
class Ss {
  groupNumberMonth;
  groupNumberDay;
  constructor(e) {
    this.groupNumberMonth = e ? un : cn, this.groupNumberDay = e ? cn : un;
  }
  pattern() {
    return Ns;
  }
  extract(e, t) {
    const a = t.index + t[As].length, r = t.index + t[0].length - t[Os].length;
    if (a > 0 && e.text.substring(0, a).match("\\d/?$") || r < e.text.length && e.text.substring(r).match("^/?\\d"))
      return;
    const i = e.text.substring(a, r);
    if (i.match(/^\d\.\d$/) || i.match(/^\d\.\d{1,2}\.\d{1,2}\s*$/) || !t[gt] && i.indexOf("/") < 0)
      return;
    const s = e.createParsingResult(a, i);
    let o = parseInt(t[this.groupNumberMonth]), l = parseInt(t[this.groupNumberDay]);
    if ((o < 1 || o > 12) && o > 12)
      if (l >= 1 && l <= 12 && o <= 31)
        [l, o] = [o, l];
      else
        return null;
    if (l < 1 || l > 31)
      return null;
    if (s.start.assign("day", l), s.start.assign("month", o), t[gt]) {
      const c = parseInt(t[gt]), u = vn(c);
      s.start.assign("year", u);
    } else {
      const c = Re(e.refDate, l, o);
      s.start.imply("year", c);
    }
    return s.addTag("parser/SlashDateFormatParser");
  }
}
const ks = new RegExp(`(this|last|past|next|after|\\+|-)\\s*(${ve})(?=\\W|$)`, "i"), xs = new RegExp(`(this|last|past|next|after|\\+|-)\\s*(${qe})(?=\\W|$)`, "i");
class Cs extends R {
  allowAbbreviations;
  constructor(e = !0) {
    super(), this.allowAbbreviations = e;
  }
  innerPattern() {
    return this.allowAbbreviations ? ks : xs;
  }
  innerExtract(e, t) {
    const a = t[1].toLowerCase();
    let r = Ee(t[2]);
    if (!r)
      return null;
    switch (a) {
      case "last":
      case "past":
      case "-":
        r = Ge(r);
        break;
    }
    return N.createRelativeFromReference(e.reference, r);
  }
}
function Rs(n) {
  return n.text.match(/^[+-]/i) != null;
}
function dn(n) {
  return n.text.match(/^-/i) != null;
}
class Fs extends He {
  shouldMergeResults(e, t, a) {
    return e.match(/^\s*$/i) ? Rs(a) || dn(a) : !1;
  }
  mergeResults(e, t, a, r) {
    let i = Ee(a.text);
    dn(a) && (i = Ge(i));
    const s = N.createRelativeFromReference(oe.fromDate(t.start.date()), i);
    return new De(t.reference, t.index, `${t.text}${e}${a.text}`, s);
  }
}
function fn(n) {
  return n.text.match(/\s+(before|from)$/i) != null;
}
function vs(n) {
  return n.text.match(/\s+(after|since)$/i) != null;
}
class Hs extends He {
  patternBetween() {
    return /^\s*$/i;
  }
  shouldMergeResults(e, t, a) {
    return !e.match(this.patternBetween()) || !fn(t) && !vs(t) ? !1 : !!a.start.get("day") && !!a.start.get("month") && !!a.start.get("year");
  }
  mergeResults(e, t, a) {
    let r = Ee(t.text);
    fn(t) && (r = Ge(r));
    const i = N.createRelativeFromReference(oe.fromDate(a.start.date()), r);
    return new De(a.reference, t.index, `${t.text}${e}${a.text}`, i);
  }
}
const Ys = new RegExp(`^\\s*(${Ke})`, "i"), Ws = 1;
class $s {
  refine(e, t) {
    return t.forEach(function(a) {
      if (!a.start.isDateWithUnknownYear())
        return;
      const r = e.text.substring(a.index + a.text.length), i = Ys.exec(r);
      if (!i || i[0].trim().length <= 3)
        return;
      e.debug(() => {
        console.log(`Extracting year: '${i[0]}' into : ${a}`);
      });
      const s = Fe(i[Ws]);
      a.end != null && a.end.assign("year", s), a.start.assign("year", s), a.text += i[0];
    }), t;
  }
}
class _s extends In {
  constructor() {
    super();
  }
  isValid(e, t) {
    const a = t.text.trim();
    return a === e.text.trim() ? !0 : a.toLowerCase() === "may" && !e.text.substring(0, t.index).trim().match(/\b(in)$/i) ? (e.debug(() => {
      console.log(`Removing unlikely result: ${t}`);
    }), !1) : a.toLowerCase().endsWith("the second") ? (e.text.substring(t.index + t.text.length).trim().length > 0 && e.debug(() => {
      console.log(`Removing unlikely result: ${t}`);
    }), !1) : !0;
  }
}
const Is = /\b(?:last\s+day|end)\s+of\s+(?:the\s+)?$/i, Bs = /^(this|last|past|next)\s*(week|month|year)$/i, Us = /^\s+(this|last|past|next)\s+year(?=\W|$)/i;
function mn(n) {
  return n === "next" ? 1 : n === "last" || n === "past" ? -1 : 0;
}
class Ls {
  refine(e, t) {
    return t.forEach((a) => {
      const r = e.text.substring(0, a.index).match(Is);
      if (!r)
        return;
      const i = a.text.match(Bs);
      if (i) {
        const s = i[1].toLowerCase();
        this.moveToEndOfRelativePeriod(e, a, s, i[2].toLowerCase());
      } else if (a.start.isCertain("month") && !a.start.isCertain("day"))
        this.moveToEndOfMonth(e, a);
      else
        return;
      a.start.imply("hour", 12), a.start.imply("minute", 0), a.start.imply("second", 0), a.start.imply("millisecond", 0), a.start.isCertain("timezoneOffset") || a.start.delete("timezoneOffset"), a.index -= r[0].length, a.text = r[0] + a.text, a.addTag("refiner/ENEndOfPeriodRefiner");
    }), t;
  }
  moveToEndOfRelativePeriod(e, t, a, r) {
    const i = mn(a), s = e.reference.getDateWithAdjustedTimezone();
    let o;
    r === "week" ? (o = new Date(s.getTime()), o.setDate(s.getDate() + (6 - s.getDay()) + i * 7)) : r === "month" ? o = new Date(s.getFullYear(), s.getMonth() + i + 1, 0) : o = new Date(s.getFullYear() + i, 11, 31), t.start.assign("day", o.getDate()), t.start.assign("month", o.getMonth() + 1), t.start.assign("year", o.getFullYear()), t.start.delete("weekday"), t.start.imply("weekday", o.getDay());
  }
  moveToEndOfMonth(e, t) {
    let a = t.start.get("year");
    const r = t.start.get("month"), i = e.text.substring(t.index + t.text.length).match(Us);
    if (i) {
      const s = i[1].toLowerCase();
      a = e.reference.getDateWithAdjustedTimezone().getFullYear() + mn(s), t.start.assign("year", a), t.text += i[0];
    }
    if (!t.start.isCertain("year")) {
      const s = new Date(a, r, 0).getDate();
      a = Re(e.reference.getDateWithAdjustedTimezone(), s, r), t.start.imply("year", a);
    }
    t.start.assign("day", new Date(a, r, 0).getDate());
  }
}
const zs = /(?:last\s+day|end)\s+of\s+(?:the\s+)?month(?=\W|$)/i;
class js extends R {
  innerPattern() {
    return zs;
  }
  innerExtract(e) {
    const t = e.reference.getDateWithAdjustedTimezone(), a = t.getFullYear(), r = t.getMonth() + 1, i = new Date(a, r, 0).getDate(), s = e.createParsingComponents();
    return s.assign("day", i), s.assign("month", r), s.assign("year", a), s.addTag("parser/ENEndOfCurrentMonthParser"), s;
  }
}
class Un {
  createCasualConfiguration(e = !1) {
    const t = this.createConfiguration(!1, e);
    return t.parsers.push(new ms()), t.parsers.push(new gs()), t.parsers.push(new js()), t.parsers.push(new ii()), t.parsers.push(new Ps()), t.parsers.push(new Cs()), t.refiners.unshift(new Ls()), t.refiners.push(new _s()), t;
  }
  createConfiguration(e = !0, t = !1) {
    const a = es({
      parsers: [
        new Ss(t),
        new qr(e),
        new Jr(),
        new ti(t),
        new bs(),
        new wi(),
        new Mi(e),
        new Ai(e),
        new xi(e),
        new gi()
      ],
      refiners: [new nn()]
    }, e);
    return a.parsers.unshift(new ui(e)), a.refiners.unshift(new Hs()), a.refiners.unshift(new Fs()), a.refiners.unshift(new Mt()), a.refiners.push(new nn()), a.refiners.push(new $s()), a.refiners.push(new Ri()), a;
  }
}
class we {
  parsers;
  refiners;
  defaultConfig = new Un();
  constructor(e) {
    e = e || this.defaultConfig.createCasualConfiguration(), this.parsers = [...e.parsers], this.refiners = [...e.refiners];
  }
  clone() {
    return new we({
      parsers: [...this.parsers],
      refiners: [...this.refiners]
    });
  }
  parseDate(e, t, a) {
    const r = this.parse(e, t, a);
    return r.length > 0 ? r[0].start.date() : null;
  }
  parse(e, t, a) {
    const r = new Gs(e, t, a);
    let i = [];
    return this.parsers.forEach((s) => {
      const o = we.executeParser(r, s);
      i = i.concat(o);
    }), i.sort((s, o) => s.index - o.index), this.refiners.forEach(function(s) {
      i = s.refine(r, i);
    }), i;
  }
  static executeParser(e, t) {
    const a = [], r = t.pattern(e), i = e.text;
    let s = e.text, o = r.exec(s);
    for (; o; ) {
      const l = o.index + i.length - s.length;
      o.index = l;
      const c = t.extract(e, o);
      if (!c) {
        s = i.substring(o.index + 1), o = r.exec(s);
        continue;
      }
      let u = null;
      c instanceof De ? u = c : c instanceof N ? (u = e.createParsingResult(o.index, o[0]), u.start = c) : u = e.createParsingResult(o.index, o[0], c);
      const d = u.index, b = u.text;
      e.debug(() => console.log(`${t.constructor.name} extracted (at index=${d}) '${b}'`)), a.push(u), s = i.substring(d + b.length), o = r.exec(s);
    }
    return a;
  }
}
class Gs {
  text;
  option;
  reference;
  refDate;
  constructor(e, t, a) {
    this.text = e, this.option = a ?? {}, this.reference = oe.fromInput(t, this.option.timezones), this.refDate = this.reference.instant;
  }
  createParsingComponents(e) {
    return e instanceof N ? e : new N(this.reference, e);
  }
  createParsingResult(e, t, a, r) {
    const i = typeof t == "string" ? t : this.text.substring(e, t), s = a ? this.createParsingComponents(a) : null, o = r ? this.createParsingComponents(r) : null;
    return new De(this.reference, e, i, s, o);
  }
  debug(e) {
    this.option.debug && (this.option.debug instanceof Function ? this.option.debug(e) : this.option.debug.debug(e));
  }
}
const St = new Un(), Vs = new we(St.createCasualConfiguration(!1));
new we(St.createConfiguration(!0, !1));
new we(St.createCasualConfiguration(!0));
const Ks = Vs;
function qs(n, e, t) {
  return Ks.parse(n, e, t);
}
const Qs = /^(?:next|within)\s+(\d+)\s+(day|days|week|weeks|month|months)$/i, Xs = /^(\d+)\s+(day|days|week|weeks|month|months)\s+from\s+now$/i, Js = /^(?:last|past)\s+(\d+)\s+(day|days|week|weeks|month|months)$/i, Zs = /^(this|last|next)\s+(week|month)$/i, eo = /^(end|beginning)\s+of\s+(this|next)\s+month$/i, to = /^(?:the\s+)?(\d+)(?:st|nd|rd|th)?\s+of\s+(this|next)\s+month$/i, no = /^(first|second|third|fourth|last)\s+(sunday|monday|tuesday|wednesday|thursday|friday|saturday)\s+of\s+(\w+)$/i, ao = /^upcoming\s+(sunday|monday|tuesday|wednesday|thursday|friday|saturday)$/i, ro = /^day\s+(after\s+tomorrow|before\s+yesterday)$/i, io = /^(?:the\s+)?(sunday|monday|tuesday|wednesday|thursday|friday|saturday)\s+after\s+next$/i, so = /^(a|\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s+(day|days|week|weeks|month|months)\s+from\s+(.+)$/i, oo = /^(christmas|halloween|valentine|new\s+year|independence\s+day|veterans\s+day|st\.?\s+patrick|cinco\s+de\s+mayo|labour\s+day|songkran|chakri\s+memorial\s+day|coronation\s+day|queen\s+suthida's\s+birthday|king's\s+birthday|the\s+queen\s+mother's\s+birthday|king\s+bhumibol\s+adulyadej\s+memorial\s+day|king\s+chulalongkorn\s+day|king\s+bhumibol\s+adulyadej's\s+birthday|constitution\s+day)\s+(\d{4})$/i, Ln = {
  christmas: [12, 25],
  "christmas day": [12, 25],
  "new year": [1, 1],
  "new years": [1, 1],
  "new year's": [1, 1],
  "new year's day": [1, 1],
  "new year's eve": [12, 31],
  "new years eve": [12, 31],
  halloween: [10, 31],
  "halloween day": [10, 31],
  valentine: [2, 14],
  "valentine's day": [2, 14],
  "valentines day": [2, 14],
  "independence day": [7, 4],
  "july 4th": [7, 4],
  "july fourth": [7, 4],
  "st. patrick's day": [3, 17],
  "st patricks day": [3, 17],
  "cinco de mayo": [5, 5],
  "veterans day": [11, 11],
  // Thai fixed holidays (from th-holidays.json source)
  "chakri memorial day": [4, 6],
  "songkran festival": [4, 13],
  "coronation day": [5, 4],
  "queen suthida's birthday": [6, 3],
  "king's birthday": [7, 28],
  "the queen mother's birthday": [8, 12],
  "king bhumibol adulyadej memorial day": [10, 13],
  "king chulalongkorn day": [10, 23],
  "king bhumibol adulyadej's birthday": [12, 5],
  "constitution day": [12, 10],
  // Custom holidays (from custom-holidays.json)
  "labour day": [5, 1]
}, yt = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6
}, lo = {
  first: 1,
  second: 2,
  third: 3,
  fourth: 4
}, co = {
  a: 1,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10
};
function uo(n, e, t) {
  const a = new Date(t.getFullYear(), t.getMonth(), t.getDate()), r = new Date(t.getFullYear(), n - 1, e);
  return r >= a ? r : new Date(t.getFullYear() + 1, n - 1, e);
}
function pt(n, e) {
  const t = n.toLowerCase().trim().replace(/^next\s+/, ""), a = Ln[t];
  return a ? uo(a[0], a[1], e) : null;
}
function Tt(n, e, t) {
  const a = t.toLowerCase();
  return a.startsWith("day") ? le(n, e) : a.startsWith("week") ? ge(n, e) : a.startsWith("month") ? J(n, e) : n;
}
function fo(n, e, t) {
  const a = t.toLowerCase();
  return a.startsWith("day") ? xe(n, e) : a.startsWith("week") ? Nt(n, e) : a.startsWith("month") ? je(n, e) : n;
}
function mo(n, e, t = !1) {
  const a = wt(n);
  let r = e - a;
  return (r < 0 || !t && r === 0) && (r += 7), le(n, r);
}
function hn(n, e, t, a) {
  if (a > 0) {
    const r = new Date(n, e, 1), i = wt(r);
    let s = t - i;
    s < 0 && (s += 7);
    const o = new Date(n, e, 1 + s + (a - 1) * 7);
    return o.getMonth() !== e ? null : o;
  } else {
    const r = new Date(n, e + 1, 0);
    let s = wt(r) - t;
    return s < 0 && (s += 7), new Date(n, e, r.getDate() - s);
  }
}
function ho(n) {
  const t = [
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december"
  ].indexOf(n.toLowerCase());
  return t === -1 ? null : t;
}
function zn(n, e = /* @__PURE__ */ new Date()) {
  const t = n.trim();
  if (!t) return null;
  const a = t.toLowerCase(), r = t.match(Qs);
  if (r) {
    const f = parseInt(r[1], 10);
    return { range: [e, Tt(e, f, r[2])], text: n };
  }
  const i = t.match(Xs);
  if (i) {
    const f = parseInt(i[1], 10);
    return { single: Tt(e, f, i[2]), text: n };
  }
  const s = t.match(Js);
  if (s) {
    const f = parseInt(s[1], 10);
    return { range: [fo(e, f, s[2]), e], text: n };
  }
  const o = t.match(Zs);
  if (o) {
    const f = o[1].toLowerCase(), g = o[2].toLowerCase(), M = { weekStartsOn: 1 };
    if (g === "week") {
      const C = f === "last" ? Nt(e, 1) : f === "next" ? ge(e, 1) : e;
      return { range: [te(C, M), Pt(C, M)], text: n };
    }
    if (g === "month") {
      const C = f === "last" ? je(e, 1) : f === "next" ? J(e, 1) : e;
      return { range: [ke(C), Se(C)], text: n };
    }
  }
  const l = a.match(eo);
  if (l) {
    const g = l[2] === "next" ? J(e, 1) : e;
    return { single: l[1] === "end" ? Se(g) : ke(g), text: n };
  }
  const c = a.match(oo);
  if (c) {
    const f = c[1], g = parseInt(c[2], 10), M = Ln[f];
    if (M)
      return { single: new Date(g, M[0] - 1, M[1]), text: n };
  }
  const u = a.match(to);
  if (u) {
    const f = parseInt(u[1], 10), g = u[2] === "next" ? J(e, 1) : e;
    return { single: new Date(g.getFullYear(), g.getMonth(), f), text: n };
  }
  const d = a.match(no);
  if (d) {
    const f = d[1], g = yt[d[2]], M = ho(d[3]);
    if (M !== null && g !== void 0) {
      const C = f === "last" ? -1 : lo[f] ?? 1, j = e.getFullYear();
      let I = hn(j, M, g, C);
      if ((!I || I < e) && (I = hn(j + 1, M, g, C)), I) return { single: I, text: n };
    }
  }
  const b = a.match(ao);
  if (b) {
    const f = yt[b[1]];
    return { single: mo(e, f, !1), text: n };
  }
  const p = a.match(ro);
  if (p) {
    const f = p[1].startsWith("after") ? 2 : -2;
    return { single: le(e, f), text: n };
  }
  const y = a.match(io);
  if (y) {
    const f = yt[y[1]], g = ge(e, 1), M = mr(g, f, { weekStartsOn: 1 });
    return { single: ge(M, 1), text: n };
  }
  const O = a.match(so);
  if (O) {
    const f = O[1], g = co[f] ?? parseInt(f, 10), M = O[2], C = O[3], j = zn(C, e), I = j?.single ?? j?.range?.[0];
    if (I) return { single: Tt(I, g, M), text: n };
  }
  const _ = qs(t, e);
  if (_.length > 0) {
    const f = _.find((g) => g.end != null);
    if (f) return { range: [f.start.date(), f.end.date()], text: n };
    if (_.length >= 2) {
      const g = _[0].start.date(), M = _[1].start.date();
      return { range: [g < M ? g : M, g < M ? M : g], text: n };
    }
    return { single: _[0].start.date(), text: n };
  }
  const z = t.match(/^(.+?)\s+to\s+(.+)$/i);
  if (z) {
    const f = pt(z[1], e), g = pt(z[2], f ?? e);
    if (f && g) return { range: [f, g], text: n };
  }
  const Q = pt(t, e);
  return Q ? { single: Q, text: n } : null;
}
function go() {
  const [n, e] = $(null), [t, a] = $(""), r = S((i) => {
    a(i), e(zn(i));
  }, []);
  return { inputValue: t, preview: n, handleChange: r, setInputValue: a, setPreview: e };
}
function k(n) {
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}
function yo({
  selectionMode: n,
  locale: e,
  onCommit: t
}) {
  const { inputValue: a, preview: r, handleChange: i, setInputValue: s, setPreview: o } = go(), l = () => {
    if (!r) return;
    const u = {
      single: r.single ? k(r.single) : void 0,
      range: r.range ? [k(r.range[0]), k(r.range[1])] : void 0
    };
    t(u), s(""), o(null);
  }, c = (() => {
    if (!r) return null;
    if (r.range) {
      const u = (d) => d.toLocaleDateString(e === "th" ? "th-TH" : "en-US", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
      return `${u(r.range[0])} – ${u(r.range[1])}`;
    }
    return r.single ? r.single.toLocaleDateString(e === "th" ? "th-TH" : "en-US", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }) : null;
  })();
  return /* @__PURE__ */ H("div", { className: "dp-nl-input", children: [
    /* @__PURE__ */ T(
      "input",
      {
        className: "dp-nl-field",
        type: "text",
        value: a,
        onChange: (u) => i(u.target.value),
        onKeyDown: (u) => {
          u.key === "Enter" && l();
        },
        onBlur: l,
        placeholder: n === "range" ? "e.g. Jan 1 - Jan 15 2024" : "e.g. next Friday",
        "aria-label": "Natural language date input (English only)"
      }
    ),
    c && /* @__PURE__ */ T("div", { className: "dp-nl-preview", "aria-live": "polite", children: c })
  ] });
}
function po({ isOpen: n, placed: e, position: t, popoverRef: a, children: r }) {
  return n ? ra(
    /* @__PURE__ */ T(
      "div",
      {
        ref: a,
        className: "dp-popover",
        style: {
          position: "absolute",
          top: t.top,
          left: t.left,
          zIndex: 9999,
          visibility: e ? "visible" : "hidden"
        },
        role: "dialog",
        "aria-modal": "true",
        children: r
      }
    ),
    document.body
  ) : null;
}
function To({ value: n, onChange: e }) {
  const [t, a] = $(null), [r, i] = $(null), s = S(
    (c) => {
      if (r === null)
        i(c), e(null);
      else {
        const u = Oe(c, r) ? c : r, d = Oe(c, r) ? r : c;
        e([u, d]), i(null), a(null);
      }
    },
    [r, e]
  ), o = S(
    (c) => {
      r !== null && a(c);
    },
    [r]
  ), l = (() => {
    if (r) {
      if (t) {
        const c = Oe(t, r) ? t : r, u = Oe(t, r) ? r : t;
        return [c, u];
      }
      return [r, r];
    }
    return n;
  })();
  return {
    pendingStart: r,
    hoverDate: t,
    previewRange: l,
    handleDayClick: s,
    handleDayHover: o
  };
}
const gn = 8, yn = 4;
function wo(n) {
  const { triggerRect: e, popoverRect: t, viewportWidth: a, viewportHeight: r, scrollX: i, scrollY: s } = n, o = r - e.bottom, l = e.top, c = o >= t.height || o >= l ? "bottom" : "top";
  let u = e.left + i;
  return u + t.width > a && (u = a - t.width - gn), u = Math.max(gn, u), { top: c === "bottom" ? e.bottom + s + yn : e.top + s - t.height - yn, left: u, placement: c };
}
function bo(n, e) {
  if (!n) return !1;
  if (n.contains(e)) return !0;
  if (!(e instanceof Element)) return !1;
  const t = e.closest("label");
  return t ? n.id && t.htmlFor === n.id ? !0 : t.contains(n) : !1;
}
function Do() {
  const [n, e] = $(!1), [t, a] = $({
    top: 0,
    left: 0,
    placement: "bottom"
  }), [r, i] = $(!1), s = vt(null), o = vt(null), l = S(() => e(!0), []), c = S(() => e(!1), []), u = S(() => e((b) => !b), []), d = S(() => !s.current || !o.current ? !1 : (a(
    wo({
      triggerRect: s.current.getBoundingClientRect(),
      popoverRect: o.current.getBoundingClientRect(),
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      scrollX: window.scrollX,
      scrollY: window.scrollY
    })
  ), !0), []);
  return aa(() => {
    if (!n) {
      i(!1);
      return;
    }
    d() && i(!0);
  }, [n, d]), bn(() => {
    if (!n) return;
    const b = (y) => {
      const O = y.target;
      o.current && !o.current.contains(O) && !bo(s.current, O) && c();
    }, p = (y) => {
      y.key === "Escape" && c();
    };
    return document.addEventListener("mousedown", b), document.addEventListener("keydown", p), window.addEventListener("resize", d), window.addEventListener("scroll", d, !0), () => {
      document.removeEventListener("mousedown", b), document.removeEventListener("keydown", p), window.removeEventListener("resize", d), window.removeEventListener("scroll", d, !0);
    };
  }, [n, c, d]), { isOpen: n, open: l, close: c, toggle: u, position: t, placed: r, triggerRef: s, popoverRef: o };
}
function Eo(n) {
  const e = {};
  return n.fontFamily && (e["--dp-font-family"] = n.fontFamily), n.fontSize && (e["--dp-font-size"] = n.fontSize), n.primaryColor && (e["--dp-primary"] = n.primaryColor), n.primaryTextColor && (e["--dp-primary-text"] = n.primaryTextColor), n.rangeColor && (e["--dp-range"] = n.rangeColor), n.weekendHeaderTextColor && (e["--dp-weekend-header-text"] = n.weekendHeaderTextColor), n.weekendTextColor && (e["--dp-weekend-text"] = n.weekendTextColor), n.textColor && (e["--dp-text"] = n.textColor), n.mutedTextColor && (e["--dp-muted"] = n.mutedTextColor), n.backgroundColor && (e["--dp-bg"] = n.backgroundColor), n.surfaceColor && (e["--dp-surface"] = n.surfaceColor), n.borderColor && (e["--dp-border"] = n.borderColor), n.borderRadius && (e["--dp-radius"] = n.borderRadius), n.daySize != null && (e["--dp-day-size"] = `${n.daySize}px`), n.shadow && (e["--dp-shadow"] = n.shadow), e;
}
const Mo = {
  fontFamily: "system-ui, -apple-system, sans-serif",
  fontSize: "14px",
  primaryColor: "#2563EB",
  primaryTextColor: "#FFFFFF",
  rangeColor: "#DBEAFE",
  weekendHeaderTextColor: "#FCA5A5",
  weekendTextColor: "#DC2626",
  textColor: "#111827",
  mutedTextColor: "#9CA3AF",
  backgroundColor: "#FFFFFF",
  surfaceColor: "#F3F4F6",
  borderColor: "#E5E7EB",
  borderRadius: "12px",
  daySize: 36,
  shadow: "0 4px 16px rgba(0,0,0,0.10)"
};
function pn(n) {
  const e = k(n);
  return new Date(e.getFullYear(), e.getMonth(), 1);
}
function Tn(n, e, t) {
  const a = k(n).getTime();
  return !(e && a < k(e).getTime() || t && a > k(t).getTime());
}
function wn(n, e, t, a) {
  const r = Mr(e, t, a), i = n instanceof Date ? n : Array.isArray(n) ? n[0] : null;
  if (!i || !Tn(i, t, a)) return r;
  const s = Te(pn(i), t, a);
  if (e === 1) return { left: s, right: s };
  const o = Array.isArray(n) ? n[1] : void 0, l = o && Tn(o, t, a) ? pn(o) : null, c = Te(
    l && !kn(s, l) ? l : new Date(s.getFullYear(), s.getMonth() + 1, 1),
    t,
    a
  );
  return { left: s, right: c };
}
function ko({
  numberOfMonths: n = 1,
  selectionMode: e = "single",
  value: t = null,
  onChange: a,
  locale: r = "en",
  theme: i,
  presets: s,
  presetDisplay: o = "chips",
  presetDropdownPlaceholder: l = "Quick select range",
  presetDropdownAriaLabel: c = "Quick select presets",
  customHolidays: u = [],
  holidayTypes: d = ["public"],
  showNaturalLanguageInput: b = !1,
  showPresets: p = !1,
  showHolidays: y = !0,
  showWeekNumbers: O = !1,
  minDate: _,
  maxDate: z,
  from: Q,
  until: f,
  disabledDates: g,
  weekStartsOn: M = 0,
  highlightWeekends: C = !0,
  showTodayButton: j = !1,
  todayButtonLabel: I = "Today",
  mode: V = "inline",
  triggerFormat: Qe,
  triggerPlaceholder: Ye = "Select date",
  triggerAriaLabel: Xe,
  trigger: We,
  className: Je
}) {
  const { minDate: Y, maxDate: W } = Ar({
    minDate: _,
    maxDate: z,
    from: Q,
    until: f
  }), Ze = Dn(() => Eo({ ...Mo, ...i }), [i]), w = Do(), B = wn(t, n, Y, W), [ne, ue] = $(B.left), [et, $e] = $(B.right), Me = `${Y?.getTime() ?? ""}|${W?.getTime() ?? ""}|${n}`, [tt, nt] = $(Me);
  if (tt !== Me) {
    nt(Me);
    const m = wn(t, n, Y, W);
    ue(m.left), $e(m.right);
  }
  const [at, rt] = $(""), it = e === "single" && t instanceof Date ? t : null, st = e === "range" && Array.isArray(t) ? t : null, { pendingStart: kt, previewRange: jn, handleDayClick: xt, handleDayHover: Gn } = To({
    value: st,
    onChange: (m) => a?.(m)
  }), F = S(
    (m) => Ce(m, Y, W, g),
    [Y, W, g]
  ), ae = S(
    (m) => {
      ue(Te(m, Y, W));
    },
    [Y, W]
  ), re = S(
    (m) => {
      $e(Te(m, Y, W));
    },
    [Y, W]
  ), X = S(
    (m, h) => {
      const de = k(m);
      if (ae(de), n === 2) {
        const lt = k(h ?? m), ta = kn(de, lt) ? new Date(de.getFullYear(), de.getMonth() + 1, 1) : new Date(lt.getFullYear(), lt.getMonth(), 1);
        re(ta);
      }
    },
    [n, ae, re]
  ), Vn = S(
    (m) => {
      const h = k(m);
      F(h) || (a?.(h), ae(h), n === 2 && re(new Date(h.getFullYear(), h.getMonth() + 1, 1)), V === "popover" && w.close());
    },
    [n, a, V, w, F, ae, re]
  ), Kn = S(() => {
    const m = k(/* @__PURE__ */ new Date());
    F(m) || (e === "range" ? (a?.([m, m]), X(m, m)) : (a?.(m), ae(m), n === 2 && re(new Date(m.getFullYear(), m.getMonth() + 1, 1))), V === "popover" && w.close());
  }, [e, a, X, n, V, w, F, ae, re]), qn = S(
    (m) => {
      const h = k(m);
      if (F(h)) return;
      const de = kt !== null;
      xt(h), V === "popover" && de && w.close();
    },
    [kt, xt, V, w, F]
  ), Qn = S(
    (m) => {
      const h = [k(m[0]), k(m[1])];
      F(h[0]) || F(h[1]) || (a?.(h), X(h[0], h[1]));
    },
    [a, X, F]
  ), Xn = S(
    (m) => {
      if (e === "single" && m.single) {
        const h = k(m.single);
        if (F(h)) return;
        a?.(h), X(h, new Date(h.getFullYear(), h.getMonth() + 1, 1));
      } else if (e === "range" && m.range) {
        const h = [k(m.range[0]), k(m.range[1])];
        if (F(h[0]) || F(h[1])) return;
        a?.(h), X(h[0], h[1]);
      } else if (e === "range" && m.single) {
        const h = k(m.single);
        if (F(h)) return;
        a?.([h, h]), X(h, h);
      } else if (m.single) {
        const h = k(m.single);
        if (F(h)) return;
        a?.(h), X(h, new Date(h.getFullYear(), h.getMonth() + 1, 1));
      }
    },
    [e, a, X, F]
  ), Jn = e === "range" ? qn : Vn, Zn = Ce(k(/* @__PURE__ */ new Date()), Y, W, g), ea = "dd MMM yyyy", ot = (() => {
    const m = Qe ?? ea;
    return Array.isArray(t) && t[0] && t[1] ? `${ut(t[0], m)} - ${ut(t[1], m)}` : t instanceof Date ? ut(t, m) : "";
  })(), Ct = {
    selectionMode: e,
    selectedDate: it,
    rangeValue: st,
    previewRange: jn,
    onDayClick: Jn,
    onDayHover: e === "range" ? Gn : () => {
    },
    onAnnounce: rt,
    config: {
      locale: r,
      weekStartsOn: M,
      highlightWeekends: C,
      showWeekNumbers: O,
      showHolidays: y,
      holidayTypes: d,
      customHolidays: u,
      minDate: Y,
      maxDate: W,
      disabledDates: g
    }
  }, Rt = /* @__PURE__ */ H(
    "div",
    {
      className: ["dp-calendar-panel", Je].filter(Boolean).join(" "),
      "data-datepicker-root": !0,
      style: Ze,
      children: [
        b && /* @__PURE__ */ T(
          yo,
          {
            selectionMode: e,
            locale: r,
            onCommit: Xn
          }
        ),
        p && e === "range" && /* @__PURE__ */ T(
          _r,
          {
            presets: s,
            value: st,
            minDate: Y,
            maxDate: W,
            disabledDates: g,
            onSelect: Qn,
            display: o,
            dropdownPlaceholder: l,
            dropdownAriaLabel: c
          }
        ),
        /* @__PURE__ */ H("div", { className: `dp-months dp-months--${n}`, children: [
          /* @__PURE__ */ T(
            jt,
            {
              ...Ct,
              month: ne,
              onMonthChange: ae
            }
          ),
          n === 2 && /* @__PURE__ */ T(
            jt,
            {
              ...Ct,
              month: et,
              onMonthChange: re
            }
          )
        ] }),
        j && /* @__PURE__ */ T("div", { className: "dp-footer-actions", children: /* @__PURE__ */ T(
          "button",
          {
            type: "button",
            className: "dp-footer-btn",
            onClick: Kn,
            disabled: Zn,
            children: I
          }
        ) }),
        /* @__PURE__ */ T(
          "div",
          {
            role: "status",
            "aria-live": "polite",
            "aria-atomic": "true",
            className: "dp-sr-only",
            children: at
          }
        )
      ]
    }
  ), Ft = S((m) => {
    w.triggerRef.current = m;
  }, [w.triggerRef]);
  if (V === "popover") {
    const m = {
      ref: Ft,
      onClick: w.toggle,
      label: ot,
      placeholder: Ye,
      isOpen: w.isOpen
    };
    return /* @__PURE__ */ H(na, { children: [
      We ? We(m) : /* @__PURE__ */ T(
        "button",
        {
          ref: Ft,
          className: ["dp-trigger", ot ? "" : "dp-trigger--empty"].filter(Boolean).join(" "),
          type: "button",
          onClick: w.toggle,
          "aria-label": Xe,
          "aria-haspopup": "dialog",
          "aria-expanded": w.isOpen,
          children: ot || Ye
        }
      ),
      /* @__PURE__ */ T(
        po,
        {
          isOpen: w.isOpen,
          placed: w.placed,
          position: w.position,
          popoverRef: w.popoverRef,
          children: Rt
        }
      )
    ] });
  }
  return Rt;
}
function Po(n, e = "en", t = ["public"]) {
  return (xn()[String(n)] ?? []).filter((i) => t.includes(i.type)).map((i) => ({
    date: i.date,
    name: e === "th" ? i.nameTH : i.name,
    nameTH: i.nameTH,
    type: i.type
  }));
}
function xo(n, e = "en", t = ["public"]) {
  const a = /* @__PURE__ */ new Map();
  for (const r of Po(n, e, t)) {
    const i = a.get(r.date) ?? [];
    i.push(r), a.set(r.date, i);
  }
  return a;
}
const Co = {
  fontFamily: "system-ui, -apple-system, sans-serif",
  fontSize: "14px",
  primaryColor: "#3B82F6",
  primaryTextColor: "#FFFFFF",
  rangeColor: "#1E3A5F",
  weekendHeaderTextColor: "#FCA5A5",
  weekendTextColor: "#F87171",
  textColor: "#F9FAFB",
  mutedTextColor: "#6B7280",
  backgroundColor: "#1F2937",
  surfaceColor: "#374151",
  borderColor: "#374151",
  borderRadius: "12px",
  daySize: 36,
  shadow: "0 4px 16px rgba(0,0,0,0.40)"
};
export {
  ko as DatePicker,
  $r as builtInPresets,
  Co as darkTheme,
  xo as getHolidayMapForYear,
  Po as getHolidaysForYear,
  Mo as lightTheme
};
