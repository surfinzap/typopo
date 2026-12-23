/*!
 * Typopo v3.2.0 (https://typopo.org)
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
}, n = "en-us";
Object.keys(t);
var r = class {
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
// src/utils/regex-overlap.js
function i(e, t, n) {
	let r = 0, i = e, a = "";
	for (; i !== a && r < 50;) a = i, i = i.replace(t, n), r++;
	return i;
}
// src/markers.js
var a = {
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
}, o = 57856, s = 63743, c = 5888;
function l(e) {
	let t = o + e;
	if (t > s) throw Error(`Exception index ${e} exceeds PUA limit (max ${c}). Text contains too many exceptions (emails/URLs/filenames). Consider processing the text in smaller chunks.`);
	return String.fromCharCode(t);
}
function u(t, n) {
	return t = i(t, RegExp(`(^|[${e.space}]|[^\\p{L}\\d${e.apostrophe}${a.apos}${e.plus}${e.minus}${e.hyphen}])([\\p{Ll}])([${e.space}])`, "gu"), `$1$2${e.nbsp}`), t = t.replace(RegExp(`(^|[${e.sentencePunctuation}${e.ellipsis}${e.copyright}${e.registeredTrademark}${e.soundRecordingCopyright}])([${e.spaces}]?)([\\p{Lu}])([${e.spaces}])`, "gu"), `$1$2$3${e.nbsp}`), n.ID == "en-us" && (t = t.replace(RegExp(`(^|[${e.spaces}])(I)([${e.spaces}])`, "g"), `$1$2${e.nbsp}`)), t;
}
function ee(t, n) {
	let r = `(\\b[\\p{Lu}][\\p{Ll}]+?)([${e.spaces}])([${e.romanNumerals}]+\\b)(${n.romanOrdinalIndicator})([${e.nbsp}]?)`, i = new RegExp(r, "gu");
	return t.replace(i, function(t, n, r, i, a, o) {
		let s = i.startsWith("M") || i.startsWith("D") || i.startsWith("C"), c = i === "I", l = o === e.nbsp;
		return s ? n + e.space + i + a + o : c ? n + e.space + i + a + (l ? o : "") : n + e.nbsp + i + a + (l ? e.space : "");
	});
}
function te(t, n) {
	let r = `([^${e.sentencePunctuation}${e.ellipsis}${e.closingBrackets}${n.closingOuterQuote}${n.closingInnerQuote}${e.apostrophe}${e.multiplicationSign}${e.emDash}${e.enDash}])([${e.spaces}])([\\p{Lu}])([${e.spaces}]|\\.$|$)`, i = new RegExp(r, "gu");
	return t.replace(i, function(t, r, i, a, o) {
		return n.ID === "en-us" && a === "I" ? t : n.ID === "en-us" ? r + e.nbsp + a + o : a === "I" && o && e.spaces.includes(o) ? r + e.nbsp + a + e.space : r + e.nbsp + a + o;
	});
}
function ne(t, n) {
	return t = function(t) {
		return i(t, RegExp(`([\\p{L}]{2,})([${e.nbsp}${e.narrowNbsp}])([\\p{L}]{2,})`, "gu"), "$1 $3");
	}(t), t = u(t, n), t = t.replace(RegExp(`([${e.spaces}])(${e.ampersand})([${e.spaces}])`, "g"), ` $2${e.nbsp}`), t = t.replace(RegExp(`([^${e.nbsp}\\d]|^)(\\d{1,2})([${e.spaces}])([\\p{L}])`, "gu"), `$1$2${e.nbsp}$4`), t = function(t, n) {
		return t.replace(RegExp(`([^${e.nbsp}\\d_%\\-]|^)(\\d{1,2})(${n.ordinalIndicator})([${e.spaces}]?)([\\p{L}])`, "gu"), `$1$2$3${e.nbsp}$5`);
	}(t, n), t = function(t, n) {
		return t.replace(RegExp(`(\\d{1,2})(\\.)([${e.spaces}]?)(\\d{1,2})(\\.)([${e.spaces}]?)(\\d{4})`, "g"), `$1$2${n.ordinalDate.firstSpace}$4$5${n.ordinalDate.secondSpace}$7`);
	}(t, n), t = function(t, n) {
		return n.romanOrdinalIndicator == "" ? t : t.replace(RegExp(`(\\b[\\p{Lu}][\\p{L}]?${n.romanOrdinalIndicator}[${e.spaces}]?)?(\\b)([${e.romanNumerals}]+)(${n.romanOrdinalIndicator})([${e.spaces}]?)([\\p{L}\\d])`, "gu"), function(t, n, r, i, a, o, s) {
			return n ? t : `${r}${i}${a}${e.nbsp}${s}`;
		});
	}(t, n), t = te(t, n), t = ee(t, n), t = function(t, n) {
		return t.replace(RegExp(`(\\d)([${e.spaces}])([${e.percent}${e.permille}${e.permyriad}])`, "gu"), `$1${n.spaceBefore.percent}$3`);
	}(t, n);
}
function re(t, n) {
	return t = t.replace(RegExp(`(\\S)([${e.spaces}]{2,})(\\S)`, "g"), "$1 $3"), t = t.split(/\r?\n/).map((e) => e.replace(/^\s+/, "")).join("\n"), t = t.split(/\r?\n/).map((e) => e.replace(/\s+$/, "")).join("\n"), t = t.replace(RegExp(`([${e.spaces}])([${e.sentencePausePunctuation}])([^\\-\\)]|$)`, "g"), "$2$3"), t = t.replace(RegExp(`([^${e.openingBrackets}])([${e.spaces}])([${e.terminalPunctuation}${e.closingBrackets}${e.degree}])(?!(?<=\\.)(?:[\\p{Ll}]+|[\\p{Lu}]{2,})(?![\\p{L}]))`, "gu"), "$1$3"), t = function(t, n) {
		return t.replace(RegExp(`(\\d)([${e.spaces}]?)(${n.ordinalIndicator})([${e.spaces}]|\\b)`, "g"), "$1$3$4");
	}(t, n), t = t.replace(RegExp(`([${e.openingBrackets}])([${e.spaces}])([^${e.closingBrackets}])`, "g"), "$1$3"), t = t.replace(RegExp(`([\\p{L}])([${e.openingBrackets}])([\\p{L}${e.ellipsis}])([\\p{L}${e.ellipsis}${e.closingBrackets}])`, "gu"), function(t, n, r, i, a) {
		return i == "s" | i == "S" | i + a == "es" | i + a == "ES" ? `${n}${r}${i}${a}` : `${n}${e.space}${r}${i}${a}`;
	}), t = t.replace(RegExp(`([\\p{L}]{2,}|[${e.ellipsis}])([${e.terminalPunctuation}])([\\p{Lu}])`, "gu"), "$1$2 $3"), t = t.replace(RegExp(`(?<!(?:^|[^\\p{L}\\p{N}])[${e.openingBrackets}][\\p{L}]+)([${e.closingBrackets}])([\\p{L}])`, "gmu"), "$1 $2"), t = t.replace(RegExp(`([\\p{L}]{2,}|[${e.ellipsis}])([${e.sentencePausePunctuation}])([\\p{L}])`, "gu"), "$1$2 $3");
}
function ie(t, n) {
	return t = t.replace(RegExp(`[${e.ellipsis}\\.]{3,}`, "g"), e.ellipsis), t = t.replace(RegExp(`(,)([${e.spaces}]?)(${e.ellipsis})([${e.spaces}]?)(,)`, "g"), `$1 ${e.ellipsis}$5`), t = t.replace(RegExp(`(,)([${e.spaces}]?)(${e.ellipsis})([${e.spaces}]?)(\\B|[${e.closingBrackets}])([^,]|$)`, "g"), "$1$3$5$6"), t = t.replace(RegExp(`(^${e.ellipsis})([${e.spaces}])([\\p{L}])`, "gmu"), "$1$3"), t = function(t, n) {
		return t.replace(RegExp(`([^${n.terminalQuotes}])([${e.sentencePunctuation}])([${e.spaces}]?)([${e.ellipsis}])([${e.spaces}]?)([\\p{Ll}])`, "gu"), "$1$2 $4$6");
	}(t, n), t = t.replace(RegExp(`([\\p{Ll}])([${e.spaces}])([${e.ellipsis}])([${e.spaces}]?)([\\p{Lu}])`, "gu"), "$1$3 $5"), t = t.replace(RegExp(`([\\p{L}])([${e.ellipsis}])([\\p{L}])`, "gu"), "$1$2 $3"), t = function(t, n) {
		return t.replace(RegExp(`([${e.sentencePunctuation}${n.terminalQuotes}])([${e.spaces}]?)(${e.ellipsis})([${e.spaces}]?)([\\p{Lu}])`, "gu"), "$1 $3 $5");
	}(t, n), t = function(t, n) {
		return t.replace(RegExp(`([\\p{Ll}])([${e.spaces}])+([${e.ellipsis}][${n.closingOuterQuote}${n.closingInnerQuote}]?$)`, "gmu"), "$1$3");
	}(t, n), t = t.replace(RegExp(`\\.${e.ellipsis}|${e.ellipsis}{2,}|${e.ellipsis}\\.`, "g"), e.ellipsis), t = t.replace(RegExp(`[${e.spaces}]\\.{2}[${e.spaces}]`, "g"), `${e.space}${e.ellipsis}${e.space}`);
}
function ae(t, n) {
	return t = t.replace(RegExp(`([${e.openingBrackets}])[${e.spaces}]*([${e.hyphen}${e.enDash}${e.emDash}]+)[${e.spaces}]*([${e.closingBrackets}])`, "gu"), "$1$2$3"), t = t.replace(RegExp(`([\\p{L}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([${e.openingBrackets}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([${e.closingBrackets}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([\\p{L}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([\\p{L}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([${e.closingBrackets}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([${e.openingBrackets}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*([\\p{L}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`), t = t.replace(RegExp(`([${e.closingBrackets}])[${e.spaces}]*[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]*([${e.openingBrackets}])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$2`);
}
function oe(t, n) {
	return t = function(t, n) {
		return t.replace(RegExp(`([\\p{L}\\d])([${e.spaces}]*[${e.enDash}${e.emDash}]{1,3}[${e.spaces}]*|[${e.spaces}]+[${e.hyphen}]{1,3}[${e.spaces}]+)([\\p{L}\\d])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}${n.dashWords.spaceAfter}$3`);
	}(t, n), t = function(t, n) {
		return t.replace(RegExp(`([\\p{L}])([${e.spaces}]?)([${e.hyphen}${e.enDash}${e.emDash}]{1,3})([${e.spaces}]?)([${e.sentencePunctuation}\\n\\r])`, "gu"), `$1${n.dashWords.spaceBefore}${n.dashWords.dash}$5`);
	}(t, n), t = ae(t, n), t = function(t) {
		return (t = i(t, RegExp(`(\\d)([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]?)(\\d)`, "gu"), `$1${a.enDash}$3`)).replace(RegExp(`${a.enDash}`, "g"), e.enDash);
	}(t), t = t.replace(RegExp(`([${e.percent}${e.permille}${e.permyriad}])([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]?)(\\d)`, "gu"), `$1${e.enDash}$3`), t = function(t, n) {
		return t.replace(RegExp(`(\\d)(${n.ordinalIndicator})([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}]{1,3}[${e.spaces}]?)(\\d)(${n.ordinalIndicator})`, "giu"), `$1$2${e.enDash}$4$5`);
	}(t, n);
}
// src/modules/punctuation/quotes/shapes.js
var d = "\"„“”«»‹›", f = `\\s${e.openingBrackets}${d}${e.enDash}${e.emDash}`, p = `\\${e.hyphen},`, m = "\\p{L}\\d", h = `\\p{L}${e.sentencePunctuation}${e.ellipsis}`, g = `\\s${e.sentencePunctuation}${e.closingBrackets}`, se = (e) => `(?:^|[${f}]|[${p}](?=(?:${e})[${m}]))`, ce = `(?=[^${g}])`, le = `\\p{L}${e.ellipsis}${e.openingBrackets}`, ue = RegExp(`[${f}]`, "u"), _ = RegExp(`[${p}]`, "u"), v = RegExp(`[${d}]`, "u"), y = RegExp(`[${m}]`, "u"), b = RegExp(`[${h}]`, "u"), de = RegExp(`[${le}]`, "u"), et = /\s/u, tt = RegExp(`[${g}]`, "u"), x = (e) => !!e && y.test(e), S = (e) => !!e && !et.test(e), C = (e, t) => !e || ue.test(e) || _.test(e) && x(t), nt = (e) => !!e && !tt.test(e), w = (e, t) => nt(t) && C(e, t), T = (e, t) => !w(e, t) && S(e) && !x(t), E = (e, t) => !v.test(e ?? "") && w(e, t), D = (e, t) => !E(e, t) && S(e) && !x(t), O = (e, t) => !!t && de.test(t) && C(e, t), k = (e) => x(e), A = (e) => !!e && b.test(e);
// src/modules/punctuation/quotes/apostrophes.js
function j(t) {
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
		t = t.replace(RegExp(`(${n[0]})([${e.spaces}]?)(${e.singleQuoteAdepts})(n)(${e.singleQuoteAdepts})([${e.spaces}]?)(${n[1]})`, "gi"), `$1${e.nbsp}${a.apos}$4${a.apos}${e.nbsp}$7`);
	}), t;
}
var M = e.singleQuoteAdepts.split("|");
function N(e, t) {
	let n = e[t - 1], r = e[t + 1], i = w(n, r), a = T(n, r);
	return {
		index: t,
		opening: i,
		closing: a,
		afterIn: a && /\p{L}in$/iu.test(e.slice(0, t))
	};
}
function P(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) M.includes(e[n]) && t.push(N(e, n));
	let n = /* @__PURE__ */ new Set(), r = !1;
	return t.forEach((e, i) => {
		if (e.opening) r = !0;
		else if (e.closing && !e.afterIn) r = !1;
		else if (e.afterIn) {
			let a = t.slice(i + 1).find((e) => e.opening || e.closing);
			r && !(a != null && a.closing) ? r = !1 : n.add(e.index);
		}
	}), e.split("").map((e, t) => n.has(t) ? a.apos : e).join("");
}
var F = /^(?:t|s|d|m|ll|re|ve)$/iu;
function I(e, t) {
	let n = !1;
	for (let r = 0; r < t; r++) {
		if (!M.includes(e[r])) continue;
		let { opening: t, closing: i } = N(e, r);
		t ? n = !0 : i && (n = !1);
	}
	return n;
}
function L(t) {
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
function B(t, n) {
	return t.replace(RegExp(`([${e.spaces}])(${n})`, "g"), "$2");
}
function rt(t, n) {
	let r = `${e.hyphen}${e.enDash}${e.emDash}`;
	return t = t.replace(RegExp(`([\\p{L}])[${n.directSpeechIntroAdepts}]?[${e.spaces}]*[${r}][${e.spaces}]*([${n.openingOuterQuote}].+?[${n.closingOuterQuote}])`, "gu"), `$1${n.directSpeechIntro} $2`), t = t.replace(RegExp(`([\\p{L}])[${n.directSpeechIntroAdepts}][${e.spaces}]*([${n.openingOuterQuote}].+?[${n.closingOuterQuote}])`, "gu"), `$1${n.directSpeechIntro} $2`), t = t.replace(RegExp(`([${n.openingOuterQuote}].+?[${n.closingOuterQuote}])[${e.spaces}]*[${r}][${e.spaces}]*([\\p{L}])`, "gu"), "$1 $2"), t = t.replace(RegExp(`^[${e.spaces}]*[${r}][${e.spaces}]*([${n.openingOuterQuote}].+?[${n.closingOuterQuote}])`, "gm"), "$1"), t = t.replace(RegExp(`([${e.terminalPunctuation}${e.ellipsis}])[${e.spaces}]+[${r}][${e.spaces}]*([${n.openingOuterQuote}].+?[${n.closingOuterQuote}])`, "g"), "$1 $2");
}
// src/modules/punctuation/quotes/primes.js
function it(t) {
	return t = t.replace(RegExp(`(${se(e.doubleQuoteAdepts)})(${e.doubleQuoteAdepts})(${ce}(?:(?!${e.doubleQuoteAdepts}).)*?[${e.spaces}](?:(?!${e.doubleQuoteAdepts}).)*?)(\\d+)(${e.doubleQuoteAdepts})([${e.terminalPunctuation}${e.ellipsis}])(?!${e.doubleQuoteAdepts})`, "gu"), "$1$2$3$4$6$5"), t = t.replace(RegExp(`(\\b\\d{1,3})(?:([${e.spaces}])(?!(?:${e.doubleQuoteAdepts})[${e.openingBrackets}])|())(${e.doubleQuoteAdepts})([^\\p{L}]|\\B)`, "gu"), `$1$2$3${a.doublePrime}$5`);
}
var V = "['‘’‛′]", at = `(?:${e.doubleQuoteAdepts})|(?:${e.singleQuoteAdepts})`, ot = RegExp(`^(?:${e.doubleQuoteAdepts})$`, "u"), H = {
	[a.singlePrime]: "single",
	[a.doublePrime]: "double"
}, st = `${at}|[${a.singlePrime}${a.doublePrime}]`;
function ct(e, t) {
	let n = new RegExp(t, "gu"), r = [], i = 0, a = 0;
	for (let t of e.matchAll(n)) {
		let n = t.index, o = t[0];
		for (let t = a; t < n; t++) {
			let n = e[t];
			n === "\r" ? (i++, e[t + 1] === "\n" && t++) : (n === "\n" || n === "\u2028" || n === "\u2029") && i++;
		}
		let s = n + o.length, c = H[o];
		r.push({
			index: n,
			raw: o,
			end: s,
			kind: c ?? (ot.test(o) ? "double" : "single"),
			line: i,
			before: n > 0 ? e[n - 1] : "",
			after: s < e.length ? e[s] : "",
			...c && { prime: !0 }
		}), a = s;
	}
	return r;
}
function lt(e, t, n) {
	let r = "", i = 0;
	return t.forEach((t, a) => {
		let o = n[a];
		o != null && (r += e.slice(i, t.index) + o, i = t.end);
	}), r + e.slice(i);
}
// src/modules/punctuation/quotes/pairing.js
var U = "open", W = "close", G = "unpaired", K = (e) => E(e.before, e.after), ut = (e) => D(e.before, e.after), dt = (e) => e.kind !== "single" && x(e.after) && !x(e.before);
function en(e) {
	let t = e.map(() => !1);
	for (let n = e.length - 2; n >= 0; n--) {
		let r = e[n + 1];
		r.line === e[n].line && (t[n] = t[n + 1] || r.kind !== "single" && ut(r));
	}
	return t;
}
function tn(e, t = []) {
	let n = new Set(t.flat()), r = [];
	e.forEach((e, t) => {
		!e.prime && !n.has(t) && r.push(t);
	});
	let i = nn(r.map((t) => e[t])), a = e.map(() => ({
		role: G,
		depth: null
	}));
	r.forEach((e, t) => a[e] = i.results[t]), t.forEach(([e, t]) => {
		a[e] = {
			role: U,
			depth: null
		}, a[t] = {
			role: W,
			depth: null
		};
	});
	let o = new Set([...i.abandoned].map((e) => r[e]));
	return an(e, a), sn(e, a, o), a;
}
function nn(e) {
	let t = e.map(() => ({
		role: G,
		depth: null
	})), n = [], r = en(e), i = /* @__PURE__ */ new Set();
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
		let c = a.kind !== "single" || !x(a.before);
		if ((a.kind === "single" ? !K(a) : !(K(a) && r[o])) || (s = -1), s >= 0 && s < n.length - 1 && c && x(a.after) && (s = -1), s >= 0) {
			t[n[s]] = {
				role: U,
				depth: null
			}, t[o] = {
				role: W,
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
var q = ({ kind: e, before: t, after: n }) => e === "single" ? O(t, n) : k(n), rn = ({ kind: e, before: t, after: n }) => e === "single" ? T(t, n) : !q({
	kind: e,
	after: n
}) && A(t);
function an(e, t) {
	let n = (n, r, i) => !e[n].prime && t[n].role === "unpaired" && e[n].kind === r && i(e[n]), r = (n, r) => e[n].prime && t[n].role === "unpaired" && e[n].kind === r, i = (n, r) => {
		for (let i = 0; i < e.length; i++) {
			if (!n(i)) continue;
			let { kind: a, line: o } = e[i], s = i + 1;
			for (; s < e.length && e[s].line === o && !r(s, a);) s++;
			s !== e.length && e[s].line === o && on(t, i, s) && (t[i] = {
				role: U,
				depth: null
			}, t[s] = {
				role: W,
				depth: null
			}, i = s);
		}
	};
	i((t) => n(t, e[t].kind, q), (e, t) => r(e, t)), i((t) => r(t, e[t].kind), (e, t) => n(e, t, rn));
}
function on(e, t, n) {
	let r = 0;
	for (let i = t + 1; i < n; i++) if (e[i].role === "open") r++;
	else if (e[i].role === "close" && --r < 0) return !1;
	return r === 0;
}
function sn(e, t, n) {
	let r = 0, i = 0, a = null;
	t.forEach((t, o) => {
		let s = e[o];
		s.line !== a && (a = s.line, i = 0), t.role === "open" ? t.depth = i + r++ : t.role === "close" ? t.depth = i + --r : r === 0 && !s.prime && dt(s) && !n.has(o) && i++;
	});
}
// src/modules/punctuation/quotes/pairs.js
function cn(e) {
	let t = ct(e, st), n = tn(t, er(e, t)), r = 0, i = [...t];
	return lt(e, i, n.map(({ role: e, depth: n }, o) => {
		let s = n % 2 == 0;
		if (e === "open") return r++, s ? a.ooq : a.oiq;
		if (e === "close") return r--, s ? a.coq : a.ciq;
		let c = t[o];
		return r === 0 || c.kind !== "double" || c.prime ? null : /^,+$/.test(c.raw) ? "," : (/\s/u.test(c.before) && /\s/u.test(c.after) && (i[o] = {
			...c,
			end: c.end + 1
		}), "");
	}));
}
var ln = /^[-+−±]?\d+(?:[.,]\d+)?$/u, un = /^\S+$/u, dn = (e, t) => e.kind === "double" ? ln.test(t) : un.test(t) && w(e.before, e.after);
function er(e, t) {
	let n = [];
	for (let r = 0; r < t.length - 1; r++) {
		let i = t[r], a = r + 1;
		if (i.kind !== "double") for (; a < t.length - 1 && t[a].prime && t[a].kind === "double";) a++;
		let o = t[a];
		i.kind === o.kind && !i.prime && o.prime && dn(i, e.slice(i.end, o.index)) && (n.push([r, a]), r = a);
	}
	return n;
}
// src/modules/punctuation/quotes/placement.js
function J(e, t) {
	return t.reduce((e, { pattern: t, replacement: n }) => e.replace(new RegExp(t, "gu"), n), e);
}
// src/modules/punctuation/quotes.js
function tr(t, n) {
	let r = {
		open: n.openingOuterQuote,
		close: n.closingOuterQuote
	}, i = {
		open: n.openingInnerQuote,
		close: n.closingInnerQuote
	};
	return t = t.replace(RegExp(`([^${e.romanNumerals}])([${e.sentencePunctuation}])([${e.sentencePausePunctuation}])(${e.doubleQuoteAdepts}|${e.singleQuoteAdepts})`, "g"), "$1$2$4"), t = L(t), t = j(t), t = t.replace(RegExp("(?<!ʼ)(?<=\\p{L})ʼ(?!ʼ)", "gu"), a.mla), t = t.replace(RegExp(`(${e.singleQuoteAdepts})(cause|em|mid|midst|mongst|prentice|round|sblood|ssdeath|sfoot|sheart|shun|slid|slife|slight|snails|strewth|til|tis|twas|tween|twere|twill|twixt|twould)(?!\\p{L})`, "giu"), `${a.apos}$2`), t = function(t) {
		let n = RegExp(`(?<=\\p{L})(${e.singleQuoteAdepts})(\\p{L}+)(${e.singleQuoteAdepts})(?![\\d\\p{L}])`, "gu");
		return t.split("\n").map((e) => e.replace(n, (t, n, r, i, a) => F.test(r) || I(e, a) ? t : ` ${n}${r}${i}`)).join("\n");
	}(t), t = t.replace(RegExp(`((?!${e.modifierLetterApostrophe})[\\d\\p{L}])(${e.singleQuoteAdepts})+((?!${e.modifierLetterApostrophe})[\\p{L}])`, "gu"), `$1${a.apos}$3`), t = function(t) {
		return (t = t.replace(RegExp(`(?<![^\\s(])(${e.singleQuoteAdepts})(\\d0s)`, "gu"), `${a.apos}$2`)).replace(RegExp(`([A-Z][0-9])([${e.spaces}])(${e.singleQuoteAdepts})([\\d]{2})`, "gu"), `$1$2${a.apos}$4`);
	}(t), t = t.split("\n").map(P).join("\n"), t = it(t), t = t.replace(RegExp(`(\\d)(?:( )(?!${V}[\\p{L}${e.openingBrackets}])|())${V}`, "gu"), `$1$2${a.singlePrime}`), t = cn(t), t = t.replace(RegExp(`(${e.doubleQuoteAdepts})([${m}])`, "gu"), `${a.ooqUnpaired}$2`), t = t.replace(RegExp(`([${h}])(${e.doubleQuoteAdepts})`, "gu"), `$1${a.coqUnpaired}`), t = t.replace(RegExp(`([${e.spaces}])(${e.doubleQuoteAdepts})([${e.spaces}])`, "gu"), "$1"), t = t.replace(RegExp(`(${e.singleQuoteAdepts})`, "g"), `${a.apos}`), t = function(t, n) {
		return J(t, [
			{
				pattern: a.doublePrime,
				replacement: e.doublePrime
			},
			{
				pattern: `[${a.ooq}${a.ooqUnpaired}]`,
				replacement: n.openingOuterQuote
			},
			{
				pattern: `[${a.coq}${a.coqUnpaired}]`,
				replacement: n.closingOuterQuote
			}
		]);
	}(t, n), t = function(t, n) {
		return J(t, [
			{
				pattern: a.singlePrime,
				replacement: e.singlePrime
			},
			{
				pattern: a.mla,
				replacement: e.modifierLetterApostrophe
			},
			{
				pattern: a.oiq,
				replacement: n.openingInnerQuote
			},
			{
				pattern: a.ciq,
				replacement: n.closingInnerQuote
			}
		]);
	}(t, n), t = R(t, i), t = z(t, i, r.close), t = function(t) {
		return B(t, e.singlePrime);
	}(t), t = function(t, n) {
		return t = function(t, n) {
			return t.replace(RegExp(`(${n})([${e.spaces}])`, "g"), "$1");
		}(t, n.openingOuterQuote), t = B(t, n.closingOuterQuote), t = B(t, e.doublePrime);
	}(t, n), t = function(t, n) {
		return t = t.replace(RegExp(`([${e.sentencePunctuation}\\p{L}])([${n.openingOuterQuote}])`, "gu"), "$1 $2"), t = u(t, n);
	}(t, n), t = function(e, t) {
		return e.replace(RegExp(`([${t.closingOuterQuote}])([\\p{L}])`, "gu"), "$1 $2");
	}(t, n), t = rt(t, n), t = R(t, r), t = z(t, r), t = function(t) {
		return J(t, [{
			pattern: a.apos,
			replacement: e.apostrophe
		}]);
	}(t);
}
function nr(t) {
	return t = function(t) {
		return i(t, RegExp(`([\\d]+)([${e.spaces}]?[\\p{Ll}${e.singlePrime}${e.doublePrime}]*)([${e.spaces}][x][${e.spaces}])([\\d]+)([${e.spaces}]?[\\p{Ll}${e.singlePrime}${e.doublePrime}]*)`, "giu"), `$1$2${e.nbsp}${e.multiplicationSign}${e.nbsp}$4$5`);
	}(t), t = function(t) {
		return i(t, RegExp(`([\\p{L}]+)([${e.spaces}][x][${e.spaces}])([\\p{L}]+)`, "gu"), `$1${e.nbsp}${e.multiplicationSign}${e.nbsp}$3`);
	}(t), t = t.replace(RegExp(`([\\d])([${e.spaces}]?)([x×])([${e.spaces}])([\\p{Ll}]+)`, "giu"), function(t, n, r, i, a, o) {
		return r == "" ? `${n}${r}${e.multiplicationSign}${e.nbsp}${o}` : `${n}${e.nbsp}${e.multiplicationSign}${e.nbsp}${o}`;
	}), t = t.replace(RegExp(`([\\d]+)([${e.singlePrime}${e.doublePrime}])?([x|×])([\\d]+)([${e.singlePrime}${e.doublePrime}])?`, "giu"), `$1$2${e.nbsp}${e.multiplicationSign}${e.nbsp}$4$5`);
}
// src/modules/symbols/symbol-utils.js
function Y(t, n, r) {
	return t = function(t, n) {
		return t.replace(RegExp(`([^${e.spaces}${e.openingBrackets}${n}])(${n})`, "g"), `$1${e.space}$2`);
	}(t, n), t = function(t, n, r) {
		return r = r === void 0 ? e.nbsp : r, t.replace(RegExp(`(${n})([^${e.spaces}${n}])`, "g"), `$1${r}$2`);
	}(t, n, r), t = function(t, n, r) {
		return r = r === void 0 ? e.nbsp : r, t.replace(RegExp(`(${n})([${e.spaces}]+)`, "g"), `$1${r}`);
	}(t, n, r);
}
// src/modules/symbols/copyrights.js
function X(t, n, r) {
	return t.replace(RegExp(`(\\(${n}\\))([${e.spaces}]*)(\\d)`, "gi"), `${r}$2$3`);
}
function rr(t, n) {
	return t = X(t, "c", e.copyright), t = Y(t, e.copyright, n.spaceAfter.copyright), t = X(t, "p", e.soundRecordingCopyright), t = Y(t, e.soundRecordingCopyright, n.spaceAfter.soundRecordingCopyright);
}
// src/modules/symbols/marks.js
function Z(t, n, r) {
	return t.replace(RegExp(`([^0-9]|^)([${e.spaces}]*)(\\(${n}\\)|${r})`, "gi"), `$1${r}`);
}
// src/modules/symbols/exponents.js
function Q(t, n, r) {
	return t.replace(RegExp(`([${e.spaces}${e.slash}])(m|dam|hm|km|Mm|Gm|Tm|Pm|Em|Zm|Ym|m|dm|cm|mm|µm|nm|pm|fm|am|zm|ym)(${n})`, "g"), `$1$2${r}`);
}
// src/modules/words/abbreviations.js
function ir(t, n) {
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
function ar(t, n) {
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
function or(t, n) {
	let r = [];
	for (let t = 0; t < n.singleWordAbbreviations.length; t++) r[t] = `(${n.singleWordAbbreviations[t]})(\\.)([${e.spaces}]?)`;
	let i = `([^\\p{L}${e.enDash}${e.emDash}${e.nbsp}\\.]|^)`;
	for (let n = 0; n < r.length; n++) t = t.replace(RegExp(`${i}${r[n]}([\\p{L}\\d]+)([^\\.]|$)`, "giu"), `$1$2$3${e.nbsp}$5$6`);
	let a = `([\\p{L}\\d])([${e.spaces}])`, o = `([^${e.spaces}\\p{L}\\d]|$)`;
	for (let n = 0; n < r.length; n++) t = t.replace(RegExp(`${a}${r[n]}${o}`, "giu"), `$1${e.nbsp}$3$4$5$6`);
	return t;
}
function sr(t) {
	return t = t.replace(RegExp(`(issn)(:?)([${e.spaces}]?)(\\d{4})([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)(\\d{4})`, "gi"), `ISSN$2${e.nbsp}$4-$6`), t = function(t) {
		let n = `([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)`;
		return t.replace(RegExp(`(isbn)(:?)([${e.spaces}]?)(\\d+)` + n + "(\\d+)" + n + "(\\d+)" + n + "(X|\\d+)", "gi"), `ISBN$2${e.nbsp}$4-$6-$8-$10`);
	}(t), t = function(t) {
		let n = `([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)`;
		return t.replace(RegExp(`(isbn)(:?)([${e.spaces}]?)(\\d+)` + n + "(\\d+)" + n + "(\\d+)" + n + "(\\d+)" + n + "(X|\\d+)", "gi"), `ISBN$2${e.nbsp}$4-$6-$8-$10-$12`);
	}(t), t = function(t) {
		let n = `([${e.spaces}]?[${e.hyphen}${e.enDash}${e.emDash}][${e.spaces}]?)`;
		return t.replace(RegExp("(\\d+)" + n + "(\\d+)" + n + "(\\d+)" + n + "(\\d+)" + n + "(X|\\d+?)", "g"), "$1-$3-$5-$7-$9");
	}(t);
}
// src/modules/words/exceptions.js
function cr(t) {
	let n = [];
	return $(t, e.emailPattern, n), $(t, e.urlPattern, n), $(t, e.filenamePattern, n), {
		processedText: function(e, t) {
			return t.reduce((e, t, n) => {
				let r = l(n);
				return e.replace(t, r);
			}, e);
		}(t, n),
		exceptions: n
	};
}
function $(e, t, n) {
	let r = new RegExp(t, "gi"), i = e.match(r);
	return i && i.forEach((e) => n.push(e)), n;
}
// src/typopo.js
function lr(t, n, i) {
	n = n === void 0 ? "en-us" : n;
	let a = new r(n);
	i = i === void 0 ? { removeLines: !0 } : i;
	let { processedText: o, exceptions: s } = cr(t);
	return t = o, i.removeLines && (t = t.replace(/[\n\r]{2,}/gm, "\n")), t = ie(t, a), t = re(t, a), t = t.replace(/* @__PURE__ */ RegExp("\\.{2}(?![\\\\/])", "g"), "."), t = oe(t, a), t = tr(t, a), t = nr(t), t = function(t, n) {
		return t = Y(t, e.sectionSign, n.spaceAfter.sectionSign), t = Y(t, e.paragraphSign, n.spaceAfter.paragraphSign);
	}(t, a), t = rr(t, a), t = function(t, n) {
		return t = Y(t, e.numeroSign, n.spaceAfter.numeroSign);
	}(t, a), t = t.replace(/* @__PURE__ */ RegExp("(\\+\\-)|(\\-\\+)", "g"), e.plusMinus), t = function(t) {
		return t = Z(t, "r", e.registeredTrademark), t = Z(t, "sm", e.serviceMark), t = Z(t, "tm", e.trademark);
	}(t), t = function(e) {
		return e = function(e) {
			return Q(e, "2", "²");
		}(e), e = function(e) {
			return Q(e, "3", "³");
		}(e);
	}(t), t = function(t) {
		return t = t.replace(RegExp(`([${e.spaces}]+)(${e.numberSign})([${e.spaces}]+)(\\d)`, "g"), "$1$2$4");
	}(t), t = function(e) {
		return (e = e.replace(/* @__PURE__ */ RegExp("([^\\p{L}]|^)([\\p{Lu}]{2})([\\p{Ll}]{2,})", "gu"), function(e, t, n, r) {
			return `${t}${n.substring(0, 1)}${n.substring(1).toLowerCase()}${r}`;
		})).replace(/* @__PURE__ */ RegExp("(\\b)(?!iOS)([\\p{Ll}])([\\p{Lu}]{2,})", "gu"), function(e, t, n, r) {
			return `${t}${n.toUpperCase()}${r.toLowerCase()}`;
		});
	}(t), t = sr(t), t = function(e, t) {
		return e = ir(e, t), e = ar(e, t), e = or(e, t);
	}(t, a), t = ne(t, a), t = function(e, t) {
		return t.reduce((e, t, n) => {
			let r = l(n), i = new RegExp(r, "g");
			return e.replace(i, t);
		}, e);
	}(t, s);
}
export { lr as fixTypos };
