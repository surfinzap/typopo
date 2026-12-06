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
			openingOuterQuote: "„",
			closingOuterQuote: "“",
			openingInnerQuote: "‚",
			closingInnerQuote: "‘"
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
			openingOuterQuote: "“",
			closingOuterQuote: "”",
			openingInnerQuote: "‘",
			closingInnerQuote: "’"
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
			openingOuterQuote: "«",
			closingOuterQuote: "»",
			openingInnerQuote: "‹",
			closingInnerQuote: "›"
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
			openingOuterQuote: "„",
			closingOuterQuote: "“",
			openingInnerQuote: "‚",
			closingInnerQuote: "‘"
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
			openingOuterQuote: "„",
			closingOuterQuote: "“",
			openingInnerQuote: "‚",
			closingInnerQuote: "‘"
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
			openingOuterQuote: "«",
			closingOuterQuote: "»",
			openingInnerQuote: "‹",
			closingInnerQuote: "›"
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
		t[e] || (console.warn(`Locale '${e}' not found, falling back to '${n}'`), e = n), this.ID = e, this.openingInnerQuote = t[e].quotes.openingInnerQuote, this.closingInnerQuote = t[e].quotes.closingInnerQuote, this.openingOuterQuote = t[e].quotes.openingOuterQuote, this.closingOuterQuote = t[e].quotes.closingOuterQuote, this.terminalQuotes = this.closingInnerQuote + this.closingOuterQuote, this.directSpeechIntro = t[e].directSpeechIntro, this.dashWords = t[e].dashWords, this.spaceAfter = t[e].spaceAfter, this.spaceBefore = t[e].spaceBefore, this.ordinalIndicator = t[e].numbers.ordinalIndicator, this.romanOrdinalIndicator = t[e].numbers.romanOrdinalIndicator, this.ordinalDate = t[e].ordinalDate, this.singleWordAbbreviations = [];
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
//#region src/markers.js
var o = {
	apos: "",
	singlePrime: "",
	doublePrime: "",
	oiq: "",
	ciq: "",
	ooq: "",
	coq: "",
	ooqUnpaired: "",
	coqUnpaired: "",
	enDash: "",
	mla: ""
}, s = 57856, c = 63743, l = 5888;
function u(e) {
	let t = s + e;
	if (t > c) throw Error(`Exception index ${e} exceeds PUA limit (max ${l}). Text contains too many exceptions (emails/URLs/filenames). Consider processing the text in smaller chunks.`);
	return String.fromCharCode(t);
}
//#endregion
//#region src/modules/whitespace/nbsp.js
function ee(t) {
	return a(t, RegExp(`([\\p{L}]{2,})([${e.nbsp}${e.narrowNbsp}])([\\p{L}]{2,})`, "gu"), "$1 $3");
}
function d(t, n) {
	return t = a(t, RegExp(`(^|[${e.space}]|[^\\p{L}\\d${e.apostrophe}${o.apos}${e.plus}${e.minus}${e.hyphen}])([\\p{Ll}])([${e.space}])`, "gu"), `$1$2${e.nbsp}`), t = t.replace(RegExp(`(^|[${e.sentencePunctuation}${e.ellipsis}${e.copyright}${e.registeredTrademark}${e.soundRecordingCopyright}])([${e.spaces}]?)([\\p{Lu}])([${e.spaces}])`, "gu"), `$1$2$3${e.nbsp}`), n.ID == "en-us" && (t = t.replace(RegExp(`(^|[${e.spaces}])(I)([${e.spaces}])`, "g"), `$1$2${e.nbsp}`)), t;
}
function te(t) {
	return t.replace(RegExp(`([${e.spaces}])(${e.ampersand})([${e.spaces}])`, "g"), ` $2${e.nbsp}`);
}
function ne(t) {
	return t.replace(RegExp(`([^${e.nbsp}\\d]|^)(\\d{1,2})([${e.spaces}])([\\p{L}])`, "gu"), `\$1\$2${e.nbsp}$4`);
}
function re(t, n) {
	return t.replace(RegExp(`([^${e.nbsp}\\d_%\\-]|^)(\\d{1,2})(${n.ordinalIndicator})([${e.spaces}]?)([\\p{L}])`, "gu"), `$1$2$3${e.nbsp}$5`);
}
function ie(t, n) {
	return t.replace(RegExp(`(\\d{1,2})(\\.)([${e.spaces}]?)(\\d{1,2})(\\.)([${e.spaces}]?)(\\d{4})`, "g"), `$1$2${n.ordinalDate.firstSpace}$4$5${n.ordinalDate.secondSpace}$7`);
}
function ae(t, n) {
	return n.romanOrdinalIndicator == "" ? t : t.replace(RegExp(`(\\b[\\p{Lu}][\\p{L}]?${n.romanOrdinalIndicator}[${e.spaces}]?)?(\\b)([${e.romanNumerals}]+)(${n.romanOrdinalIndicator})([${e.spaces}]?)([\\p{L}\\d])`, "gu"), function(t, n, r, i, a, o, s) {
		return n ? t : `${r}${i}${a}${e.nbsp}${s}`;
	});
}
function oe(t, n) {
	let r = `(\\b[\\p{Lu}][\\p{Ll}]+?)([${e.spaces}])([${e.romanNumerals}]+\\b)(${n.romanOrdinalIndicator})([${e.nbsp}]?)`, i = new RegExp(r, "gu");
	return t.replace(i, function(t, n, r, i, a, o) {
		let s = i.startsWith("M") || i.startsWith("D") || i.startsWith("C"), c = i === "I", l = o === e.nbsp;
		return s ? n + e.space + i + a + o : c ? n + e.space + i + a + (l ? o : "") : n + e.nbsp + i + a + (l ? e.space : "");
	});
}
function se(t, n) {
	return t.replace(RegExp(`(\\d)([${e.spaces}])([${e.percent}${e.permille}${e.permyriad}])`, "gu"), `$1${n.spaceBefore.percent}$3`);
}
function ce(t, n) {
	let r = `([^${e.sentencePunctuation}${e.ellipsis}${e.closingBrackets}${n.closingOuterQuote}${n.closingInnerQuote}${e.apostrophe}${e.multiplicationSign}${e.emDash}${e.enDash}])([${e.spaces}])([\\p{Lu}])([${e.spaces}]|\\.$|$)`, i = new RegExp(r, "gu");
	return t.replace(i, function(t, r, i, a, o) {
		return n.ID === "en-us" && a === "I" ? t : n.ID === "en-us" ? r + e.nbsp + a + o : a === "I" && o && e.spaces.includes(o) ? r + e.nbsp + a + e.space : r + e.nbsp + a + o;
	});
}
function le(t, n, r) {
	return r = r === void 0 ? e.nbsp : r, t.replace(RegExp(`(${n})([^${e.spaces}${n}])`, "g"), `$1${r}$2`);
}
function ue(t, n, r) {
	return r = r === void 0 ? e.nbsp : r, t.replace(RegExp(`(${n})([${e.spaces}]+)`, "g"), `$1${r}`);
}
function de(e, t) {
	return e = ee(e), e = d(e, t), e = te(e), e = ne(e), e = re(e, t), e = ie(e, t), e = ae(e, t), e = ce(e, t), e = oe(e, t), e = se(e, t), e;
}
//#endregion
//#region src/modules/whitespace/spaces.js
function fe(t) {
	return t.replace(RegExp(`(\\S)([${e.spaces}]{2,})(\\S)`, "g"), "$1 $3");
}
function pe(e) {
	return e.split(/\r?\n/).map((e) => e.replace(/^\s+/, "")).join("\n");
}
function me(e) {
	return e.split(/\r?\n/).map((e) => e.replace(/\s+$/, "")).join("\n");
}
function he(t) {
	return t.replace(RegExp(`([${e.spaces}])([${e.sentencePausePunctuation}])([^\\-\\)]|$)`, "g"), "$2$3");
}
function ge(t) {
	return t.replace(RegExp(`([^${e.openingBrackets}])([${e.spaces}])([${e.terminalPunctuation}${e.closingBrackets}${e.degree}])`, "g"), "$1$3");
}
function _e(t, n) {
	return t.replace(RegExp(`(\\d)([${e.spaces}]?)(${n.ordinalIndicator})([${e.spaces}]|\\b)`, "g"), "$1$3$4");
}
function ve(t) {
	return t.replace(RegExp(`([${e.openingBrackets}])([${e.spaces}])([^${e.closingBrackets}])`, "g"), "$1$3");
}
function ye(t) {
	return t.replace(RegExp(`([\\p{L}])([${e.openingBrackets}])([\\p{L}${e.ellipsis}])([\\p{L}${e.ellipsis}${e.closingBrackets}])`, "gu"), function(t, n, r, i, a) {
		return i == "s" | i == "S" | i + a == "es" | i + a == "ES" ? `${n}${r}${i}${a}` : `${n}${e.space}${r}${i}${a}`;
	});
}
function be(t) {
	return t.replace(RegExp(`([\\p{L}]{2,}|[${e.ellipsis}])([${e.terminalPunctuation}])([\\p{Lu}])`, "gu"), "$1$2 $3");
}
function xe(t) {
	return t.replace(RegExp(`([\\p{L}]{2,}|[${e.ellipsis}])([${e.sentencePausePunctuation}])([\\p{L}])`, "gu"), "$1$2 $3");
}
function Se(t) {
	return t.replace(RegExp(`(?<!(?:^|[^\\p{L}\\p{N}])[${e.openingBrackets}][\\p{L}]+)([${e.closingBrackets}])([\\p{L}])`, "gmu"), "$1 $2");
}
function Ce(t, n) {
	return t.replace(RegExp(`([^${e.spaces}${e.openingBrackets}${n}])(${n})`, "g"), `$1${e.space}$2`);
}
function we(e, t) {
	return e = fe(e), e = pe(e), e = me(e), e = he(e), e = ge(e), e = _e(e, t), e = ve(e), e = ye(e), e = be(e), e = Se(e), e = xe(e), e;
}
//#endregion
//#region src/modules/punctuation/period.js
function Te(e) {
	return e.replace(RegExp("\\.{2}(?![\\\\/])", "g"), ".");
}
function Ee(e) {
	return Te(e);
}
//#endregion
//#region src/modules/punctuation/ellipsis.js
function De(t) {
	return t.replace(RegExp(`[${e.ellipsis}\\.]{3,}`, "g"), e.ellipsis);
}
function Oe(t) {
	return t.replace(RegExp(`\\.${e.ellipsis}|${e.ellipsis}{2,}|${e.ellipsis}\\.`, "g"), e.ellipsis);
}
function ke(t) {
	return t.replace(RegExp(`[${e.spaces}]\\.{2}[${e.spaces}]`, "g"), `${e.space}${e.ellipsis}${e.space}`);
}
function Ae(t) {
	return t.replace(RegExp(`(,)([${e.spaces}]?)(${e.ellipsis})([${e.spaces}]?)(,)`, "g"), `$1 ${e.ellipsis}$5`);
}
function f(t) {
	return t.replace(RegExp(`(,)([${e.spaces}]?)(${e.ellipsis})([${e.spaces}]?)(\\B|[${e.closingBrackets}])([^,]|$)`, "g"), "$1$3$5$6");
}
function p(t) {
	return t.replace(RegExp(`(^${e.ellipsis})([${e.spaces}])([\\p{L}])`, "gmu"), "$1$3");
}
function m(t, n) {
	return t.replace(RegExp(`([^${n.terminalQuotes}])([${e.sentencePunctuation}])([${e.spaces}]?)([${e.ellipsis}])([${e.spaces}]?)([\\p{Ll}])`, "gu"), "$1$2 $4$6");
}
function h(t) {
	return t.replace(RegExp(`([\\p{Ll}])([${e.spaces}])([${e.ellipsis}])([${e.spaces}]?)([\\p{Lu}])`, "gu"), "$1$3 $5");
}
function g(t) {
	return t.replace(RegExp(`([\\p{L}])([${e.ellipsis}])([\\p{L}])`, "gu"), "$1$2 $3");
}
function _(t, n) {
	return t.replace(RegExp(`([${e.sentencePunctuation}${n.terminalQuotes}])([${e.spaces}]?)(${e.ellipsis})([${e.spaces}]?)([\\p{Lu}])`, "gu"), "$1 $3 $5");
}
function v(t, n) {
	return t.replace(RegExp(`([\\p{Ll}])([${e.spaces}])+([${e.ellipsis}][${n.closingOuterQuote}${n.closingInnerQuote}]?$)`, "gmu"), "$1$3");
}
function y(e, t) {
	return e = De(e), e = Ae(e), e = f(e), e = p(e), e = m(e, t), e = h(e), e = g(e), e = _(e, t), e = v(e, t), e = Oe(e), e = ke(e), e;
}
//#endregion
//#region src/modules/punctuation/dash.js
function b(t, n) {
	return t.replace(RegExp(`([\\p{L}\\d])([${e.spaces}]*[${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*|[${e.spaces}]+[${e.hyphen}]{1,3}[${e.spaces}]+)([\\p{L}\\d])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$3`);
}
function x(t, n) {
	return t.replace(RegExp(`([\\p{L}])([${e.spaces}]?)([${e.hyphen}${e.enDash}${e.emDash}]{1,3})([${e.spaces}]?)([${e.sentencePunctuation}\\n\\r])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}$5`);
}
function S(t, n) {
	return t = t.replace(RegExp(`([${e.openingBrackets}])[${e.spaces}]*([${e.hyphen}${e.enDash}${e.emDash}]+)[${e.spaces}]*([${e.closingBrackets}])`, "gu"), "$1$2$3"), t = t.replace(RegExp(`([\\p{L}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([${e.openingBrackets}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([${e.closingBrackets}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([\\p{L}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([\\p{L}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([${e.closingBrackets}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([${e.openingBrackets}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([\\p{L}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([${e.closingBrackets}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]*([${e.openingBrackets}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t;
}
function C(t) {
	return t = a(t, RegExp(`(\\d)([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]?)(\\d)`, "gu"), `$1${o.enDash}$3`), t.replace(RegExp(`${o.enDash}`, "g"), e.enDash);
}
function je(t) {
	return t.replace(RegExp(`([${e.percent}${e.permille}${e.permyriad}])([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]?)(\\d)`, "gu"), `$1${e.enDash}$3`);
}
function Me(t, n) {
	return t.replace(RegExp(`(\\d)(${n.ordinalIndicator})([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]?)(\\d)(${n.ordinalIndicator})`, "giu"), `$1$2${e.enDash}$4$5`);
}
function Ne(e, t) {
	return e = b(e, t), e = x(e, t), e = S(e, t), e = C(e), e = je(e), e = Me(e, t), e;
}
//#endregion
//#region src/modules/punctuation/quotes/shapes.js
var w = "\"„“”«»‹›", T = `\\s${e.openingBrackets}${w}${e.enDash}${e.emDash}`, E = `\\${e.hyphen},`, D = "\\p{L}\\d", O = `\\p{L}${e.sentencePunctuation}${e.ellipsis}`, k = `\\s${e.sentencePunctuation}${e.closingBrackets}`, Pe = (e) => `(?:^|[${T}]|[${E}](?=(?:${e})[${D}]))`, Fe = `(?=[^${k}])`, Ie = `\\p{L}${e.ellipsis}${e.openingBrackets}`, Le = RegExp(`[${T}]`, "u"), Re = RegExp(`[${E}]`, "u"), ze = RegExp(`[${w}]`, "u"), Be = RegExp(`[${D}]`, "u"), Ve = RegExp(`[${O}]`, "u"), He = RegExp(`[${Ie}]`, "u"), Ue = /\s/u, We = RegExp(`[${k}]`, "u"), A = (e) => !!e && Be.test(e), j = (e) => !!e && !Ue.test(e), M = (e, t) => !e || Le.test(e) || Re.test(e) && A(t), Ge = (e) => !!e && !We.test(e), N = (e, t) => Ge(t) && M(e, t), P = (e, t) => !N(e, t) && j(e) && !A(t), F = (e, t) => !ze.test(e ?? "") && N(e, t), Ke = (e, t) => !F(e, t) && j(e) && !A(t), qe = (e, t) => !!t && He.test(t) && M(e, t), Je = (e) => A(e), Ye = (e) => !!e && Ve.test(e);
//#endregion
//#region src/modules/punctuation/quotes/apostrophes.js
function Xe(t) {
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
		t = t.replace(RegExp(`(${n[0]})([${e.spaces}]?)(${e.singleQuoteAdepts})(n)(${e.singleQuoteAdepts})([${e.spaces}]?)(${n[1]})`, "gi"), `$1${e.nbsp}${o.apos}$4${o.apos}${e.nbsp}$7`);
	}), t;
}
function Ze(t) {
	return t.replace(RegExp(`(${e.singleQuoteAdepts})(cause|em|mid|midst|mongst|prentice|round|sblood|ssdeath|sfoot|sheart|shun|slid|slife|slight|snails|strewth|til|tis|twas|tween|twere|twill|twixt|twould)(?!\\p{L})`, "giu"), `${o.apos}$2`);
}
function Qe(e) {
	return e.split("\n").map($e).join("\n");
}
var I = e.singleQuoteAdepts.split("|");
function L(e, t) {
	let n = e[t - 1], r = e[t + 1], i = N(n, r), a = P(n, r);
	return {
		index: t,
		opening: i,
		closing: a,
		afterIn: a && /\p{L}in$/iu.test(e.slice(0, t))
	};
}
function $e(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) I.includes(e[n]) && t.push(L(e, n));
	let n = /* @__PURE__ */ new Set(), r = !1;
	return t.forEach((e, i) => {
		if (e.opening) r = !0;
		else if (e.closing && !e.afterIn) r = !1;
		else if (e.afterIn) {
			let a = t.slice(i + 1).find((e) => e.opening || e.closing);
			r && !(a != null && a.closing) ? r = !1 : n.add(e.index);
		}
	}), e.split("").map((e, t) => n.has(t) ? o.apos : e).join("");
}
function et(t) {
	let n = RegExp(`(?<=\\p{L})(${e.singleQuoteAdepts})(\\p{L}+)(${e.singleQuoteAdepts})(?![\\d\\p{L}])`, "gu");
	return t.split("\n").map((e) => e.replace(n, (t, n, r, i, a) => tt.test(r) || nt(e, a) ? t : ` ${n}${r}${i}`)).join("\n");
}
var tt = /^(?:t|s|d|m|ll|re|ve)$/iu;
function nt(e, t) {
	let n = !1;
	for (let r = 0; r < t; r++) {
		if (!I.includes(e[r])) continue;
		let { opening: t, closing: i } = L(e, r);
		t ? n = !0 : i && (n = !1);
	}
	return n;
}
function rt(t) {
	return t.replace(RegExp(`((?!${e.modifierLetterApostrophe})[\\d\\p{L}])(${e.singleQuoteAdepts})+((?!${e.modifierLetterApostrophe})[\\p{L}])`, "gu"), `$1${o.apos}$3`);
}
function it(t) {
	return t = t.replace(RegExp(`(?<![^\\s(])(${e.singleQuoteAdepts})(\\d0s)`, "gu"), `${o.apos}$2`), t.replace(RegExp(`([A-Z][0-9])([${e.spaces}])(${e.singleQuoteAdepts})([\\d]{2})`, "gu"), `$1$2${o.apos}$4`);
}
function at(e) {
	return e.replace(/* @__PURE__ */ RegExp("(?<!ʼ)(?<=\\p{L})ʼ(?!ʼ)", "gu"), o.mla);
}
function ot(t) {
	return t.replace(RegExp(`(${e.singleQuoteAdepts})`, "g"), `${o.apos}`);
}
//#endregion
//#region src/modules/punctuation/quotes/surroundings.js
function st(t) {
	return t.replace(RegExp(`([^${e.romanNumerals}])([${e.sentencePunctuation}])([${e.sentencePausePunctuation}])(${e.doubleQuoteAdepts}|${e.singleQuoteAdepts})`, "g"), "$1$2$4");
}
function ct(t) {
	let n = `${e.doubleQuoteAdepts}|${e.singleQuoteAdepts}`, r = RegExp(`^(?:${n})`);
	return t.replace(RegExp(`([^${e.romanNumerals}])([${e.sentencePunctuation}])(${n})([${e.sentencePunctuation}])`, "g"), (e, t, n, i, a, o, s) => {
		let c = r.test(s.slice(o + e.length)), l = /[!?]/.test(n) && c;
		return t + n + i + (l ? a : "");
	});
}
function R(t, n) {
	return t.replace(RegExp(`(${n.open})([^${e.spaces}${n.close}]+?)([^${e.romanNumerals}${e.sentencePunctuation}])([${e.sentencePunctuation}]{1,})(${n.close})`, "gu"), (e, t, n, r, i, a) => i.length === 1 && /[.,;:]/.test(i) ? t + n + r + a + i : e);
}
function z(t, n, r) {
	let i = r !== void 0;
	return t = t.replace(RegExp(`(${n.open})((?:(?!${n.open}).)+)([${e.spaces}])([^${e.romanNumerals}${n.open}]{2,})(${n.close})([${e.sentencePunctuation}${e.ellipsis}])` + (i ? `([^${r}])` : ""), "g"), "$1$2$3$4$6$5" + (i ? "$7" : "")), t = t.replace(RegExp(`([:;])(${n.close})`, "g"), "$2$1"), i && (t = t.replace(RegExp(`([${e.terminalPunctuation}${e.ellipsis}])(${n.close})(${r})`, "g"), "$2$1$3")), t;
}
function lt(t, n) {
	return t = ft(t, n.openingOuterQuote), t = B(t, n.closingOuterQuote), t = B(t, e.doublePrime), t;
}
function ut(t, n) {
	return t = t.replace(RegExp(`([${e.sentencePunctuation}\\p{L}])([${n.openingOuterQuote}])`, "gu"), "$1 $2"), t = d(t, n), t;
}
function dt(e, t) {
	return e.replace(RegExp(`([${t.closingOuterQuote}])([\\p{L}])`, "gu"), "$1 $2");
}
function B(t, n) {
	return t.replace(RegExp(`([${e.spaces}])(${n})`, "g"), "$2");
}
function ft(t, n) {
	return t.replace(RegExp(`(${n})([${e.spaces}])`, "g"), "$1");
}
function pt(t, n) {
	let r = `${e.hyphen}${e.enDash}${e.emDash}`;
	return t = t.replace(RegExp(`([\\p{L}])[${n.directSpeechIntroAdepts}]?[${e.spaces}]*[${r}][${e.spaces}]*([${n.openingOuterQuote}].+?[${n.closingOuterQuote}])`, "gu"), `$1${n.directSpeechIntro} $2`), t = t.replace(RegExp(`([\\p{L}])[${n.directSpeechIntroAdepts}][${e.spaces}]*([${n.openingOuterQuote}].+?[${n.closingOuterQuote}])`, "gu"), `$1${n.directSpeechIntro} $2`), t = t.replace(RegExp(`([${n.openingOuterQuote}].+?[${n.closingOuterQuote}])[${e.spaces}]*[${r}][${e.spaces}]*([\\p{L}])`, "gu"), "$1 $2"), t = t.replace(RegExp(`^[${e.spaces}]*[${r}][${e.spaces}]*([${n.openingOuterQuote}].+?[${n.closingOuterQuote}])`, "gm"), "$1"), t = t.replace(RegExp(`([${e.terminalPunctuation}${e.ellipsis}])[${e.spaces}]+[${r}][${e.spaces}]*([${n.openingOuterQuote}].+?[${n.closingOuterQuote}])`, "g"), "$1 $2"), t;
}
//#endregion
//#region src/modules/punctuation/quotes/primes.js
function mt(t) {
	return t = t.replace(RegExp(`(${Pe(e.doubleQuoteAdepts)})(${e.doubleQuoteAdepts})(${Fe}(?:(?!${e.doubleQuoteAdepts}).)*?[${e.spaces}](?:(?!${e.doubleQuoteAdepts}).)*?)(\\d+)(${e.doubleQuoteAdepts})([${e.terminalPunctuation}${e.ellipsis}])`, "gu"), "$1$2$3$4$6$5"), t = t.replace(RegExp(`(\\b\\d{1,3})(?:([${e.spaces}])(?!(?:${e.doubleQuoteAdepts})[${e.openingBrackets}])|())(${e.doubleQuoteAdepts})([^\\p{L}]|\\B)`, "gu"), `\$1\$2\$3${o.doublePrime}$5`), t;
}
var V = "['‘’‛′]";
function ht(t) {
	return t.replace(RegExp(`(\\d)(?:( )(?!${V}[\\p{L}${e.openingBrackets}])|())${V}`, "gu"), `$1$2${o.singlePrime}`);
}
function gt(t) {
	return B(t, e.singlePrime);
}
//#endregion
//#region src/modules/punctuation/quotes/scanner.js
var _t = "double", vt = "single", yt = `(?:${e.doubleQuoteAdepts})|(?:${e.singleQuoteAdepts})`, bt = RegExp(`^(?:${e.doubleQuoteAdepts})$`, "u"), xt = {
	[o.singlePrime]: vt,
	[o.doublePrime]: _t
}, St = `${yt}|[${o.singlePrime}${o.doublePrime}]`;
function Ct(e, t) {
	let n = new RegExp(t, "gu"), r = [], i = 0, a = 0;
	for (let t of e.matchAll(n)) {
		let n = t.index, o = t[0];
		for (let t = a; t < n; t++) {
			let n = e[t];
			n === "\r" ? (i++, e[t + 1] === "\n" && t++) : (n === "\n" || n === "\u2028" || n === "\u2029") && i++;
		}
		let s = n + o.length, c = xt[o];
		r.push({
			index: n,
			raw: o,
			end: s,
			kind: c ?? (bt.test(o) ? "double" : "single"),
			line: i,
			before: n > 0 ? e[n - 1] : "",
			after: s < e.length ? e[s] : "",
			...c && { prime: !0 }
		}), a = s;
	}
	return r;
}
function wt(e, t, n) {
	let r = "", i = 0;
	return t.forEach((t, a) => {
		let o = n[a];
		o != null && (r += e.slice(i, t.index) + o, i = t.end);
	}), r + e.slice(i);
}
//#endregion
//#region src/modules/punctuation/quotes/pairing.js
var H = "open", U = "close", W = "unpaired", G = (e) => F(e.before, e.after), Tt = (e) => Ke(e.before, e.after), Et = (e) => e.kind !== "single" && A(e.after) && !A(e.before);
function Dt(e) {
	let t = e.map(() => !1);
	for (let n = e.length - 2; n >= 0; n--) {
		let r = e[n + 1];
		r.line === e[n].line && (t[n] = t[n + 1] || r.kind !== "single" && Tt(r));
	}
	return t;
}
function Ot(e, t = []) {
	let n = new Set(t.flat()), r = [];
	e.forEach((e, t) => {
		!e.prime && !n.has(t) && r.push(t);
	});
	let i = kt(r.map((t) => e[t])), a = e.map(() => ({
		role: W,
		depth: null
	}));
	r.forEach((e, t) => a[e] = i.results[t]), t.forEach(([e, t]) => {
		a[e] = {
			role: H,
			depth: null
		}, a[t] = {
			role: U,
			depth: null
		};
	});
	let o = new Set([...i.abandoned].map((e) => r[e]));
	return jt(e, a), Nt(e, a, o), a;
}
function kt(e) {
	let t = e.map(() => ({
		role: W,
		depth: null
	})), n = [], r = Dt(e), i = /* @__PURE__ */ new Set();
	return e.forEach((a, o) => {
		let s = -1;
		for (let t = n.length - 1; t >= 0; t--) {
			let r = e[n[t]];
			if (r.line !== a.line) break;
			if (r.kind === a.kind) {
				s = t;
				break;
			}
		}
		let c = a.kind !== "single" || !A(a.before);
		if ((a.kind === "single" ? !G(a) : !(G(a) && r[o])) || (s = -1), s >= 0 && s < n.length - 1 && c && A(a.after) && (s = -1), s >= 0) {
			t[n[s]] = {
				role: H,
				depth: null
			}, t[o] = {
				role: U,
				depth: null
			}, n.slice(s + 1).forEach((e) => i.add(e)), n.length = s;
			return;
		}
		if (!c) return;
		let l = n[n.length - 1];
		l !== void 0 && e[l].line !== a.line && n.pop(), n.push(o);
	}), {
		results: t,
		abandoned: i
	};
}
var K = ({ kind: e, before: t, after: n }) => e === "single" ? qe(t, n) : Je(n), At = ({ kind: e, before: t, after: n }) => e === "single" ? P(t, n) : !K({
	kind: e,
	after: n
}) && Ye(t);
function jt(e, t) {
	let n = (n, r, i) => !e[n].prime && t[n].role === "unpaired" && e[n].kind === r && i(e[n]), r = (n, r) => e[n].prime && t[n].role === "unpaired" && e[n].kind === r, i = (n, r) => {
		for (let i = 0; i < e.length; i++) {
			if (!n(i)) continue;
			let { kind: a, line: o } = e[i], s = i + 1;
			for (; s < e.length && e[s].line === o && !r(s, a);) s++;
			s === e.length || e[s].line !== o || Mt(t, i, s) && (t[i] = {
				role: H,
				depth: null
			}, t[s] = {
				role: U,
				depth: null
			}, i = s);
		}
	};
	i((t) => n(t, e[t].kind, K), (e, t) => r(e, t)), i((t) => r(t, e[t].kind), (e, t) => n(e, t, At));
}
function Mt(e, t, n) {
	let r = 0;
	for (let i = t + 1; i < n; i++) if (e[i].role === "open") r++;
	else if (e[i].role === "close" && --r < 0) return !1;
	return r === 0;
}
function Nt(e, t, n) {
	let r = 0, i = 0, a = null;
	t.forEach((t, o) => {
		let s = e[o];
		s.line !== a && (a = s.line, i = 0), t.role === "open" ? t.depth = i + r++ : t.role === "close" ? t.depth = i + --r : r === 0 && !s.prime && Et(s) && !n.has(o) && i++;
	});
}
//#endregion
//#region src/modules/punctuation/quotes/pairs.js
function Pt(e) {
	let t = Ct(e, St), n = Ot(t, Rt(e, t)), r = 0, i = [...t];
	return wt(e, i, n.map(({ role: e, depth: n }, a) => {
		let s = n % 2 == 0;
		if (e === "open") return r++, s ? o.ooq : o.oiq;
		if (e === "close") return r--, s ? o.coq : o.ciq;
		let c = t[a];
		return r === 0 || c.kind !== "double" || c.prime ? null : /^,+$/.test(c.raw) ? "," : (/\s/u.test(c.before) && /\s/u.test(c.after) && (i[a] = {
			...c,
			end: c.end + 1
		}), "");
	}));
}
var Ft = /^[-+−±]?\d+(?:[.,]\d+)?$/u, It = /^\S+$/u, Lt = (e, t) => e.kind === "double" ? Ft.test(t) : It.test(t) && N(e.before, e.after);
function Rt(e, t) {
	let n = [];
	for (let r = 0; r < t.length - 1; r++) {
		let i = t[r], a = r + 1;
		if (i.kind !== "double") for (; a < t.length - 1 && t[a].prime && t[a].kind === "double";) a++;
		let o = t[a];
		i.kind === o.kind && !i.prime && o.prime && Lt(i, e.slice(i.end, o.index)) && (n.push([r, a]), r = a);
	}
	return n;
}
//#endregion
//#region src/modules/punctuation/quotes/leftovers.js
function zt(t) {
	return t.replace(RegExp(`(${e.doubleQuoteAdepts})([${D}])`, "gu"), `${o.ooqUnpaired}$2`);
}
function Bt(t) {
	return t.replace(RegExp(`([${O}])(${e.doubleQuoteAdepts})`, "gu"), `$1${o.coqUnpaired}`);
}
function Vt(t) {
	return t.replace(RegExp(`([${e.spaces}])(${e.doubleQuoteAdepts})([${e.spaces}])`, "gu"), "$1");
}
//#endregion
//#region src/modules/punctuation/quotes/placement.js
function q(e, t) {
	return t.reduce((e, { pattern: t, replacement: n }) => e.replace(new RegExp(t, "gu"), n), e);
}
function Ht(t, n) {
	return q(t, [
		{
			pattern: o.doublePrime,
			replacement: e.doublePrime
		},
		{
			pattern: `[${o.ooq}${o.ooqUnpaired}]`,
			replacement: n.openingOuterQuote
		},
		{
			pattern: `[${o.coq}${o.coqUnpaired}]`,
			replacement: n.closingOuterQuote
		}
	]);
}
function Ut(t, n) {
	return q(t, [
		{
			pattern: o.singlePrime,
			replacement: e.singlePrime
		},
		{
			pattern: o.mla,
			replacement: e.modifierLetterApostrophe
		},
		{
			pattern: o.oiq,
			replacement: n.openingInnerQuote
		},
		{
			pattern: o.ciq,
			replacement: n.closingInnerQuote
		}
	]);
}
function Wt(t) {
	return q(t, [{
		pattern: o.apos,
		replacement: e.apostrophe
	}]);
}
//#endregion
//#region src/modules/punctuation/quotes.js
function Gt(e, t) {
	let n = {
		open: t.openingOuterQuote,
		close: t.closingOuterQuote
	}, r = {
		open: t.openingInnerQuote,
		close: t.closingInnerQuote
	};
	return e = st(e), e = ct(e), e = Xe(e), e = at(e), e = Ze(e), e = et(e), e = rt(e), e = it(e), e = Qe(e), e = mt(e), e = ht(e), e = Pt(e), e = zt(e), e = Bt(e), e = Vt(e), e = ot(e), e = Ht(e, t), e = Ut(e, t), e = R(e, r), e = z(e, r, n.close), e = gt(e), e = lt(e, t), e = ut(e, t), e = dt(e, t), e = pt(e, t), e = R(e, n), e = z(e, n), e = Wt(e), e;
}
//#endregion
//#region src/modules/symbols/multiplication-sign.js
function Kt(t) {
	return a(t, RegExp(`([\\d]+)([${e.spaces}]?[\\p{Ll}${e.singlePrime}${e.doublePrime}]*)([${e.spaces}][x][${e.spaces}])([\\d]+)([${e.spaces}]?[\\p{Ll}${e.singlePrime}${e.doublePrime}]*)`, "giu"), `$1$2${e.nbsp}${e.multiplicationSign}${e.nbsp}$4$5`);
}
function qt(t) {
	return a(t, RegExp(`([\\p{L}]+)([${e.spaces}][x][${e.spaces}])([\\p{L}]+)`, "gu"), `$1${e.nbsp}${e.multiplicationSign}${e.nbsp}$3`);
}
function Jt(t) {
	return t.replace(RegExp(`([\\d])([${e.spaces}]?)([x×])([${e.spaces}])([\\p{Ll}]+)`, "giu"), function(t, n, r, i, a, o) {
		return r == "" ? `${n}${r}${e.multiplicationSign}${e.nbsp}${o}` : `${n}${e.nbsp}${e.multiplicationSign}${e.nbsp}${o}`;
	});
}
function Yt(t) {
	return t.replace(RegExp(`([\\d]+)([${e.singlePrime}${e.doublePrime}])?([x|×])([\\d]+)([${e.singlePrime}${e.doublePrime}])?`, "giu"), `$1$2${e.nbsp}${e.multiplicationSign}${e.nbsp}$4$5`);
}
function Xt(e) {
	return e = Kt(e), e = qt(e), e = Jt(e), e = Yt(e), e;
}
//#endregion
//#region src/modules/symbols/symbol-utils.js
function J(e, t, n) {
	return e = Ce(e, t), e = le(e, t, n), e = ue(e, t, n), e;
}
//#endregion
//#region src/modules/symbols/section-sign.js
function Zt(t, n) {
	return t = J(t, e.sectionSign, n.spaceAfter.sectionSign), t = J(t, e.paragraphSign, n.spaceAfter.paragraphSign), t;
}
//#endregion
//#region src/modules/symbols/copyrights.js
function Y(t, n, r) {
	return t.replace(RegExp(`(\\(${n}\\))([${e.spaces}]*)(\\d)`, "gi"), `${r}$2$3`);
}
function Qt(t, n) {
	return t = Y(t, "c", e.copyright), t = J(t, e.copyright, n.spaceAfter.copyright), t = Y(t, "p", e.soundRecordingCopyright), t = J(t, e.soundRecordingCopyright, n.spaceAfter.soundRecordingCopyright), t;
}
//#endregion
//#region src/modules/symbols/numero-sign.js
function $t(t, n) {
	return t = J(t, e.numeroSign, n.spaceAfter.numeroSign), t;
}
//#endregion
//#region src/modules/symbols/plus-minus.js
function en(t) {
	return t.replace(RegExp("(\\+\\-)|(\\-\\+)", "g"), e.plusMinus);
}
//#endregion
//#region src/modules/symbols/marks.js
function X(t, n, r) {
	return t.replace(RegExp(`([^0-9]|^)([${e.spaces}]*)(\\(${n}\\)|${r})`, "gi"), `$1${r}`);
}
function tn(t) {
	return t = X(t, "r", e.registeredTrademark), t = X(t, "sm", e.serviceMark), t = X(t, "tm", e.trademark), t;
}
//#endregion
//#region src/modules/symbols/exponents.js
function Z(t, n, r) {
	return t.replace(RegExp(`([${e.spaces}${e.slash}])(m|dam|hm|km|Mm|Gm|Tm|Pm|Em|Zm|Ym|m|dm|cm|mm|µm|nm|pm|fm|am|zm|ym)(${n})`, "g"), `$1$2${r}`);
}
function Q(e) {
	return Z(e, "2", "²");
}
function nn(e) {
	return Z(e, "3", "³");
}
function rn(e) {
	return e = Q(e), e = nn(e), e;
}
//#endregion
//#region src/modules/symbols/number-sign.js
function an(t) {
	return t.replace(RegExp(`([${e.spaces}]+)(${e.numberSign})([${e.spaces}]+)(\\d)`, "g"), "$1$2$4");
}
function on(e) {
	return e = an(e), e;
}
//#endregion
//#region src/modules/words/abbreviations.js
function sn(t, n) {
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
function cn(t, n) {
	let r = `([^\\p{L}${e.enDash}${e.emDash}]|^)`, i = `([^\\p{L}${n.openingOuterQuote}${n.openingInnerQuote}${e.backtick}\\p{Emoji}]|$)`, a = [];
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
function ln(t, n) {
	let r = [];
	for (let t = 0; t < n.singleWordAbbreviations.length; t++) r[t] = `(${n.singleWordAbbreviations[t]})(\\.)([${e.spaces}]?)`;
	let i = `([^\\p{L}${e.enDash}${e.emDash}${e.nbsp}\\.]|^)`;
	for (let n = 0; n < r.length; n++) t = t.replace(RegExp(`${i}${r[n]}([\\p{L}\\d]+)([^\\.]|\$)`, "giu"), `$1$2$3${e.nbsp}$5$6`);
	let a = `([\\p{L}\\d])([${e.spaces}])`, o = `([^${e.spaces}\\p{L}\\d]|$)`;
	for (let n = 0; n < r.length; n++) t = t.replace(RegExp(`${a}${r[n]}${o}`, "giu"), `$1${e.nbsp}$3$4$5$6`);
	return t;
}
function un(e, t) {
	return e = sn(e, t), e = cn(e, t), e = ln(e, t), e;
}
//#endregion
//#region src/modules/words/case.js
function dn(e) {
	return e = e.replace(/* @__PURE__ */ RegExp("([^\\p{L}]|^)([\\p{Lu}]{2})([\\p{Ll}]{2,})", "gu"), function(e, t, n, r) {
		return `${t}${n.substring(0, 1)}${n.substring(1).toLowerCase()}${r}`;
	}), e.replace(/* @__PURE__ */ RegExp("(\\b)(?!iOS)([\\p{Ll}])([\\p{Lu}]{2,})", "gu"), function(e, t, n, r) {
		return `${t}${n.toUpperCase()}${r.toLowerCase()}`;
	});
}
//#endregion
//#region src/modules/words/pub-id.js
function fn(t) {
	return t.replace(RegExp(`(issn)(:?)([${e.spaces}]?)(\\d{4})([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)(\\d{4})`, "gi"), `ISSN$2${e.nbsp}$4-$6`);
}
function pn(t) {
	let n = `([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)`;
	return t.replace(RegExp(`(isbn)(:?)([${e.spaces}]?)(\\d+)` + n + "(\\d+)" + n + "(\\d+)" + n + "(X|\\d+)", "gi"), `ISBN$2${e.nbsp}$4-$6-$8-$10`);
}
function mn(t) {
	let n = `([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)`;
	return t.replace(RegExp(`(isbn)(:?)([${e.spaces}]?)(\\d+)` + n + "(\\d+)" + n + "(\\d+)" + n + "(\\d+)" + n + "(X|\\d+)", "gi"), `ISBN$2${e.nbsp}$4-$6-$8-$10-$12`);
}
function hn(t) {
	let n = `([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)`;
	return t.replace(RegExp("(\\d+)" + n + "(\\d+)" + n + "(\\d+)" + n + "(\\d+)" + n + "(X|\\d+?)", "g"), "$1-$3-$5-$7-$9");
}
function gn(e) {
	return e = fn(e), e = pn(e), e = mn(e), e = hn(e), e;
}
//#endregion
//#region src/modules/words/exceptions.js
function _n(t) {
	let n = [];
	return $(t, e.emailPattern, n), $(t, e.urlPattern, n), $(t, e.filenamePattern, n), {
		processedText: vn(t, n),
		exceptions: n
	};
}
function $(e, t, n) {
	let r = new RegExp(t, "gi"), i = e.match(r);
	return i && i.forEach((e) => n.push(e)), n;
}
function vn(e, t) {
	return t.reduce((e, t, n) => {
		let r = u(n);
		return e.replace(t, r);
	}, e);
}
function yn(e, t) {
	return t.reduce((e, t, n) => {
		let r = u(n), i = new RegExp(r, "g");
		return e.replace(i, t);
	}, e);
}
//#endregion
//#region src/typopo.js
function bn(e, t, n) {
	t = t === void 0 ? "en-us" : t;
	let a = new r(t);
	n = n === void 0 ? { removeLines: !0 } : n;
	let { processedText: o, exceptions: s } = _n(e);
	return e = o, n.removeLines && (e = i(e)), e = y(e, a), e = we(e, a), e = Ee(e), e = Ne(e, a), e = Gt(e, a), e = Xt(e), e = Zt(e, a), e = Qt(e, a), e = $t(e, a), e = en(e), e = tn(e), e = rn(e), e = on(e), e = dn(e), e = gn(e), e = un(e, a), e = de(e, a), e = yn(e, s), e;
}
//#endregion
export { bn as fixTypos };
