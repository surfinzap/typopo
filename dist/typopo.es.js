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
function ee(t, n) {
	return t.replace(RegExp(`(\\d{1,2})(\\.)([${e.spaces}]?)(\\d{1,2})(\\.)([${e.spaces}]?)(\\d{4})`, "g"), `$1$2${n.ordinalDate.firstSpace}$4$5${n.ordinalDate.secondSpace}$7`);
}
function te(t, n) {
	return n.romanOrdinalIndicator == "" ? t : t.replace(RegExp(`(\\b[\\p{Lu}][\\p{L}]?${n.romanOrdinalIndicator}[${e.spaces}]?)?(\\b)([${e.romanNumerals}]+)(${n.romanOrdinalIndicator})([${e.spaces}]?)([\\p{L}\\d])`, "gu"), function(t, n, r, i, a, o, s) {
		return n ? t : `${r}${i}${a}${e.nbsp}${s}`;
	});
}
function ne(t, n) {
	let r = `(\\b[\\p{Lu}][\\p{Ll}]+?)([${e.spaces}])([${e.romanNumerals}]+\\b)(${n.romanOrdinalIndicator})([${e.nbsp}]?)`, i = new RegExp(r, "gu");
	return t.replace(i, function(t, n, r, i, a, o) {
		let s = i.startsWith("M") || i.startsWith("D") || i.startsWith("C"), c = i === "I", l = o === e.nbsp;
		return s ? n + e.space + i + a + o : c ? n + e.space + i + a + (l ? o : "") : n + e.nbsp + i + a + (l ? e.space : "");
	});
}
function re(t, n) {
	return t.replace(RegExp(`(\\d)([${e.spaces}])([${e.percent}${e.permille}${e.permyriad}])`, "gu"), `$1${n.spaceBefore.percent}$3`);
}
function ie(t, n) {
	let r = `([^${e.sentencePunctuation}${e.ellipsis}${e.closingBrackets}${n.closingDoubleQuote}${n.closingSingleQuote}${e.apostrophe}${e.multiplicationSign}${e.emDash}${e.enDash}])([${e.spaces}])([\\p{Lu}])([${e.spaces}]|\\.$|$)`, i = new RegExp(r, "gu");
	return t.replace(i, function(t, r, i, a, o) {
		return n.ID === "en-us" && a === "I" ? t : n.ID === "en-us" ? r + e.nbsp + a + o : a === "I" && o && e.spaces.includes(o) ? r + e.nbsp + a + e.space : r + e.nbsp + a + o;
	});
}
function ae(t, n, r) {
	return r = r === void 0 ? e.nbsp : r, t.replace(RegExp(`(${n})([^${e.spaces}${n}])`, "g"), `$1${r}$2`);
}
function oe(t, n, r) {
	return r = r === void 0 ? e.nbsp : r, t.replace(RegExp(`(${n})([${e.spaces}]+)`, "g"), `$1${r}`);
}
function se(e, t) {
	return e = o(e), e = s(e, t), e = c(e), e = l(e), e = u(e, t), e = ee(e, t), e = te(e, t), e = ie(e, t), e = ne(e, t), e = re(e, t), e;
}
//#endregion
//#region src/modules/whitespace/spaces.js
function ce(t) {
	return t.replace(RegExp(`(\\S)([${e.spaces}]{2,})(\\S)`, "g"), "$1 $3");
}
function le(e) {
	return e.split(/\r?\n/).map((e) => e.replace(/^\s+/, "")).join("\n");
}
function ue(e) {
	return e.split(/\r?\n/).map((e) => e.replace(/\s+$/, "")).join("\n");
}
function de(t) {
	return t.replace(RegExp(`([${e.spaces}])([${e.sentencePausePunctuation}])([^\\-\\)]|$)`, "g"), "$2$3");
}
function fe(t) {
	return t.replace(RegExp(`([^${e.openingBrackets}])([${e.spaces}])([${e.terminalPunctuation}${e.closingBrackets}${e.degree}])`, "g"), "$1$3");
}
function d(t, n) {
	return t.replace(RegExp(`(\\d)([${e.spaces}]?)(${n.ordinalIndicator})([${e.spaces}]|\\b)`, "g"), "$1$3$4");
}
function pe(t) {
	return t.replace(RegExp(`([${e.openingBrackets}])([${e.spaces}])([^${e.closingBrackets}])`, "g"), "$1$3");
}
function me(t) {
	return t.replace(RegExp(`([\\p{L}])([${e.openingBrackets}])([\\p{L}${e.ellipsis}])([\\p{L}${e.ellipsis}${e.closingBrackets}])`, "gu"), function(t, n, r, i, a) {
		return i == "s" | i == "S" | i + a == "es" | i + a == "ES" ? `${n}${r}${i}${a}` : `${n}${e.space}${r}${i}${a}`;
	});
}
function he(t) {
	return t.replace(RegExp(`([\\p{L}]{2,}|[${e.ellipsis}])([${e.terminalPunctuation}])([\\p{Lu}])`, "gu"), "$1$2 $3");
}
function ge(t) {
	return t.replace(RegExp(`([\\p{L}]{2,}|[${e.ellipsis}])([${e.sentencePausePunctuation}])([\\p{L}])`, "gu"), "$1$2 $3");
}
function _e(t) {
	return t.replace(RegExp(`(?<!(?:^|[^\\p{L}\\p{N}])[${e.openingBrackets}][\\p{L}]+)([${e.closingBrackets}])([\\p{L}])`, "gmu"), "$1 $2");
}
function ve(t, n) {
	return t.replace(RegExp(`([^${e.spaces}${e.openingBrackets}${n}])(${n})`, "g"), `$1${e.space}$2`);
}
function ye(e, t) {
	return e = ce(e), e = le(e), e = ue(e), e = de(e), e = fe(e), e = d(e, t), e = pe(e), e = me(e), e = he(e), e = _e(e), e = ge(e), e;
}
//#endregion
//#region src/modules/punctuation/period.js
function be(e) {
	return e.replace(RegExp("\\.{2}(?![\\\\/])", "g"), ".");
}
function xe(e) {
	return be(e);
}
//#endregion
//#region src/modules/punctuation/ellipsis.js
function Se(t) {
	return t.replace(RegExp(`[${e.ellipsis}\\.]{3,}`, "g"), e.ellipsis);
}
function Ce(t) {
	return t.replace(RegExp(`\\.${e.ellipsis}|${e.ellipsis}{2,}|${e.ellipsis}\\.`, "g"), e.ellipsis);
}
function we(t) {
	return t.replace(RegExp(`[${e.spaces}]\\.{2}[${e.spaces}]`, "g"), `${e.space}${e.ellipsis}${e.space}`);
}
function Te(t) {
	return t.replace(RegExp(`(,)([${e.spaces}]?)(${e.ellipsis})([${e.spaces}]?)(,)`, "g"), `$1 ${e.ellipsis}$5`);
}
function Ee(t) {
	return t.replace(RegExp(`(,)([${e.spaces}]?)(${e.ellipsis})([${e.spaces}]?)(\\B|[${e.closingBrackets}])([^,]|$)`, "g"), "$1$3$5$6");
}
function De(t) {
	return t.replace(RegExp(`(^${e.ellipsis})([${e.spaces}])([\\p{L}])`, "gmu"), "$1$3");
}
function Oe(t, n) {
	return t.replace(RegExp(`([^${n.terminalQuotes}])([${e.sentencePunctuation}])([${e.spaces}]?)([${e.ellipsis}])([${e.spaces}]?)([\\p{Ll}])`, "gu"), "$1$2 $4$6");
}
function ke(t) {
	return t.replace(RegExp(`([\\p{Ll}])([${e.spaces}])([${e.ellipsis}])([${e.spaces}]?)([\\p{Lu}])`, "gu"), "$1$3 $5");
}
function Ae(t) {
	return t.replace(RegExp(`([\\p{L}])([${e.ellipsis}])([\\p{L}])`, "gu"), "$1$2 $3");
}
function je(t, n) {
	return t.replace(RegExp(`([${e.sentencePunctuation}${n.terminalQuotes}])([${e.spaces}]?)(${e.ellipsis})([${e.spaces}]?)([\\p{Lu}])`, "gu"), "$1 $3 $5");
}
function f(t, n) {
	return t.replace(RegExp(`([\\p{Ll}])([${e.spaces}])+([${e.ellipsis}][${n.closingDoubleQuote}${n.closingSingleQuote}]?$)`, "gmu"), "$1$3");
}
function p(e, t) {
	return e = Se(e), e = Te(e), e = Ee(e), e = De(e), e = Oe(e, t), e = ke(e), e = Ae(e), e = je(e, t), e = f(e, t), e = Ce(e), e = we(e), e;
}
//#endregion
//#region src/markers.js
var m = {
	apos: "",
	singlePrime: "",
	doublePrime: "",
	osq: "",
	csq: "",
	odq: "",
	cdq: "",
	odqUnpaired: "",
	cdqUnpaired: "",
	enDash: "",
	mla: ""
}, h = 57856, g = 63743, _ = 5888;
function v(e) {
	let t = h + e;
	if (t > g) throw Error(`Exception index ${e} exceeds PUA limit (max ${_}). Text contains too many exceptions (emails/URLs/filenames). Consider processing the text in smaller chunks.`);
	return String.fromCharCode(t);
}
//#endregion
//#region src/modules/punctuation/dash.js
function y(t, n) {
	return t.replace(RegExp(`([\\p{L}\\d])([${e.spaces}]*[${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*|[${e.spaces}]+[${e.hyphen}]{1,3}[${e.spaces}]+)([\\p{L}\\d])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$3`);
}
function b(t, n) {
	return t.replace(RegExp(`([\\p{L}])([${e.spaces}]?)([${e.hyphen}${e.enDash}${e.emDash}]{1,3})([${e.spaces}]?)([${e.sentencePunctuation}\\n\\r])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}$5`);
}
function x(t, n) {
	return t = t.replace(RegExp(`([${e.openingBrackets}])[${e.spaces}]*([${e.hyphen}${e.enDash}${e.emDash}]+)[${e.spaces}]*([${e.closingBrackets}])`, "gu"), "$1$2$3"), t = t.replace(RegExp(`([\\p{L}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([${e.openingBrackets}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([${e.closingBrackets}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([\\p{L}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([\\p{L}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([${e.closingBrackets}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([${e.openingBrackets}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([\\p{L}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([${e.closingBrackets}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]*([${e.openingBrackets}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t;
}
function S(t) {
	return t = a(t, RegExp(`(\\d)([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]?)(\\d)`, "gu"), `$1${m.enDash}$3`), t.replace(RegExp(`${m.enDash}`, "g"), e.enDash);
}
function Me(t) {
	return t.replace(RegExp(`([${e.percent}${e.permille}${e.permyriad}])([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]?)(\\d)`, "gu"), `$1${e.enDash}$3`);
}
function Ne(t, n) {
	return t.replace(RegExp(`(\\d)(${n.ordinalIndicator})([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]?)(\\d)(${n.ordinalIndicator})`, "giu"), `$1$2${e.enDash}$4$5`);
}
function Pe(e, t) {
	return e = y(e, t), e = b(e, t), e = x(e, t), e = S(e), e = Me(e), e = Ne(e, t), e;
}
//#endregion
//#region src/modules/punctuation/quotes/scanner.js
var Fe = "double", Ie = "single", Le = `(?:${e.doubleQuoteAdepts})|(?:${e.singleQuoteAdepts})`, Re = RegExp(`^(?:${e.doubleQuoteAdepts})$`, "u"), ze = {
	[m.singlePrime]: Ie,
	[m.doublePrime]: Fe
}, Be = `${Le}|[${m.singlePrime}${m.doublePrime}]`;
function Ve(e, t) {
	let n = new RegExp(t, "gu"), r = [], i = 0, a = 0;
	for (let t of e.matchAll(n)) {
		let n = t.index, o = t[0];
		for (let t = a; t < n; t++) {
			let n = e[t];
			n === "\r" ? (i++, e[t + 1] === "\n" && t++) : (n === "\n" || n === "\u2028" || n === "\u2029") && i++;
		}
		let s = n + o.length, c = ze[o];
		r.push({
			index: n,
			raw: o,
			end: s,
			kind: c ?? (Re.test(o) ? "double" : "single"),
			line: i,
			before: n > 0 ? e[n - 1] : "",
			after: s < e.length ? e[s] : "",
			...c && { prime: !0 }
		}), a = s;
	}
	return r;
}
function He(e, t, n) {
	let r = "", i = 0;
	return t.forEach((t, a) => {
		let o = n[a];
		o != null && (r += e.slice(i, t.index) + o, i = t.end);
	}), r + e.slice(i);
}
//#endregion
//#region src/modules/punctuation/quotes/shapes.js
var C = "\"„“”«»‹›", w = `\\s${e.openingBrackets}${C}${e.enDash}${e.emDash}`, T = `\\${e.hyphen},`, E = "\\p{L}\\d", D = `\\p{L}${e.sentencePunctuation}${e.ellipsis}`, O = `\\s${e.sentencePunctuation}${e.closingBrackets}`, k = (e) => `(?:^|[${w}]|[${T}](?=(?:${e})[${E}]))`, Ue = `(?=[^${O}])`, We = `\\p{L}${e.ellipsis}${e.openingBrackets}`, Ge = RegExp(`[${w}]`, "u"), Ke = RegExp(`[${T}]`, "u"), qe = RegExp(`[${C}]`, "u"), Je = RegExp(`[${E}]`, "u"), Ye = RegExp(`[${D}]`, "u"), Xe = RegExp(`[${We}]`, "u"), Ze = /\s/u, Qe = RegExp(`[${O}]`, "u"), A = (e) => !!e && Je.test(e), j = (e) => !!e && !Ze.test(e), M = (e, t) => !e || Ge.test(e) || Ke.test(e) && A(t), $e = (e) => !!e && !Qe.test(e), N = (e, t) => $e(t) && M(e, t), P = (e, t) => !N(e, t) && j(e) && !A(t), F = (e, t) => !qe.test(e ?? "") && N(e, t), et = (e, t) => !F(e, t) && j(e) && !A(t), tt = (e, t) => !!t && Xe.test(t) && M(e, t), nt = (e) => A(e), rt = (e) => !!e && Ye.test(e), I = "open", L = "close", R = "unpaired", z = (e) => F(e.before, e.after), it = (e) => et(e.before, e.after), at = (e) => e.kind !== "single" && A(e.after) && !A(e.before);
function ot(e) {
	let t = e.map(() => !1);
	for (let n = e.length - 2; n >= 0; n--) {
		let r = e[n + 1];
		r.line === e[n].line && (t[n] = t[n + 1] || r.kind !== "single" && it(r));
	}
	return t;
}
function st(e, t = []) {
	let n = new Set(t.flat()), r = [];
	e.forEach((e, t) => {
		!e.prime && !n.has(t) && r.push(t);
	});
	let i = ct(r.map((t) => e[t])), a = e.map(() => ({
		role: R,
		depth: null
	}));
	r.forEach((e, t) => a[e] = i.results[t]), t.forEach(([e, t]) => {
		a[e] = {
			role: I,
			depth: null
		}, a[t] = {
			role: L,
			depth: null
		};
	});
	let o = new Set([...i.abandoned].map((e) => r[e]));
	return ut(e, a), dt(e, a, o), a;
}
function ct(e) {
	let t = e.map(() => ({
		role: R,
		depth: null
	})), n = [], r = ot(e), i = /* @__PURE__ */ new Set();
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
		if ((a.kind === "single" ? !z(a) : !(z(a) && r[o])) || (s = -1), s >= 0 && s < n.length - 1 && c && A(a.after) && (s = -1), s >= 0) {
			t[n[s]] = {
				role: I,
				depth: null
			}, t[o] = {
				role: L,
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
var B = ({ kind: e, before: t, after: n }) => e === "single" ? tt(t, n) : nt(n), lt = ({ kind: e, before: t, after: n }) => e === "single" ? P(t, n) : !B({
	kind: e,
	after: n
}) && rt(t);
function ut(e, t) {
	let n = (n, r, i) => !e[n].prime && t[n].role === "unpaired" && e[n].kind === r && i(e[n]), r = (n, r) => e[n].prime && t[n].role === "unpaired" && e[n].kind === r, i = (n, r) => {
		for (let i = 0; i < e.length; i++) {
			if (!n(i)) continue;
			let { kind: a, line: o } = e[i], s = i + 1;
			for (; s < e.length && e[s].line === o && !r(s, a);) s++;
			s === e.length || e[s].line !== o || V(t, i, s) && (t[i] = {
				role: I,
				depth: null
			}, t[s] = {
				role: L,
				depth: null
			}, i = s);
		}
	};
	i((t) => n(t, e[t].kind, B), (e, t) => r(e, t)), i((t) => r(t, e[t].kind), (e, t) => n(e, t, lt));
}
function V(e, t, n) {
	let r = 0;
	for (let i = t + 1; i < n; i++) if (e[i].role === "open") r++;
	else if (e[i].role === "close" && --r < 0) return !1;
	return r === 0;
}
function dt(e, t, n) {
	let r = 0, i = 0, a = null;
	t.forEach((t, o) => {
		let s = e[o];
		s.line !== a && (a = s.line, i = 0), t.role === "open" ? t.depth = i + r++ : t.role === "close" ? t.depth = i + --r : r === 0 && !s.prime && at(s) && !n.has(o) && i++;
	});
}
//#endregion
//#region src/modules/punctuation/quotes/shared.js
function H(t, n) {
	return t.replace(RegExp(`(${n.open})((?:[^${e.spaces}${n.close}]|(?<=[\\d\\p{L}])${n.close}(?=\\p{L}))+?)([^${e.romanNumerals}${e.sentencePunctuation}])([${e.sentencePunctuation}]{1,})(${n.close})`, "gu"), (e, t, n, r, i, a) => i.length === 1 && /[.,;:]/.test(i) ? t + n + r + a + i : e);
}
function U(t, n, r) {
	let i = r !== void 0;
	return t = t.replace(RegExp(`(${n.open})((?:(?!${n.open}).)+)([${e.spaces}])([^${e.romanNumerals}${n.open}]{2,})(${n.close})([${e.sentencePunctuation}${e.ellipsis}])` + (i ? `([^${r}])` : ""), "g"), "$1$2$3$4$6$5" + (i ? "$7" : "")), t = t.replace(RegExp(`([:;])(${n.close})`, "g"), "$2$1"), i && (t = t.replace(RegExp(`([${e.terminalPunctuation}${e.ellipsis}])(${n.close})(${r})`, "g"), "$2$1$3")), t;
}
function W(e, t) {
	return t.reduce((e, { pattern: t, replacement: n }) => e.replace(new RegExp(t, "gu"), n), e);
}
function G(t, n) {
	return t.replace(RegExp(`([${e.spaces}])(${n})`, "g"), "$2");
}
function ft(t, n) {
	return t.replace(RegExp(`(${n})([${e.spaces}])`, "g"), "$1");
}
//#endregion
//#region src/modules/punctuation/single-quotes.js
function pt(t) {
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
		t = t.replace(RegExp(`(${n[0]})([${e.spaces}]?)(${e.singleQuoteAdepts})(n)(${e.singleQuoteAdepts})([${e.spaces}]?)(${n[1]})`, "gi"), `$1${e.nbsp}${m.apos}$4${m.apos}${e.nbsp}$7`);
	}), t;
}
function mt(t) {
	return t.replace(RegExp(`(${e.singleQuoteAdepts})(cause|em|mid|midst|mongst|prentice|round|sblood|ssdeath|sfoot|sheart|shun|slid|slife|slight|snails|strewth|til|tis|twas|tween|twere|twill|twixt|twould)(?!\\p{L})`, "giu"), `${m.apos}$2`);
}
function ht(e) {
	return e.split("\n").map(gt).join("\n");
}
var K = e.singleQuoteAdepts.split("|");
function q(e, t) {
	let n = e[t - 1], r = e[t + 1], i = N(n, r), a = P(n, r);
	return {
		index: t,
		opening: i,
		closing: a,
		afterIn: a && /\p{L}in$/iu.test(e.slice(0, t))
	};
}
function gt(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) K.includes(e[n]) && t.push(q(e, n));
	let n = /* @__PURE__ */ new Set(), r = !1;
	return t.forEach((e, i) => {
		if (e.opening) r = !0;
		else if (e.closing && !e.afterIn) r = !1;
		else if (e.afterIn) {
			let a = t.slice(i + 1).find((e) => e.opening || e.closing);
			r && !(a != null && a.closing) ? r = !1 : n.add(e.index);
		}
	}), e.split("").map((e, t) => n.has(t) ? m.apos : e).join("");
}
function _t(t) {
	let n = RegExp(`(?<=\\p{L})(${e.singleQuoteAdepts})(\\p{L}+)(${e.singleQuoteAdepts})(?![\\d\\p{L}])`, "gu");
	return t.split("\n").map((e) => e.replace(n, (t, n, r, i, a) => vt.test(r) || yt(e, a) ? t : ` ${n}${r}${i}`)).join("\n");
}
var vt = /^(?:t|s|d|m|ll|re|ve)$/iu;
function yt(e, t) {
	let n = !1;
	for (let r = 0; r < t; r++) {
		if (!K.includes(e[r])) continue;
		let { opening: t, closing: i } = q(e, r);
		t ? n = !0 : i && (n = !1);
	}
	return n;
}
function bt(t) {
	return t.replace(RegExp(`((?!${e.modifierLetterApostrophe})[\\d\\p{L}])(${e.singleQuoteAdepts})+((?!${e.modifierLetterApostrophe})[\\p{L}])`, "gu"), `$1${m.apos}$3`);
}
function xt(t) {
	return t = t.replace(RegExp(`(?<![^\\s(])(${e.singleQuoteAdepts})(\\d0s)`, "gu"), `${m.apos}$2`), t.replace(RegExp(`([A-Z][0-9])([${e.spaces}])(${e.singleQuoteAdepts})([\\d]{2})`, "gu"), `$1$2${m.apos}$4`);
}
function St(e) {
	return e.replace(/* @__PURE__ */ RegExp("(?<!ʼ)(?<=\\p{L})ʼ(?!ʼ)", "gu"), m.mla);
}
var Ct = K.join(""), wt = `(?<!${k(`${e.singleQuoteAdepts}|,`)}(?:${e.singleQuoteAdepts}|,)[^${e.spaces}${Ct}]*)`, J = "['‘’‛′]";
function Tt(t) {
	return t.replace(RegExp(`${wt}(\\d)(?:( )(?!${J}[\\p{L}${e.openingBrackets}])|())${J}`, "gu"), `$1$2${m.singlePrime}`);
}
function Et(t) {
	return t.replace(RegExp(`(${e.singleQuoteAdepts})`, "g"), `${m.apos}`);
}
function Dt(t) {
	return G(t, e.singlePrime);
}
function Ot(t, n) {
	return W(t, [
		{
			pattern: m.singlePrime,
			replacement: e.singlePrime
		},
		{
			pattern: m.apos,
			replacement: e.apostrophe
		},
		{
			pattern: m.mla,
			replacement: e.modifierLetterApostrophe
		},
		{
			pattern: m.osq,
			replacement: n.openingSingleQuote
		},
		{
			pattern: m.csq,
			replacement: n.closingSingleQuote
		}
	]);
}
//#endregion
//#region src/modules/punctuation/double-quotes.js
function kt(t) {
	return t.replace(RegExp(`([^${e.romanNumerals}])([${e.sentencePunctuation}])([${e.sentencePausePunctuation}])(${e.doubleQuoteAdepts}|${e.singleQuoteAdepts})`, "g"), "$1$2$4");
}
function At(t) {
	let n = `${e.doubleQuoteAdepts}|${e.singleQuoteAdepts}`, r = RegExp(`^(?:${n})`);
	return t.replace(RegExp(`([^${e.romanNumerals}])([${e.sentencePunctuation}])(${n})([${e.sentencePunctuation}])`, "g"), (e, t, n, i, a, o, s) => {
		let c = r.test(s.slice(o + e.length)), l = /[!?]/.test(n) && c;
		return t + n + i + (l ? a : "");
	});
}
function jt(t) {
	return t = t.replace(RegExp(`(${k(e.doubleQuoteAdepts)})(${e.doubleQuoteAdepts})(${Ue}(?:(?!${e.doubleQuoteAdepts}).)*?[${e.spaces}](?:(?!${e.doubleQuoteAdepts}).)*?)(\\d+)(${e.doubleQuoteAdepts})([${e.terminalPunctuation}${e.ellipsis}])`, "gu"), "$1$2$3$4$6$5"), t = t.replace(RegExp(`(\\b\\d{1,3})(?:([${e.spaces}])(?!(?:${e.doubleQuoteAdepts})[${e.openingBrackets}])|())(${e.doubleQuoteAdepts})([^\\p{L}]|\\B)`, "gu"), `\$1\$2\$3${m.doublePrime}$5`), t;
}
function Mt(t) {
	return t.replace(RegExp(`(${e.doubleQuoteAdepts})([${E}])`, "gu"), `${m.odqUnpaired}$2`);
}
function Nt(t) {
	return t.replace(RegExp(`([${D}])(${e.doubleQuoteAdepts})`, "gu"), `$1${m.cdqUnpaired}`);
}
function Pt(t) {
	return t.replace(RegExp(`([${e.spaces}])(${e.doubleQuoteAdepts})([${e.spaces}])`, "gu"), "$1");
}
function Ft(t, n) {
	return W(t, [
		{
			pattern: m.doublePrime,
			replacement: e.doublePrime
		},
		{
			pattern: `[${m.odq}${m.odqUnpaired}]`,
			replacement: n.openingDoubleQuote
		},
		{
			pattern: `[${m.cdq}${m.cdqUnpaired}]`,
			replacement: n.closingDoubleQuote
		}
	]);
}
function It(t, n) {
	return t = ft(t, n.openingDoubleQuote), t = G(t, n.closingDoubleQuote), t = G(t, e.doublePrime), t;
}
function Lt(t, n) {
	return t = t.replace(RegExp(`([${e.sentencePunctuation}\\p{L}])([${n.openingDoubleQuote}])`, "gu"), "$1 $2"), t = s(t, n), t;
}
function Rt(e, t) {
	return e.replace(RegExp(`([${t.closingDoubleQuote}])([\\p{L}])`, "gu"), "$1 $2");
}
function zt(t, n) {
	let r = `${e.hyphen}${e.enDash}${e.emDash}`;
	return t = t.replace(RegExp(`([\\p{L}])[${n.directSpeechIntroAdepts}]?[${e.spaces}]*[${r}][${e.spaces}]*([${n.openingDoubleQuote}].+?[${n.closingDoubleQuote}])`, "gu"), `$1${n.directSpeechIntro} $2`), t = t.replace(RegExp(`([\\p{L}])[${n.directSpeechIntroAdepts}][${e.spaces}]*([${n.openingDoubleQuote}].+?[${n.closingDoubleQuote}])`, "gu"), `$1${n.directSpeechIntro} $2`), t = t.replace(RegExp(`([${n.openingDoubleQuote}].+?[${n.closingDoubleQuote}])[${e.spaces}]*[${r}][${e.spaces}]*([\\p{L}])`, "gu"), "$1 $2"), t = t.replace(RegExp(`^[${e.spaces}]*[${r}][${e.spaces}]*([${n.openingDoubleQuote}].+?[${n.closingDoubleQuote}])`, "gm"), "$1"), t = t.replace(RegExp(`([${e.terminalPunctuation}${e.ellipsis}])[${e.spaces}]+[${r}][${e.spaces}]*([${n.openingDoubleQuote}].+?[${n.closingDoubleQuote}])`, "g"), "$1 $2"), t;
}
//#endregion
//#region src/modules/punctuation/quotes.js
function Bt(e) {
	let t = Ve(e, Be), n = st(t, Ht(e, t)), r = 0, i = [...t];
	return He(e, i, n.map(({ role: e, depth: n }, a) => {
		let o = n % 2 == 0;
		if (e === "open") return r++, o ? m.odq : m.osq;
		if (e === "close") return r--, o ? m.cdq : m.csq;
		let s = t[a];
		return r === 0 || s.kind !== "double" || s.prime ? null : /^,+$/.test(s.raw) ? "," : (/\s/u.test(s.before) && /\s/u.test(s.after) && (i[a] = {
			...s,
			end: s.end + 1
		}), "");
	}));
}
var Vt = /^[-+−±]?\d+(?:[.,]\d+)?$/u;
function Ht(e, t) {
	let n = [];
	for (let r = 0; r < t.length - 1; r++) {
		let i = t[r], a = t[r + 1];
		i.kind === "double" && !i.prime && a.kind === "double" && a.prime && Vt.test(e.slice(i.end, a.index)) && (n.push([r, r + 1]), r++);
	}
	return n;
}
function Ut(e, t) {
	let n = {
		open: t.openingDoubleQuote,
		close: t.closingDoubleQuote
	}, r = {
		open: t.openingSingleQuote,
		close: t.closingSingleQuote
	};
	return e = kt(e), e = At(e), e = pt(e), e = St(e), e = mt(e), e = _t(e), e = bt(e), e = xt(e), e = ht(e), e = jt(e), e = Tt(e), e = Bt(e), e = Mt(e), e = Nt(e), e = Pt(e), e = Et(e), e = Ft(e, t), e = Ot(e, t), e = H(e, r), e = U(e, r, n.close), e = Dt(e), e = It(e, t), e = Lt(e, t), e = Rt(e, t), e = zt(e, t), e = H(e, n), e = U(e, n), e;
}
//#endregion
//#region src/modules/symbols/multiplication-sign.js
function Wt(t) {
	return a(t, RegExp(`([\\d]+)([${e.spaces}]?[\\p{Ll}${e.singlePrime}${e.doublePrime}]*)([${e.spaces}][x][${e.spaces}])([\\d]+)([${e.spaces}]?[\\p{Ll}${e.singlePrime}${e.doublePrime}]*)`, "giu"), `$1$2${e.nbsp}${e.multiplicationSign}${e.nbsp}$4$5`);
}
function Gt(t) {
	return a(t, RegExp(`([\\p{L}]+)([${e.spaces}][x][${e.spaces}])([\\p{L}]+)`, "gu"), `$1${e.nbsp}${e.multiplicationSign}${e.nbsp}$3`);
}
function Kt(t) {
	return t.replace(RegExp(`([\\d])([${e.spaces}]?)([x×])([${e.spaces}])([\\p{Ll}]+)`, "giu"), function(t, n, r, i, a, o) {
		return r == "" ? `${n}${r}${e.multiplicationSign}${e.nbsp}${o}` : `${n}${e.nbsp}${e.multiplicationSign}${e.nbsp}${o}`;
	});
}
function qt(t) {
	return t.replace(RegExp(`([\\d]+)([${e.singlePrime}${e.doublePrime}])?([x|×])([\\d]+)([${e.singlePrime}${e.doublePrime}])?`, "giu"), `$1$2${e.nbsp}${e.multiplicationSign}${e.nbsp}$4$5`);
}
function Jt(e) {
	return e = Wt(e), e = Gt(e), e = Kt(e), e = qt(e), e;
}
//#endregion
//#region src/modules/symbols/symbol-utils.js
function Y(e, t, n) {
	return e = ve(e, t), e = ae(e, t, n), e = oe(e, t, n), e;
}
//#endregion
//#region src/modules/symbols/section-sign.js
function Yt(t, n) {
	return t = Y(t, e.sectionSign, n.spaceAfter.sectionSign), t = Y(t, e.paragraphSign, n.spaceAfter.paragraphSign), t;
}
//#endregion
//#region src/modules/symbols/copyrights.js
function X(t, n, r) {
	return t.replace(RegExp(`(\\(${n}\\))([${e.spaces}]*)(\\d)`, "gi"), `${r}$2$3`);
}
function Xt(t, n) {
	return t = X(t, "c", e.copyright), t = Y(t, e.copyright, n.spaceAfter.copyright), t = X(t, "p", e.soundRecordingCopyright), t = Y(t, e.soundRecordingCopyright, n.spaceAfter.soundRecordingCopyright), t;
}
//#endregion
//#region src/modules/symbols/numero-sign.js
function Zt(t, n) {
	return t = Y(t, e.numeroSign, n.spaceAfter.numeroSign), t;
}
//#endregion
//#region src/modules/symbols/plus-minus.js
function Qt(t) {
	return t.replace(RegExp("(\\+\\-)|(\\-\\+)", "g"), e.plusMinus);
}
//#endregion
//#region src/modules/symbols/marks.js
function Z(t, n, r) {
	return t.replace(RegExp(`([^0-9]|^)([${e.spaces}]*)(\\(${n}\\)|${r})`, "gi"), `$1${r}`);
}
function $t(t) {
	return t = Z(t, "r", e.registeredTrademark), t = Z(t, "sm", e.serviceMark), t = Z(t, "tm", e.trademark), t;
}
//#endregion
//#region src/modules/symbols/exponents.js
function Q(t, n, r) {
	return t.replace(RegExp(`([${e.spaces}${e.slash}])(m|dam|hm|km|Mm|Gm|Tm|Pm|Em|Zm|Ym|m|dm|cm|mm|µm|nm|pm|fm|am|zm|ym)(${n})`, "g"), `$1$2${r}`);
}
function en(e) {
	return Q(e, "2", "²");
}
function tn(e) {
	return Q(e, "3", "³");
}
function nn(e) {
	return e = en(e), e = tn(e), e;
}
//#endregion
//#region src/modules/symbols/number-sign.js
function rn(t) {
	return t.replace(RegExp(`([${e.spaces}]+)(${e.numberSign})([${e.spaces}]+)(\\d)`, "g"), "$1$2$4");
}
function an(e) {
	return e = rn(e), e;
}
//#endregion
//#region src/modules/words/abbreviations.js
function on(t, n) {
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
function sn(t, n) {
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
function cn(t, n) {
	let r = [];
	for (let t = 0; t < n.singleWordAbbreviations.length; t++) r[t] = `(${n.singleWordAbbreviations[t]})(\\.)([${e.spaces}]?)`;
	let i = `([^\\p{L}${e.enDash}${e.emDash}${e.nbsp}\\.]|^)`;
	for (let n = 0; n < r.length; n++) t = t.replace(RegExp(`${i}${r[n]}([\\p{L}\\d]+)([^\\.]|\$)`, "giu"), `$1$2$3${e.nbsp}$5$6`);
	let a = `([\\p{L}\\d])([${e.spaces}])`, o = `([^${e.spaces}\\p{L}\\d]|$)`;
	for (let n = 0; n < r.length; n++) t = t.replace(RegExp(`${a}${r[n]}${o}`, "giu"), `$1${e.nbsp}$3$4$5$6`);
	return t;
}
function ln(e, t) {
	return e = on(e, t), e = sn(e, t), e = cn(e, t), e;
}
//#endregion
//#region src/modules/words/case.js
function un(e) {
	return e = e.replace(/* @__PURE__ */ RegExp("([^\\p{L}]|^)([\\p{Lu}]{2})([\\p{Ll}]{2,})", "gu"), function(e, t, n, r) {
		return `${t}${n.substring(0, 1)}${n.substring(1).toLowerCase()}${r}`;
	}), e.replace(/* @__PURE__ */ RegExp("(\\b)(?!iOS)([\\p{Ll}])([\\p{Lu}]{2,})", "gu"), function(e, t, n, r) {
		return `${t}${n.toUpperCase()}${r.toLowerCase()}`;
	});
}
//#endregion
//#region src/modules/words/pub-id.js
function dn(t) {
	return t.replace(RegExp(`(issn)(:?)([${e.spaces}]?)(\\d{4})([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)(\\d{4})`, "gi"), `ISSN$2${e.nbsp}$4-$6`);
}
function fn(t) {
	let n = `([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)`;
	return t.replace(RegExp(`(isbn)(:?)([${e.spaces}]?)(\\d+)` + n + "(\\d+)" + n + "(\\d+)" + n + "(X|\\d+)", "gi"), `ISBN$2${e.nbsp}$4-$6-$8-$10`);
}
function pn(t) {
	let n = `([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)`;
	return t.replace(RegExp(`(isbn)(:?)([${e.spaces}]?)(\\d+)` + n + "(\\d+)" + n + "(\\d+)" + n + "(\\d+)" + n + "(X|\\d+)", "gi"), `ISBN$2${e.nbsp}$4-$6-$8-$10-$12`);
}
function mn(t) {
	let n = `([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)`;
	return t.replace(RegExp("(\\d+)" + n + "(\\d+)" + n + "(\\d+)" + n + "(\\d+)" + n + "(X|\\d+?)", "g"), "$1-$3-$5-$7-$9");
}
function hn(e) {
	return e = dn(e), e = fn(e), e = pn(e), e = mn(e), e;
}
//#endregion
//#region src/modules/words/exceptions.js
function gn(t) {
	let n = [];
	return $(t, e.emailPattern, n), $(t, e.urlPattern, n), $(t, e.filenamePattern, n), {
		processedText: _n(t, n),
		exceptions: n
	};
}
function $(e, t, n) {
	let r = new RegExp(t, "gi"), i = e.match(r);
	return i && i.forEach((e) => n.push(e)), n;
}
function _n(e, t) {
	return t.reduce((e, t, n) => {
		let r = v(n);
		return e.replace(t, r);
	}, e);
}
function vn(e, t) {
	return t.reduce((e, t, n) => {
		let r = v(n), i = new RegExp(r, "g");
		return e.replace(i, t);
	}, e);
}
//#endregion
//#region src/typopo.js
function yn(e, t, n) {
	t = t === void 0 ? "en-us" : t;
	let a = new r(t);
	n = n === void 0 ? { removeLines: !0 } : n;
	let { processedText: o, exceptions: s } = gn(e);
	return e = o, n.removeLines && (e = i(e)), e = p(e, a), e = ye(e, a), e = xe(e), e = Pe(e, a), e = Ut(e, a), e = Jt(e), e = Yt(e, a), e = Xt(e, a), e = Zt(e, a), e = Qt(e), e = $t(e), e = nn(e), e = an(e), e = un(e), e = hn(e), e = ln(e, a), e = se(e, a), e = vn(e, s), e;
}
//#endregion
export { yn as fixTypos };
