/*!
 * Typopo v3.1.0 (https://typopo.org)
 * Copyright 2015–2026 Braňo Šandala (https://brano.me)
 * Licensed under MIT (https://github.com/surfinzap/typopo/blob/main/LICENSE.txt)
 */
var e = {
	singleQuoteAdepts: "‚|'|‘|’|ʼ|‛|´|`|′|‹|›",
	apostrophe: "’",
	modifierLetterApostrophe: "ʼ",
	singlePrime: "′",
	backtick: "`",
	doubleQuoteAdepts: "„|“|”|\"|«|»|″|,{2,}|‚{2,}|[‘’ʼ'‹›′´`]{2,}",
	doublePrime: "″",
	space: " ",
	nbsp: "\xA0",
	hairSpace: " ",
	narrowNbsp: " ",
	spaces: " \xA0  ",
	terminalPunctuation: "\\.!?",
	sentencePausePunctuation: ",:;",
	sentencePunctuation: ",:;\\.!?",
	openingBrackets: "\\(\\[\\{",
	closingBrackets: "\\)\\]\\}",
	ellipsis: "…",
	hyphen: "-",
	enDash: "–",
	emDash: "—",
	slash: "/",
	degree: "°",
	multiplicationSign: "×",
	ampersand: "&",
	sectionSign: "§",
	paragraphSign: "¶",
	copyright: "©",
	soundRecordingCopyright: "℗",
	registeredTrademark: "®",
	serviceMark: "℠",
	trademark: "™",
	plus: "+",
	minus: "−",
	plusMinus: "±",
	percent: "%",
	permille: "‰",
	permyriad: "‱",
	numberSign: "#",
	numeroSign: "№",
	romanNumerals: "IVXLCDM",
	urlPattern: "((?:(http|https|Http|Https|rtsp|Rtsp):\\/\\/(?:(?:[a-zA-Z0-9\\$\\-\\_\\.\\+\\!\\*\\'\\(\\)\\,\\;\\?\\&\\=]|(?:\\%[a-fA-F0-9]{2})){1,64}(?:\\:(?:[a-zA-Z0-9\\$\\-\\_\\.\\+\\!\\*\\'\\(\\)\\,\\;\\?\\&\\=]|(?:\\%[a-fA-F0-9]{2})){1,25})?\\@)?)?((?:(?:[a-zA-Z0-9][a-zA-Z0-9\\-]{0,64}\\.)+(?:(?:aero|arpa|asia|agency|a[cdefgilmnoqrstuwxz])|(?:biz|b[abdefghijmnorstvwyz])|(?:cat|cloud|com|company|coop|c[acdfghiklmnoruvxyz])|(?:dev|d[ejkmoz])|(?:edu|e[cegrstu])|f[ijkmor]|(?:gov|guide|g[abdefghilmnpqrstuwy])|h[kmnrtu]|(?:info|int|i[delmnoqrst])|(?:jobs|j[emop])|k[eghimnrwyz]|l[abcikrstuvy]|(?:mil|mobi|museum|m[acdghklmnopqrstuvwxyz])|(?:name|net|n[acefgilopruz])|(?:org|om|one)|(?:pro|p[aefghklmnrstwy])|qa|r[eouw]|(?:shop|store|s[abcdeghijklmnortuvyz])|(?:tel|travel|team|t[cdfghjklmnoprtvwz])|u[agkmsyz]|v[aceginu]|(?:work|w[fs])|(?:xyz)|y[etu]|z[amw]))|(?:(?:25[0-5]|2[0-4][0-9]|[0-1][0-9]{2}|[1-9][0-9]|[1-9])\\.(?:25[0-5]|2[0-4][0-9]|[0-1][0-9]{2}|[1-9][0-9]|[1-9]|0)\\.(?:25[0-5]|2[0-4][0-9]|[0-1][0-9]{2}|[1-9][0-9]|[1-9]|0)\\.(?:25[0-5]|2[0-4][0-9]|[0-1][0-9]{2}|[1-9][0-9]|[0-9])))(?:\\:\\d{1,5})?)(\\/(?:(?:[a-zA-Z0-9\\;\\/\\?\\:\\@\\&\\=\\#\\~\\-\\.\\+\\!\\*\\'\\(\\)\\,\\_])|(?:\\%[a-fA-F0-9]{2}))*)?(?:\\b|$)",
	emailPattern: "[a-zA-Z0-9\\+\\.\\_\\%\\-]{1,256}\\@[a-zA-Z0-9][a-zA-Z0-9\\-]{0,64}(\\.[a-zA-Z0-9][a-zA-Z0-9\\-]{0,25})+",
	filenamePattern: "\\b[a-zA-Z0-9_%\\-]+\\.(ai|asm|bat|bmp|c|cpp|cs|css|csv|dart|doc|docx|exe|gif|go|html|ics|java|jpeg|jpg|js|json|key|kt|less|lua|log|md|mp4|odp|ods|odt|pdf|php|pl|png|ppt|pptx|psd|py|r|rar|rb|rs|scala|scss|sh|svg|sql|swift|tar.gz|tar|tex|tiff|ts|txt|vbs|xml|xls|xlsx|yaml|yml|zip)\\b"
}, t = {
	cs: {
		quotes: {
			openingDoubleQuote: "„",
			closingDoubleQuote: "“",
			openingSingleQuote: "‚",
			closingSingleQuote: "‘"
		},
		directSpeechIntro: ":",
		dashWords: {
			spaceBefore: e.nbsp,
			dash: e.enDash,
			spaceAfter: e.space
		},
		spaceAfter: {
			copyright: e.space,
			soundRecordingCopyright: e.space,
			numeroSign: e.nbsp,
			sectionSign: e.nbsp,
			paragraphSign: e.nbsp,
			abbreviation: e.nbsp
		},
		spaceBefore: { percent: e.nbsp },
		numbers: {
			ordinalIndicator: "\\.",
			romanOrdinalIndicator: "\\."
		},
		ordinalDate: {
			firstSpace: e.nbsp,
			secondSpace: e.nbsp
		},
		singleWordAbbreviations: [
			"č",
			"fol",
			"např",
			"odst",
			"par",
			"r",
			"s",
			"str",
			"sv",
			"tj",
			"tzv"
		],
		multipleWordAbbreviations: [
			"hl m",
			"n l",
			"p n l",
			"př n l"
		]
	},
	"en-us": {
		quotes: {
			openingDoubleQuote: "“",
			closingDoubleQuote: "”",
			openingSingleQuote: "‘",
			closingSingleQuote: "’"
		},
		directSpeechIntro: ",",
		dashWords: {
			spaceBefore: "",
			dash: e.emDash,
			spaceAfter: ""
		},
		spaceAfter: {
			copyright: e.nbsp,
			soundRecordingCopyright: e.nbsp,
			numeroSign: e.nbsp,
			sectionSign: e.nbsp,
			paragraphSign: e.nbsp,
			abbreviation: ""
		},
		spaceBefore: { percent: "" },
		numbers: {
			ordinalIndicator: "st|nd|rd|th",
			romanOrdinalIndicator: ""
		},
		ordinalDate: {
			firstSpace: e.nbsp,
			secondSpace: e.nbsp
		},
		singleWordAbbreviations: [
			"p",
			"pp",
			"no",
			"vol"
		],
		multipleWordAbbreviations: [
			"U S",
			"e g",
			"i e",
			"a m",
			"p m"
		]
	},
	rue: {
		quotes: {
			openingDoubleQuote: "«",
			closingDoubleQuote: "»",
			openingSingleQuote: "‹",
			closingSingleQuote: "›"
		},
		directSpeechIntro: ":",
		dashWords: {
			spaceBefore: e.hairSpace,
			dash: e.emDash,
			spaceAfter: e.hairSpace
		},
		spaceAfter: {
			copyright: e.nbsp,
			soundRecordingCopyright: e.nbsp,
			numeroSign: e.nbsp,
			sectionSign: e.narrowNbsp,
			paragraphSign: e.narrowNbsp,
			abbreviation: e.nbsp
		},
		spaceBefore: { percent: e.nbsp },
		numbers: {
			ordinalIndicator: "\\.",
			romanOrdinalIndicator: "\\."
		},
		ordinalDate: {
			firstSpace: e.nbsp,
			secondSpace: e.nbsp
		},
		singleWordAbbreviations: [
			"ціт",
			"ст",
			"канц",
			"абз",
			"тзв",
			"Зб",
			"ч",
			"напр"
		],
		multipleWordAbbreviations: [
			"т зн",
			"Е Ч",
			"евід ч",
			"род ч",
			"т ч",
			"т д"
		]
	},
	sk: {
		quotes: {
			openingDoubleQuote: "„",
			closingDoubleQuote: "“",
			openingSingleQuote: "‚",
			closingSingleQuote: "‘"
		},
		directSpeechIntro: ":",
		dashWords: {
			spaceBefore: e.hairSpace,
			dash: e.emDash,
			spaceAfter: e.hairSpace
		},
		spaceAfter: {
			copyright: e.nbsp,
			soundRecordingCopyright: e.nbsp,
			numeroSign: e.nbsp,
			sectionSign: e.narrowNbsp,
			paragraphSign: e.narrowNbsp,
			abbreviation: e.nbsp
		},
		spaceBefore: { percent: e.nbsp },
		numbers: {
			ordinalIndicator: "\\.",
			romanOrdinalIndicator: "\\."
		},
		ordinalDate: {
			firstSpace: e.nbsp,
			secondSpace: e.nbsp
		},
		singleWordAbbreviations: [
			"č",
			"cit",
			"čl",
			"fol",
			"napr",
			"odst",
			"par",
			"r",
			"roč",
			"s",
			"str",
			"sv",
			"tzv",
			"vyd"
		],
		multipleWordAbbreviations: [
			"hl m",
			"n l",
			"p n l",
			"pr n l",
			"s a",
			"s l",
			"t č",
			"t j",
			"zodp red"
		]
	},
	"de-de": {
		quotes: {
			openingDoubleQuote: "„",
			closingDoubleQuote: "“",
			openingSingleQuote: "‚",
			closingSingleQuote: "‘"
		},
		directSpeechIntro: ":",
		dashWords: {
			spaceBefore: e.hairSpace,
			dash: e.enDash,
			spaceAfter: e.hairSpace
		},
		spaceAfter: {
			copyright: e.nbsp,
			soundRecordingCopyright: e.nbsp,
			numeroSign: e.nbsp,
			sectionSign: e.nbsp,
			paragraphSign: e.nbsp,
			abbreviation: e.nbsp
		},
		spaceBefore: { percent: e.narrowNbsp },
		numbers: {
			ordinalIndicator: "\\.",
			romanOrdinalIndicator: "\\."
		},
		ordinalDate: {
			firstSpace: e.nbsp,
			secondSpace: e.space
		},
		singleWordAbbreviations: [
			"Bhf",
			"ca",
			"Di",
			"Do",
			"Fr",
			"geb",
			"gest",
			"Hbf",
			"Mi",
			"Mo",
			"Nr",
			"S",
			"Sa",
			"So",
			"St",
			"Stk",
			"u",
			"usw",
			"z"
		],
		multipleWordAbbreviations: [
			"b w",
			"d h",
			"d i",
			"e V",
			"Ges m b H",
			"n Chr",
			"n u Z",
			"s a",
			"s o",
			"s u",
			"u a m",
			"u a",
			"u ä",
			"u Ä",
			"u dgl",
			"u U",
			"u z",
			"u zw",
			"v a",
			"v Chr",
			"v u Z",
			"z B",
			"z T",
			"z Zt"
		]
	},
	"de-ch": {
		quotes: {
			openingDoubleQuote: "«",
			closingDoubleQuote: "»",
			openingSingleQuote: "‹",
			closingSingleQuote: "›"
		},
		directSpeechIntro: ":",
		dashWords: {
			spaceBefore: e.nbsp,
			dash: e.enDash,
			spaceAfter: e.space
		},
		spaceAfter: {
			copyright: e.nbsp,
			soundRecordingCopyright: e.nbsp,
			numeroSign: e.nbsp,
			sectionSign: e.nbsp,
			paragraphSign: e.nbsp,
			abbreviation: e.nbsp
		},
		spaceBefore: { percent: e.narrowNbsp },
		numbers: {
			ordinalIndicator: "\\.",
			romanOrdinalIndicator: "\\."
		},
		ordinalDate: {
			firstSpace: "",
			secondSpace: ""
		},
		singleWordAbbreviations: /* @__PURE__ */ "Abk.Abs.Abt.abw.allg.Anh.Anm.Bd.Bde.Bem.bes.betr.Bsp.bzw.dgl.eidg.Einl.evtl.exkl.Ex.frz.geb.ggf.inkl.int.Jg.Jh.Kap.Kt.kt.Lit.lt.mat.Mio.Mia.Mrd.öff.ppa.Prot.Red.Reg.ref.schweiz.sog.spez.St.usw.Verf.vgl.vs.Vw.Ziff.zzt".split("."),
		multipleWordAbbreviations: [
			"a A",
			"d h",
			"i V",
			"m E",
			"m W",
			"o Ä",
			"u a",
			"u Ä",
			"u a m",
			"u U",
			"z B",
			"z Hd",
			"z H",
			"z T"
		]
	}
}, n = "en-us", r = class {
	constructor(e) {
		t[e] || (console.warn(`Locale '${e}' not found, falling back to '${n}'`), e = n), this.ID = e, this.openingSingleQuote = t[e].quotes.openingSingleQuote, this.closingSingleQuote = t[e].quotes.closingSingleQuote, this.openingDoubleQuote = t[e].quotes.openingDoubleQuote, this.closingDoubleQuote = t[e].quotes.closingDoubleQuote, this.terminalQuotes = this.closingSingleQuote + this.closingDoubleQuote, this.directSpeechIntro = t[e].directSpeechIntro, this.dashWords = t[e].dashWords, this.spaceAfter = t[e].spaceAfter, this.spaceBefore = t[e].spaceBefore, this.ordinalIndicator = t[e].numbers.ordinalIndicator, this.romanOrdinalIndicator = t[e].numbers.romanOrdinalIndicator, this.ordinalDate = t[e].ordinalDate, this.singleWordAbbreviations = [];
		for (let e in t) this.singleWordAbbreviations = this.singleWordAbbreviations.concat(t[e].singleWordAbbreviations);
		this.multipleWordAbbreviations = [];
		for (let e in t) this.multipleWordAbbreviations = this.multipleWordAbbreviations.concat(t[e].multipleWordAbbreviations);
		let r = [];
		for (let e in t) {
			let n = t[e].directSpeechIntro;
			n && !r.includes(n) && r.push(n);
		}
		this.directSpeechIntroAdepts = r.join("");
	}
};
//#endregion
//#region src/modules/whitespace/lines.js
function i(e) {
	return e.replace(/[\n\r]{2,}/gm, "\n");
}
//#endregion
//#region src/utils/regex-overlap.js
function a(e, t, n) {
	let r = 0, i = e, a = "";
	for (; i !== a && r < 50;) a = i, i = i.replace(t, n), r++;
	return i;
}
//#endregion
//#region src/modules/whitespace/nbsp.js
function o(t) {
	return a(t, RegExp(`([\\p{L}]{2,})([${e.nbsp}${e.narrowNbsp}])([\\p{L}]{2,})`, "gu"), "$1 $3");
}
function s(t, n) {
	return t = a(t, RegExp(`(^|[${e.space}]|[^\\p{L}\\d${e.apostrophe}${e.plus}${e.minus}${e.hyphen}])([\\p{Ll}])([${e.space}])`, "gu"), `$1$2${e.nbsp}`), t = t.replace(RegExp(`(^|[${e.sentencePunctuation}${e.ellipsis}${e.copyright}${e.registeredTrademark}${e.soundRecordingCopyright}])([${e.spaces}]?)([\\p{Lu}])([${e.spaces}])`, "gu"), `$1$2$3${e.nbsp}`), n.ID == "en-us" && (t = t.replace(RegExp(`(^|[${e.spaces}])(I)([${e.spaces}])`, "g"), `$1$2${e.nbsp}`)), t;
}
function c(t) {
	return t.replace(RegExp(`([${e.spaces}])(${e.ampersand})([${e.spaces}])`, "g"), ` $2${e.nbsp}`);
}
function l(t) {
	return t.replace(RegExp(`([^${e.nbsp}\\d]|^)(\\d{1,2})([${e.spaces}])([\\p{L}])`, "gu"), `\$1\$2${e.nbsp}$4`);
}
function u(t, n) {
	return t.replace(RegExp(`([^${e.nbsp}\\d_%\\-]|^)(\\d{1,2})(${n.ordinalIndicator})([${e.spaces}]?)([\\p{L}])`, "gu"), `$1$2$3${e.nbsp}$5`);
}
function d(t, n) {
	return t.replace(RegExp(`(\\d{1,2})(\\.)([${e.spaces}]?)(\\d{1,2})(\\.)([${e.spaces}]?)(\\d{4})`, "g"), `$1$2${n.ordinalDate.firstSpace}$4$5${n.ordinalDate.secondSpace}$7`);
}
function ee(t, n) {
	return n.romanOrdinalIndicator == "" ? t : t.replace(RegExp(`(\\b[\\p{Lu}][\\p{L}]?${n.romanOrdinalIndicator}[${e.spaces}]?)?(\\b)([${e.romanNumerals}]+)(${n.romanOrdinalIndicator})([${e.spaces}]?)([\\p{L}\\d])`, "gu"), function(t, n, r, i, a, o, s) {
		return n ? t : `${r}${i}${a}${e.nbsp}${s}`;
	});
}
function te(t, n) {
	let r = `(\\b[\\p{Lu}][\\p{Ll}]+?)([${e.spaces}])([${e.romanNumerals}]+\\b)(${n.romanOrdinalIndicator})([${e.nbsp}]?)`, i = new RegExp(r, "gu");
	return t.replace(i, function(t, n, r, i, a, o) {
		let s = i.startsWith("M") || i.startsWith("D") || i.startsWith("C"), c = i === "I", l = o === e.nbsp;
		return s ? n + e.space + i + a + o : c ? n + e.space + i + a + (l ? o : "") : n + e.nbsp + i + a + (l ? e.space : "");
	});
}
function ne(t, n) {
	return t.replace(RegExp(`(\\d)([${e.spaces}])([${e.percent}${e.permille}${e.permyriad}])`, "gu"), `$1${n.spaceBefore.percent}$3`);
}
function re(t, n) {
	let r = `([^${e.sentencePunctuation}${e.ellipsis}${e.closingBrackets}${n.closingDoubleQuote}${n.closingSingleQuote}${e.apostrophe}${e.multiplicationSign}${e.emDash}${e.enDash}])([${e.spaces}])([\\p{Lu}])([${e.spaces}]|\\.$|$)`, i = new RegExp(r, "gu");
	return t.replace(i, function(t, r, i, a, o) {
		return n.ID === "en-us" && a === "I" ? t : n.ID === "en-us" ? r + e.nbsp + a + o : a === "I" && o && e.spaces.includes(o) ? r + e.nbsp + a + e.space : r + e.nbsp + a + o;
	});
}
function ie(t, n, r) {
	return r = r === void 0 ? e.nbsp : r, t.replace(RegExp(`(${n})([^${e.spaces}${n}])`, "g"), `$1${r}$2`);
}
function ae(t, n, r) {
	return r = r === void 0 ? e.nbsp : r, t.replace(RegExp(`(${n})([${e.spaces}]+)`, "g"), `$1${r}`);
}
function oe(e, t) {
	return e = o(e), e = s(e, t), e = c(e), e = l(e), e = u(e, t), e = d(e, t), e = ee(e, t), e = re(e, t), e = te(e, t), e = ne(e, t), e;
}
//#endregion
//#region src/modules/whitespace/spaces.js
function se(t) {
	return t.replace(RegExp(`(\\S)([${e.spaces}]{2,})(\\S)`, "g"), "$1 $3");
}
function ce(e) {
	return e.split(/\r?\n/).map((e) => e.replace(/^\s+/, "")).join("\n");
}
function le(e) {
	return e.split(/\r?\n/).map((e) => e.replace(/\s+$/, "")).join("\n");
}
function ue(t) {
	return t.replace(RegExp(`([${e.spaces}])([${e.sentencePausePunctuation}])([^\\-\\)]|$)`, "g"), "$2$3");
}
function de(t) {
	return t.replace(RegExp(`([^${e.openingBrackets}])([${e.spaces}])([${e.terminalPunctuation}${e.closingBrackets}${e.degree}])`, "g"), "$1$3");
}
function fe(t, n) {
	return t.replace(RegExp(`(\\d)([${e.spaces}]?)(${n.ordinalIndicator})([${e.spaces}]|\\b)`, "g"), "$1$3$4");
}
function f(t) {
	return t.replace(RegExp(`([${e.openingBrackets}])([${e.spaces}])([^${e.closingBrackets}])`, "g"), "$1$3");
}
function p(t) {
	return t.replace(RegExp(`([\\p{L}])([${e.openingBrackets}])([\\p{L}${e.ellipsis}])([\\p{L}${e.ellipsis}${e.closingBrackets}])`, "gu"), function(t, n, r, i, a) {
		return i == "s" | i == "S" | i + a == "es" | i + a == "ES" ? `${n}${r}${i}${a}` : `${n}${e.space}${r}${i}${a}`;
	});
}
function m(t) {
	return t.replace(RegExp(`([\\p{L}]{2,}|[${e.ellipsis}])([${e.terminalPunctuation}])([\\p{Lu}])`, "gu"), "$1$2 $3");
}
function h(t) {
	return t.replace(RegExp(`([\\p{L}]{2,}|[${e.ellipsis}])([${e.sentencePausePunctuation}])([\\p{L}])`, "gu"), "$1$2 $3");
}
function g(t) {
	return t.replace(RegExp(`([${e.closingBrackets}])([\\p{L}])`, "gu"), "$1 $2");
}
function _(t, n) {
	return t.replace(RegExp(`([^${e.spaces}${e.openingBrackets}${n}])(${n})`, "g"), `$1${e.space}$2`);
}
function v(e, t) {
	return e = se(e), e = ce(e), e = le(e), e = ue(e), e = de(e), e = fe(e, t), e = f(e), e = p(e), e = m(e), e = g(e), e = h(e), e;
}
//#endregion
//#region src/modules/punctuation/period.js
function y(e) {
	return e.replace(RegExp("\\.{2}(?![\\\\/])", "g"), ".");
}
function b(e) {
	return y(e);
}
//#endregion
//#region src/modules/punctuation/ellipsis.js
function x(t) {
	return t.replace(RegExp(`[${e.ellipsis}\\.]{3,}`, "g"), e.ellipsis);
}
function S(t) {
	return t.replace(RegExp(`\\.${e.ellipsis}|${e.ellipsis}{2,}|${e.ellipsis}\\.`, "g"), e.ellipsis);
}
function C(t) {
	return t.replace(RegExp(`[${e.spaces}]\\.{2}[${e.spaces}]`, "g"), `${e.space}${e.ellipsis}${e.space}`);
}
function w(t) {
	return t.replace(RegExp(`(,)([${e.spaces}]?)(${e.ellipsis})([${e.spaces}]?)(,)`, "g"), `$1 ${e.ellipsis}$5`);
}
function T(t) {
	return t.replace(RegExp(`(,)([${e.spaces}]?)(${e.ellipsis})([${e.spaces}]?)(\\B|[${e.closingBrackets}])([^,]|$)`, "g"), "$1$3$5$6");
}
function E(t) {
	return t.replace(RegExp(`(^${e.ellipsis})([${e.spaces}])([\\p{L}])`, "gmu"), "$1$3");
}
function D(t, n) {
	return t.replace(RegExp(`([^${n.terminalQuotes}])([${e.sentencePunctuation}])([${e.spaces}]?)([${e.ellipsis}])([${e.spaces}]?)([\\p{Ll}])`, "gu"), "$1$2 $4$6");
}
function O(t) {
	return t.replace(RegExp(`([\\p{Ll}])([${e.spaces}])([${e.ellipsis}])([${e.spaces}]?)([\\p{Lu}])`, "gu"), "$1$3 $5");
}
function k(t) {
	return t.replace(RegExp(`([\\p{L}])([${e.ellipsis}])([\\p{L}])`, "gu"), "$1$2 $3");
}
function A(t, n) {
	return t.replace(RegExp(`([${e.sentencePunctuation}${n.terminalQuotes}])([${e.spaces}]?)(${e.ellipsis})([${e.spaces}]?)([\\p{Lu}])`, "gu"), "$1 $3 $5");
}
function j(t, n) {
	return t.replace(RegExp(`([\\p{Ll}])([${e.spaces}])+([${e.ellipsis}][${n.closingDoubleQuote}${n.closingSingleQuote}]?$)`, "gmu"), "$1$3");
}
function M(e, t) {
	return e = x(e), e = w(e), e = T(e), e = E(e), e = D(e, t), e = O(e), e = k(e), e = A(e, t), e = j(e, t), e = S(e), e = C(e), e;
}
//#endregion
//#region src/markers.js
var N = {
	apos: "",
	singlePrime: "",
	doublePrime: "",
	osq: "",
	csq: "",
	osqUnpaired: "",
	csqUnpaired: "",
	odq: "",
	cdq: "",
	odqUnpaired: "",
	cdqUnpaired: "",
	enDash: "",
	tick: "",
	mla: ""
}, P = 57856, F = 63743, I = 5888;
function L(e) {
	let t = P + e;
	if (t > F) throw Error(`Exception index ${e} exceeds PUA limit (max ${I}). Text contains too many exceptions (emails/URLs/filenames). Consider processing the text in smaller chunks.`);
	return String.fromCharCode(t);
}
//#endregion
//#region src/modules/punctuation/dash.js
function R(t, n) {
	return t.replace(RegExp(`([\\p{L}\\d])([${e.spaces}]*[${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*|[${e.spaces}]+[${e.hyphen}]{1,3}[${e.spaces}]+)([\\p{L}\\d])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$3`);
}
function z(t, n) {
	return t.replace(RegExp(`([\\p{L}])([${e.spaces}]?)([${e.hyphen}${e.enDash}${e.emDash}]{1,3})([${e.spaces}]?)([${e.sentencePunctuation}\\n\\r])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}$5`);
}
function B(t, n) {
	return t = t.replace(RegExp(`([${e.openingBrackets}])[${e.spaces}]*([${e.hyphen}${e.enDash}${e.emDash}]+)[${e.spaces}]*([${e.closingBrackets}])`, "gu"), "$1$2$3"), t = t.replace(RegExp(`([\\p{L}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([${e.openingBrackets}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([${e.closingBrackets}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([\\p{L}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([\\p{L}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([${e.closingBrackets}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([${e.openingBrackets}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([\\p{L}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([${e.closingBrackets}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]*([${e.openingBrackets}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t;
}
function V(t) {
	return t = a(t, RegExp(`(\\d)([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]?)(\\d)`, "gu"), `$1${N.enDash}$3`), t.replace(RegExp(`${N.enDash}`, "g"), e.enDash);
}
function pe(t) {
	return t.replace(RegExp(`([${e.percent}${e.permille}${e.permyriad}])([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]?)(\\d)`, "gu"), `$1${e.enDash}$3`);
}
function me(t, n) {
	return t.replace(RegExp(`(\\d)(${n.ordinalIndicator})([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]?)(\\d)(${n.ordinalIndicator})`, "giu"), `$1$2${e.enDash}$4$5`);
}
function he(e, t) {
	return e = R(e, t), e = z(e, t), e = B(e, t), e = V(e), e = pe(e), e = me(e, t), e;
}
//#endregion
//#region src/modules/punctuation/quotes/scanner.js
var ge = "double", _e = "single", ve = `(?:${e.doubleQuoteAdepts})|(?:${e.singleQuoteAdepts})`, ye = RegExp(`^(?:${e.doubleQuoteAdepts})$`, "u");
function be(e, t) {
	let n = new RegExp(t, "gu"), r = [], i = 0, a = 0;
	for (let t of e.matchAll(n)) {
		let n = t.index, o = t[0];
		for (let t = a; t < n; t++) {
			let n = e[t];
			n === "\r" ? (i++, e[t + 1] === "\n" && t++) : (n === "\n" || n === "\u2028" || n === "\u2029") && i++;
		}
		let s = n + o.length;
		r.push({
			index: n,
			raw: o,
			end: s,
			kind: ye.test(o) ? ge : _e,
			line: i,
			before: n > 0 ? e[n - 1] : "",
			after: s < e.length ? e[s] : ""
		}), a = s;
	}
	return r;
}
function xe(e, t, n) {
	let r = "", i = 0;
	return t.forEach((t, a) => {
		let o = n[a];
		o != null && (r += e.slice(i, t.index) + o, i = t.end);
	}), r + e.slice(i);
}
//#endregion
//#region src/modules/punctuation/quotes/pairing.js
var Se = "open", Ce = "close", we = "unpaired", H = /[0-9\p{L}]/u, Te = /[0-9\p{L}]/u, Ee = /\s/u;
function De(e) {
	let t = e.map(() => ({
		role: we,
		depth: null
	})), n = [];
	e.forEach((r, i) => {
		let a = -1;
		for (let t = n.length - 1; t >= 0; t--) {
			let i = e[n[t]];
			if (i.line !== r.line) break;
			if (i.kind === r.kind) {
				a = t;
				break;
			}
		}
		let o = r.kind !== "single" || !Te.test(r.before);
		if (r.kind !== "single" || !(Ee.test(r.before) && H.test(r.after)) || (a = -1), a >= 0 && a < n.length - 1 && o && H.test(r.after) && (a = -1), a >= 0) {
			t[n[a]] = {
				role: Se,
				depth: null
			}, t[i] = {
				role: Ce,
				depth: null
			}, n.length = a;
			return;
		}
		if (!o) return;
		let s = n[n.length - 1];
		s !== void 0 && e[s].line !== r.line && n.pop(), n.push(i);
	});
	let r = 0;
	return t.forEach((e) => {
		e.role === "open" && (e.depth = r++), e.role === "close" && (e.depth = --r);
	}), t;
}
//#endregion
//#region src/modules/punctuation/quotes/shared.js
function U(t, n) {
	return t.replace(RegExp(`(${n.open})((?:[^${e.spaces}${n.close}]|(?<=[\\d\\p{L}])${n.close}(?=\\p{L}))+?)([^${e.romanNumerals}${e.sentencePunctuation}])([${e.sentencePunctuation}]{1,})(${n.close})`, "gu"), (e, t, n, r, i, a) => i.length === 1 && /[.,;:]/.test(i) ? t + n + r + a + i : e);
}
function W(t, n, r) {
	let i = r !== void 0;
	return t = t.replace(RegExp(`(${n.open})(.+)([${e.spaces}])(?!${n.open})([^${e.romanNumerals}]{2,})(${n.close})([${e.sentencePunctuation}${e.ellipsis}])` + (i ? `([^${r}])` : ""), "g"), "$1$2$3$4$6$5" + (i ? "$7" : "")), t = t.replace(RegExp(`([:;])(${n.close})`, "g"), "$2$1"), i && (t = t.replace(RegExp(`([${e.terminalPunctuation}${e.ellipsis}])(${n.close})(${r})`, "g"), "$2$1$3")), t;
}
function G(e, t) {
	return e.replace(RegExp(`(${t.openUnpaired})(.*?)(${t.prime})`, "g"), `${t.open}$2${t.close}`).replace(RegExp(`(${t.prime})(.*?)(${t.closeUnpaired})`, "g"), `${t.open}$2${t.close}`);
}
function K(e, t) {
	return t.reduce((e, { pattern: t, replacement: n }) => e.replace(new RegExp(t, "gu"), n), e);
}
function q(t, n) {
	return t.replace(RegExp(`([${e.spaces}])(${n})`, "g"), "$2");
}
function Oe(t, n) {
	return t.replace(RegExp(`(${n})([${e.spaces}])`, "g"), "$1");
}
//#endregion
//#region src/modules/punctuation/single-quotes.js
function ke(t) {
	return [
		["dead", "buried"],
		["drill", "bass"],
		["drum", "bass"],
		["rock", "roll"],
		["pick", "mix"],
		["fish", "chips"],
		["salt", "shake"],
		["mac", "cheese"],
		["pork", "beans"],
		["drag", "drop"],
		["rake", "scrape"],
		["hook", "kill"]
	].forEach((n) => {
		t = t.replace(RegExp(`(${n[0]})([${e.spaces}]?)(${e.singleQuoteAdepts})(n)(${e.singleQuoteAdepts})([${e.spaces}]?)(${n[1]})`, "gi"), `$1${e.nbsp}${N.apos}$4${N.apos}${e.nbsp}$7`);
	}), t;
}
function Ae(t) {
	return t.replace(RegExp(`(${e.singleQuoteAdepts})(cause|em|mid|midst|mongst|prentice|round|sblood|ssdeath|sfoot|sheart|shun|slid|slife|slight|snails|strewth|til|tis|twas|tween|twere|twill|twixt|twould)(?!\\p{L})`, "giu"), `${N.apos}$2`);
}
function je(e) {
	return e.split("\n").map(Fe).join("\n");
}
var Me = e.singleQuoteAdepts.split("|"), Ne = RegExp(`[\\s${e.openingBrackets}"„“”«»‹›\\${e.hyphen}${e.enDash}${e.emDash}]`, "u");
function Pe(e, t) {
	let n = e[t - 1], r = e[t + 1], i = (n === void 0 || Ne.test(n)) && r !== void 0 && !/\s/u.test(r), a = !i && n !== void 0 && !/\s/u.test(n) && (r === void 0 || !/[\p{L}\d]/u.test(r));
	return {
		index: t,
		opening: i,
		closing: a,
		afterIn: a && /\p{L}in$/iu.test(e.slice(0, t))
	};
}
function Fe(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) Me.includes(e[n]) && t.push(Pe(e, n));
	let n = /* @__PURE__ */ new Set(), r = !1;
	return t.forEach((e, i) => {
		if (e.opening) r = !0;
		else if (e.closing && !e.afterIn) r = !1;
		else if (e.afterIn) {
			let a = t.slice(i + 1).find((e) => e.opening || e.closing);
			r && !(a != null && a.closing) ? r = !1 : n.add(e.index);
		}
	}), e.split("").map((e, t) => n.has(t) ? N.apos : e).join("");
}
function Ie(t) {
	return t.replace(RegExp(`((?!${e.modifierLetterApostrophe})[\\d\\p{L}])(${e.singleQuoteAdepts})+((?!${e.modifierLetterApostrophe})[\\p{L}])`, "gu"), `$1${N.apos}$3`);
}
function Le(t) {
	return t = t.replace(RegExp(`(?<![^\\s(])(${e.singleQuoteAdepts})(\\d0s)`, "gu"), `${N.apos}$2`), t.replace(RegExp(`([A-Z][0-9])([${e.spaces}])(${e.singleQuoteAdepts})([\\d]{2})`, "gu"), `$1$2${N.apos}$4`);
}
function Re(e) {
	return e.replace(/* @__PURE__ */ RegExp("(?<!ʼ)(?<=\\p{L})ʼ(?!ʼ)", "gu"), N.mla);
}
function ze(e) {
	return e.replace(/(\d)( ?)('|‘|’|‛|′)/g, `$1$2${N.singlePrime}`);
}
function Be(t) {
	return t.replace(RegExp(`(^|[${e.spaces}${e.emDash}${e.enDash}])(${e.singleQuoteAdepts}|,)([\\p{L}${e.ellipsis}${e.openingBrackets}\\{])`, "gu"), `$1${N.osqUnpaired}$3`);
}
function Ve(t) {
	return t.replace(RegExp(`([\\p{L}\\d${e.closingBrackets}])([${e.sentencePunctuation}${e.ellipsis}])?(${e.singleQuoteAdepts})([ ${e.sentencePunctuation}])?`, "gu"), `$1$2${N.csqUnpaired}$4`);
}
function He(t) {
	return t.replace(RegExp(`(${e.singleQuoteAdepts})`, "g"), `${N.apos}`);
}
function Ue(e) {
	return G(e, {
		openUnpaired: N.osqUnpaired,
		closeUnpaired: N.csqUnpaired,
		prime: N.singlePrime,
		open: N.osq,
		close: N.csq
	});
}
function We(t) {
	return q(t, e.singlePrime);
}
function Ge(t, n) {
	return K(t, [
		{
			pattern: N.singlePrime,
			replacement: e.singlePrime
		},
		{
			pattern: `[${N.apos}${N.osqUnpaired}${N.csqUnpaired}]`,
			replacement: e.apostrophe
		},
		{
			pattern: N.mla,
			replacement: e.modifierLetterApostrophe
		},
		{
			pattern: N.osq,
			replacement: n.openingSingleQuote
		},
		{
			pattern: N.csq,
			replacement: n.closingSingleQuote
		}
	]);
}
//#endregion
//#region src/modules/punctuation/double-quotes.js
function Ke(t) {
	return t.replace(RegExp(`([^${e.romanNumerals}])([${e.sentencePunctuation}])([${e.sentencePausePunctuation}])(${e.doubleQuoteAdepts}|${e.singleQuoteAdepts})`, "g"), "$1$2$4");
}
function qe(t) {
	let n = `${e.doubleQuoteAdepts}|${e.singleQuoteAdepts}`, r = RegExp(`^(?:${n})`);
	return t.replace(RegExp(`([^${e.romanNumerals}])([${e.sentencePunctuation}])(${n})([${e.sentencePunctuation}])`, "g"), (e, t, n, i, a, o, s) => {
		let c = r.test(s.slice(o + e.length)), l = /[!?]/.test(n) && c;
		return t + n + i + (l ? a : "");
	});
}
function Je(t) {
	return t = t.replace(RegExp(`([^0-9]|^)(${e.doubleQuoteAdepts})(.+?)(\\d+)(${e.doubleQuoteAdepts})([${e.terminalPunctuation}${e.ellipsis}])`, "g"), "$1$2$3$4$6$5"), t = t.replace(RegExp(`(\\b\\d{1,3})([${e.spaces}]?)(${e.doubleQuoteAdepts})([^\\p{L}]|\\B)`, "gu"), `\$1\$2${N.doublePrime}$4`), t;
}
function Ye(t) {
	return t.replace(RegExp(`(${e.doubleQuoteAdepts})([0-9\\p{L}])`, "gu"), `${N.odqUnpaired}$2`);
}
function Xe(t) {
	return t.replace(RegExp(`([\\p{L}${e.sentencePunctuation}${e.ellipsis}])(${e.doubleQuoteAdepts})`, "gu"), `$1${N.cdqUnpaired}`);
}
function Ze(t) {
	return t.replace(RegExp(`([${e.spaces}])(${e.doubleQuoteAdepts})([${e.spaces}])`, "gu"), "$1");
}
function Qe(e) {
	return G(e, {
		openUnpaired: N.odqUnpaired,
		closeUnpaired: N.cdqUnpaired,
		prime: N.doublePrime,
		open: N.odq,
		close: N.cdq
	});
}
function $e(t, n) {
	return K(t, [
		{
			pattern: N.doublePrime,
			replacement: e.doublePrime
		},
		{
			pattern: `[${N.odq}${N.odqUnpaired}]`,
			replacement: n.openingDoubleQuote
		},
		{
			pattern: `[${N.cdq}${N.cdqUnpaired}]`,
			replacement: n.closingDoubleQuote
		}
	]);
}
function et(t, n) {
	return t = Oe(t, n.openingDoubleQuote), t = q(t, n.closingDoubleQuote), t = q(t, e.doublePrime), t;
}
function tt(t, n) {
	return t = t.replace(RegExp(`([${e.sentencePunctuation}\\p{L}])([${n.openingDoubleQuote}])`, "gu"), "$1 $2"), t = s(t, n), t;
}
function nt(e, t) {
	return e.replace(RegExp(`([${t.closingDoubleQuote}])([\\p{L}])`, "gu"), "$1 $2");
}
function rt(t, n) {
	let r = `${e.hyphen}${e.enDash}${e.emDash}`;
	return t = t.replace(RegExp(`([\\p{L}])[${n.directSpeechIntroAdepts}]?[${e.spaces}]*[${r}][${e.spaces}]*([${n.openingDoubleQuote}].+?[${n.closingDoubleQuote}])`, "gu"), `$1${n.directSpeechIntro} $2`), t = t.replace(RegExp(`([\\p{L}])[${n.directSpeechIntroAdepts}][${e.spaces}]*([${n.openingDoubleQuote}].+?[${n.closingDoubleQuote}])`, "gu"), `$1${n.directSpeechIntro} $2`), t = t.replace(RegExp(`([${n.openingDoubleQuote}].+?[${n.closingDoubleQuote}])[${e.spaces}]*[${r}][${e.spaces}]*([\\p{L}])`, "gu"), "$1 $2"), t = t.replace(RegExp(`^[${e.spaces}]*[${r}][${e.spaces}]*([${n.openingDoubleQuote}].+?[${n.closingDoubleQuote}])`, "g"), "$1"), t = t.replace(RegExp(`([${e.terminalPunctuation}${e.ellipsis}])[${e.spaces}]+[${r}][${e.spaces}]*([${n.openingDoubleQuote}].+?[${n.closingDoubleQuote}])`, "g"), "$1 $2"), t;
}
//#endregion
//#region src/modules/punctuation/quotes.js
function it(t) {
	t = t.replace(RegExp(`(${e.doubleQuoteAdepts})(\\d+)(${N.doublePrime})`, "g"), `${N.odq}$2${N.cdq}`);
	let n = be(t, ve), r = De(n).map(({ role: e, depth: t }) => {
		let n = t % 2 == 0;
		return e === "open" ? n ? N.odq : N.osq : e === "close" ? n ? N.cdq : N.csq : null;
	});
	return xe(t, n, r);
}
function at(e, t) {
	let n = {
		open: t.openingDoubleQuote,
		close: t.closingDoubleQuote
	}, r = {
		open: t.openingSingleQuote,
		close: t.closingSingleQuote
	};
	return e = Ke(e), e = qe(e), e = ke(e), e = Re(e), e = Ae(e), e = Ie(e), e = Le(e), e = je(e), e = Je(e), e = ze(e), e = it(e), e = Ye(e), e = Xe(e), e = Ze(e), e = Be(e), e = Ve(e), e = Qe(e), e = Ue(e), e = He(e), e = $e(e, t), e = Ge(e, t), e = U(e, r), e = W(e, r, n.close), e = We(e), e = et(e, t), e = tt(e, t), e = nt(e, t), e = rt(e, t), e = U(e, n), e = W(e, n), e;
}
//#endregion
//#region src/modules/symbols/multiplication-sign.js
function ot(t) {
	return a(t, RegExp(`([\\d]+)([${e.spaces}]?[\\p{Ll}${e.singlePrime}${e.doublePrime}]*)([${e.spaces}][x][${e.spaces}])([\\d]+)([${e.spaces}]?[\\p{Ll}${e.singlePrime}${e.doublePrime}]*)`, "giu"), `$1$2${e.nbsp}${e.multiplicationSign}${e.nbsp}$4$5`);
}
function st(t) {
	return a(t, RegExp(`([\\p{L}]+)([${e.spaces}][x][${e.spaces}])([\\p{L}]+)`, "gu"), `$1${e.nbsp}${e.multiplicationSign}${e.nbsp}$3`);
}
function ct(t) {
	return t.replace(RegExp(`([\\d])([${e.spaces}]?)([x×])([${e.spaces}])([\\p{Ll}]+)`, "giu"), function(t, n, r, i, a, o) {
		return r == "" ? `${n}${r}${e.multiplicationSign}${e.nbsp}${o}` : `${n}${e.nbsp}${e.multiplicationSign}${e.nbsp}${o}`;
	});
}
function lt(t) {
	return t.replace(RegExp(`([\\d]+)([${e.singlePrime}${e.doublePrime}])?([x|×])([\\d]+)([${e.singlePrime}${e.doublePrime}])?`, "giu"), `$1$2${e.nbsp}${e.multiplicationSign}${e.nbsp}$4$5`);
}
function ut(e) {
	return e = ot(e), e = st(e), e = ct(e), e = lt(e), e;
}
//#endregion
//#region src/modules/symbols/symbol-utils.js
function J(e, t, n) {
	return e = _(e, t), e = ie(e, t, n), e = ae(e, t, n), e;
}
//#endregion
//#region src/modules/symbols/section-sign.js
function dt(t, n) {
	return t = J(t, e.sectionSign, n.spaceAfter.sectionSign), t = J(t, e.paragraphSign, n.spaceAfter.paragraphSign), t;
}
//#endregion
//#region src/modules/symbols/copyrights.js
function Y(t, n, r) {
	return t.replace(RegExp(`(\\(${n}\\))([${e.spaces}]*)(\\d)`, "gi"), `${r}$2$3`);
}
function ft(t, n) {
	return t = Y(t, "c", e.copyright), t = J(t, e.copyright, n.spaceAfter.copyright), t = Y(t, "p", e.soundRecordingCopyright), t = J(t, e.soundRecordingCopyright, n.spaceAfter.soundRecordingCopyright), t;
}
//#endregion
//#region src/modules/symbols/numero-sign.js
function pt(t, n) {
	return t = J(t, e.numeroSign, n.spaceAfter.numeroSign), t;
}
//#endregion
//#region src/modules/symbols/plus-minus.js
function mt(t) {
	return t.replace(RegExp("(\\+\\-)|(\\-\\+)", "g"), e.plusMinus);
}
//#endregion
//#region src/modules/symbols/marks.js
function X(t, n, r) {
	return t.replace(RegExp(`([^0-9]|^)([${e.spaces}]*)(\\(${n}\\)|${r})`, "gi"), `$1${r}`);
}
function ht(t) {
	return t = X(t, "r", e.registeredTrademark), t = X(t, "sm", e.serviceMark), t = X(t, "tm", e.trademark), t;
}
//#endregion
//#region src/modules/symbols/exponents.js
function Z(t, n, r) {
	return t.replace(RegExp(`([${e.spaces}${e.slash}])(m|dam|hm|km|Mm|Gm|Tm|Pm|Em|Zm|Ym|m|dm|cm|mm|µm|nm|pm|fm|am|zm|ym)(${n})`, "g"), `$1$2${r}`);
}
function gt(e) {
	return Z(e, "2", "²");
}
function _t(e) {
	return Z(e, "3", "³");
}
function vt(e) {
	return e = gt(e), e = _t(e), e;
}
//#endregion
//#region src/modules/symbols/number-sign.js
function yt(t) {
	return t.replace(RegExp(`([${e.spaces}]+)(${e.numberSign})([${e.spaces}]+)(\\d)`, "g"), "$1$2$4");
}
function bt(e) {
	return e = yt(e), e;
}
//#endregion
//#region src/modules/words/abbreviations.js
function xt(t, n) {
	let r = `([\\p{Lu}][\\p{L}]?\\.)([${e.spaces}]?)`, i = "([\\p{L}]{2,}[^\\.])", a = [
		{
			pattern: `${r}${i}`,
			replacement: `$1${e.nbsp}$3`
		},
		{
			pattern: `${r}${r}${i}`,
			replacement: `$1${n.spaceAfter.abbreviation}$3${e.space}$5`
		},
		{
			pattern: `${r}${r}${r}${i}`,
			replacement: `$1${n.spaceAfter.abbreviation}$3${n.spaceAfter.abbreviation}$5${e.space}$7`
		}
	];
	for (let { pattern: e, replacement: n } of a) t = t.replace(new RegExp(e, "gu"), n);
	return t;
}
function St(t, n) {
	let r = `([^\\p{L}${e.enDash}${e.emDash}]|^)`, i = `([^\\p{L}${n.openingDoubleQuote}${n.openingSingleQuote}${e.backtick}\\p{Emoji}]|$)`, a = [];
	for (let t = 0; t < n.multipleWordAbbreviations.length; t++) {
		let r = n.multipleWordAbbreviations[t].split(" "), i = "";
		for (let t = 0; t < r.length; t++) i += `(${r[t]})(\\.)([${e.spaces}]?)`;
		a[t] = i;
	}
	for (let e = 0; e < a.length; e++) {
		let i = `${r}${a[e]}([\\p{L}]|\\D)`, o = "$1", s = (a[e].match(/\(/g) || []).length / 3;
		for (let e = 0; e < s - 1; e++) o += `$${e * 3 + 2}.${n.spaceAfter.abbreviation}`;
		o += `$${(s - 1) * 3 + 2}. $${s * 3 + 2}`, t = t.replace(new RegExp(i, "giu"), o);
	}
	for (let e = 0; e < a.length; e++) {
		let o = `${r}${a[e]}${i}`, s = "$1", c = (a[e].match(/\(/g) || []).length / 3;
		for (let e = 0; e < c - 1; e++) s += `$${e * 3 + 2}.${n.spaceAfter.abbreviation}`;
		s += `$${(c - 1) * 3 + 2}.$${c * 3 + 2}`, t = t.replace(new RegExp(o, "giu"), s);
	}
	return t;
}
function Ct(t, n) {
	let r = [];
	for (let t = 0; t < n.singleWordAbbreviations.length; t++) r[t] = `(${n.singleWordAbbreviations[t]})(\\.)([${e.spaces}]?)`;
	let i = `([^\\p{L}${e.enDash}${e.emDash}${e.nbsp}\\.]|^)`;
	for (let n = 0; n < r.length; n++) t = t.replace(RegExp(`${i}${r[n]}([\\p{L}\\d]+)([^\\.]|\$)`, "giu"), `$1$2$3${e.nbsp}$5$6`);
	let a = `([\\p{L}\\d])([${e.spaces}])`, o = `([^${e.spaces}\\p{L}\\d]|$)`;
	for (let n = 0; n < r.length; n++) t = t.replace(RegExp(`${a}${r[n]}${o}`, "giu"), `$1${e.nbsp}$3$4$5$6`);
	return t;
}
function wt(e, t) {
	return e = xt(e, t), e = St(e, t), e = Ct(e, t), e;
}
//#endregion
//#region src/modules/words/case.js
function Tt(e) {
	return e = e.replace(/* @__PURE__ */ RegExp("([^\\p{L}]|^)([\\p{Lu}]{2})([\\p{Ll}]{2,})", "gu"), function(e, t, n, r) {
		return `${t}${n.substring(0, 1)}${n.substring(1).toLowerCase()}${r}`;
	}), e.replace(/* @__PURE__ */ RegExp("(\\b)(?!iOS)([\\p{Ll}])([\\p{Lu}]{2,})", "gu"), function(e, t, n, r) {
		return `${t}${n.toUpperCase()}${r.toLowerCase()}`;
	});
}
//#endregion
//#region src/modules/words/pub-id.js
function Et(t) {
	return t.replace(RegExp(`(issn)(:?)([${e.spaces}]?)(\\d{4})([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)(\\d{4})`, "gi"), `ISSN$2${e.nbsp}$4-$6`);
}
function Q(t) {
	let n = `([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)`;
	return t.replace(RegExp(`(isbn)(:?)([${e.spaces}]?)(\\d+)` + n + "(\\d+)" + n + "(\\d+)" + n + "(X|\\d+)", "gi"), `ISBN$2${e.nbsp}$4-$6-$8-$10`);
}
function Dt(t) {
	let n = `([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)`;
	return t.replace(RegExp(`(isbn)(:?)([${e.spaces}]?)(\\d+)` + n + "(\\d+)" + n + "(\\d+)" + n + "(\\d+)" + n + "(X|\\d+)", "gi"), `ISBN$2${e.nbsp}$4-$6-$8-$10-$12`);
}
function Ot(t) {
	let n = `([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)`;
	return t.replace(RegExp("(\\d+)" + n + "(\\d+)" + n + "(\\d+)" + n + "(\\d+)" + n + "(X|\\d+?)", "g"), "$1-$3-$5-$7-$9");
}
function kt(e) {
	return e = Et(e), e = Q(e), e = Dt(e), e = Ot(e), e;
}
//#endregion
//#region src/modules/words/exceptions.js
function At(t) {
	let n = [];
	return $(t, e.emailPattern, n), $(t, e.urlPattern, n), $(t, e.filenamePattern, n), {
		processedText: jt(t, n),
		exceptions: n
	};
}
function $(e, t, n) {
	let r = new RegExp(t, "gi"), i = e.match(r);
	return i && i.forEach((e) => n.push(e)), n;
}
function jt(e, t) {
	return t.reduce((e, t, n) => {
		let r = L(n);
		return e.replace(t, r);
	}, e);
}
function Mt(e, t) {
	return t.reduce((e, t, n) => {
		let r = L(n), i = new RegExp(r, "g");
		return e.replace(i, t);
	}, e);
}
//#endregion
//#region src/typopo.js
function Nt(e, t, n) {
	t = t === void 0 ? "en-us" : t;
	let a = new r(t);
	n = n === void 0 ? { removeLines: !0 } : n;
	let { processedText: o, exceptions: s } = At(e);
	return e = o, n.removeLines && (e = i(e)), e = M(e, a), e = v(e, a), e = b(e), e = he(e, a), e = at(e, a), e = ut(e), e = dt(e, a), e = ft(e, a), e = pt(e, a), e = mt(e), e = ht(e), e = vt(e), e = bt(e), e = Tt(e), e = kt(e), e = wt(e, a), e = oe(e, a), e = Mt(e, s), e;
}
//#endregion
export { Nt as fixTypos };
