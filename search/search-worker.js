// src/search/modules/search-constants.js
/**
* Human-readable surface labels keyed by surface identifier.
* @type {Record<string, string>}
*/
const SURFACE_LABELS = {
	all: "All",
	app: "Antigravity App",
	mobile: "Antigravity Mobile",
	cli: "Antigravity CLI",
	commands: "Commands",
	"antigravity-ide": "Antigravity IDE",
	ide: "IDE extensions",
	learn: "Learn",
	sdk: "Antigravity SDK",
	business: "Business",
	blog: "Blog",
	releases: "Releases",
	models: "Models"
};
/** Product surfaces eligible for cross-surface (`surface: 'all'`) docs chunks. */
const DOCS_PRODUCT_SURFACES = /* @__PURE__ */ new Set([
	"app",
	"mobile",
	"cli",
	"antigravity-ide",
	"ide",
	"sdk"
]);
// src/search/modules/stop-words.js
/**
* @fileoverview Multilingual stop words set for Antigravity Hybrid Search.
* Filters low-discriminative terms during query tokenization and lexical scoring.
* @type {Set<string>}
*/
const STOP_WORDS = /* @__PURE__ */ new Set([
	"a",
	"about",
	"after",
	"all",
	"an",
	"and",
	"any",
	"are",
	"as",
	"at",
	"be",
	"been",
	"before",
	"being",
	"between",
	"both",
	"by",
	"can",
	"could",
	"did",
	"do",
	"does",
	"doing",
	"each",
	"explain",
	"find",
	"for",
	"from",
	"get",
	"gets",
	"getting",
	"give",
	"got",
	"had",
	"has",
	"have",
	"help",
	"here",
	"how",
	"i",
	"if",
	"in",
	"into",
	"is",
	"it",
	"its",
	"know",
	"like",
	"look",
	"looking",
	"made",
	"make",
	"makes",
	"making",
	"me",
	"more",
	"most",
	"my",
	"need",
	"no",
	"not",
	"of",
	"on",
	"only",
	"or",
	"other",
	"our",
	"over",
	"own",
	"please",
	"same",
	"see",
	"should",
	"show",
	"so",
	"some",
	"such",
	"tell",
	"than",
	"that",
	"the",
	"their",
	"them",
	"then",
	"there",
	"these",
	"they",
	"this",
	"to",
	"too",
	"under",
	"us",
	"use",
	"using",
	"very",
	"want",
	"was",
	"way",
	"ways",
	"we",
	"were",
	"what",
	"when",
	"where",
	"which",
	"while",
	"who",
	"why",
	"will",
	"with",
	"without",
	"work",
	"worked",
	"working",
	"works",
	"would",
	"you",
	"your",
	"whats",
	"es",
	"son",
	"fue",
	"era",
	"ser",
	"estar",
	"está",
	"esta",
	"están",
	"estan",
	"qué",
	"que",
	"cómo",
	"como",
	"cuál",
	"cual",
	"cuáles",
	"cuales",
	"dónde",
	"donde",
	"cuándo",
	"cuando",
	"quién",
	"quien",
	"por",
	"para",
	"con",
	"sin",
	"sobre",
	"entre",
	"hacia",
	"desde",
	"hasta",
	"ante",
	"bajo",
	"según",
	"segun",
	"un",
	"una",
	"unos",
	"unas",
	"el",
	"la",
	"los",
	"las",
	"lo",
	"al",
	"del",
	"mi",
	"mis",
	"tu",
	"tus",
	"su",
	"sus",
	"nuestro",
	"nuestra",
	"este",
	"esto",
	"estos",
	"estas",
	"ese",
	"esa",
	"eso",
	"esos",
	"esas",
	"aquel",
	"aquella",
	"sí",
	"si",
	"más",
	"mas",
	"muy",
	"también",
	"tambien",
	"pero",
	"sino",
	"porque",
	"puedo",
	"puede",
	"pueden",
	"hacer",
	"hace",
	"usar",
	"usa",
	"funciona",
	"sirve",
	"significa",
	"est",
	"sont",
	"être",
	"etre",
	"avoir",
	"ont",
	"qu",
	"qui",
	"quoi",
	"quel",
	"quelle",
	"quels",
	"quelles",
	"comment",
	"où",
	"ou",
	"quand",
	"pourquoi",
	"ce",
	"cet",
	"cette",
	"ces",
	"une",
	"des",
	"du",
	"de",
	"le",
	"les",
	"au",
	"aux",
	"en",
	"dans",
	"sur",
	"sous",
	"avec",
	"sans",
	"pour",
	"par",
	"vers",
	"chez",
	"mon",
	"ma",
	"mes",
	"ton",
	"ta",
	"tes",
	"sa",
	"ses",
	"notre",
	"nos",
	"votre",
	"vos",
	"leur",
	"leurs",
	"je",
	"il",
	"elle",
	"nous",
	"vous",
	"ils",
	"elles",
	"se",
	"ne",
	"pas",
	"plus",
	"très",
	"tres",
	"mais",
	"donc",
	"car",
	"ni",
	"peut",
	"peux",
	"faire",
	"utiliser",
	"fonctionne",
	"sert",
	"est-ce",
	"et",
	"à",
	"ist",
	"sind",
	"war",
	"waren",
	"sein",
	"haben",
	"hat",
	"wie",
	"wo",
	"wann",
	"warum",
	"weshalb",
	"welche",
	"welcher",
	"welches",
	"welchen",
	"welchem",
	"wer",
	"wen",
	"wem",
	"wessen",
	"ein",
	"eine",
	"einer",
	"einem",
	"einen",
	"eines",
	"der",
	"die",
	"das",
	"den",
	"dem",
	"und",
	"oder",
	"aber",
	"denn",
	"sondern",
	"mit",
	"ohne",
	"von",
	"vom",
	"zu",
	"zum",
	"zur",
	"auf",
	"für",
	"fuer",
	"fur",
	"im",
	"ins",
	"am",
	"ans",
	"aus",
	"bei",
	"beim",
	"nach",
	"über",
	"ueber",
	"uber",
	"unter",
	"um",
	"vor",
	"hinter",
	"neben",
	"zwischen",
	"durch",
	"gegen",
	"nicht",
	"kein",
	"keine",
	"ich",
	"er",
	"sie",
	"wir",
	"ihr",
	"man",
	"mein",
	"meine",
	"dein",
	"deine",
	"seine",
	"kann",
	"können",
	"koennen",
	"konnen",
	"machen",
	"nutzen",
	"verwenden",
	"funktioniert",
	"bedeutet",
	"o",
	"os",
	"as",
	"um",
	"uma",
	"uns",
	"umas",
	"do",
	"no",
	"nos",
	"é",
	"e",
	"são",
	"sao",
	"foi",
	"estão",
	"estao",
	"quê",
	"qual",
	"quais",
	"onde",
	"quando",
	"quem",
	"pra",
	"pelo",
	"pela",
	"pelos",
	"pelas",
	"da",
	"dos",
	"em",
	"na",
	"nas",
	"num",
	"numa",
	"sem",
	"até",
	"ate",
	"meu",
	"minha",
	"meus",
	"minhas",
	"seu",
	"sua",
	"seus",
	"suas",
	"nosso",
	"nossa",
	"isto",
	"esse",
	"essa",
	"isso",
	"aquele",
	"aquela",
	"aquilo",
	"não",
	"nao",
	"sim",
	"mais",
	"muito",
	"posso",
	"pode",
	"fazer",
	"serve",
	"il",
	"gli",
	"uno",
	"è",
	"sono",
	"essere",
	"ha",
	"hanno",
	"che",
	"chi",
	"cosa",
	"cos",
	"come",
	"quale",
	"quali",
	"dove",
	"perché",
	"perche",
	"di",
	"dello",
	"della",
	"dei",
	"degli",
	"delle",
	"allo",
	"alla",
	"ai",
	"agli",
	"alle",
	"dal",
	"dallo",
	"dalla",
	"nel",
	"nei",
	"nello",
	"nella",
	"nelle",
	"sul",
	"sullo",
	"sulla",
	"per",
	"tra",
	"fra",
	"senza",
	"mio",
	"mia",
	"tuo",
	"tua",
	"suo",
	"nostro",
	"nostra",
	"questo",
	"questa",
	"quello",
	"quella",
	"non",
	"più",
	"piu",
	"molto",
	"può",
	"puo",
	"fare",
	"usare",
	"funziona",
	"dell",
	"dall",
	"nell",
	"sull",
	"coll",
	"pell",
	"gliel",
	"co",
	"jest",
	"są",
	"być",
	"byc",
	"czym",
	"jak",
	"jaki",
	"jaka",
	"jakie",
	"gdzie",
	"kiedy",
	"dlaczego",
	"który",
	"ktory",
	"która",
	"ktora",
	"które",
	"ktore",
	"kto",
	"w",
	"z",
	"ze",
	"od",
	"dla",
	"po",
	"u",
	"oraz",
	"ale",
	"lub",
	"czy",
	"nie",
	"tak",
	"ten",
	"te",
	"tego",
	"tej",
	"tym",
	"tych",
	"mój",
	"moj",
	"moja",
	"moje",
	"twój",
	"twoj",
	"swój",
	"swoj",
	"można",
	"mozna",
	"mogę",
	"moge",
	"używać",
	"uzywac",
	"działa",
	"dziala",
	"za",
	"apa",
	"itu",
	"ini",
	"adalah",
	"ialah",
	"merupakan",
	"yang",
	"bagaimana",
	"cara",
	"dimana",
	"kapan",
	"mengapa",
	"kenapa",
	"siapa",
	"berapa",
	"ke",
	"dari",
	"untuk",
	"buat",
	"dengan",
	"tanpa",
	"pada",
	"oleh",
	"tentang",
	"antara",
	"dalam",
	"atas",
	"bawah",
	"dan",
	"atau",
	"tetapi",
	"tapi",
	"jika",
	"kalau",
	"karena",
	"tidak",
	"bukan",
	"bisa",
	"dapat",
	"saya",
	"aku",
	"kamu",
	"anda",
	"kita",
	"kami",
	"mereka",
	"nya",
	"menggunakan",
	"pakai",
	"l",
	"d",
	"c",
	"j",
	"m",
	"n",
	"s",
	"t",
	"y",
	"の",
	"に",
	"は",
	"を",
	"た",
	"が",
	"で",
	"て",
	"と",
	"とは",
	"とは何ですか",
	"とは何",
	"って何ですか",
	"って何",
	"ですか",
	"이란",
	"란",
	"무엇인가요",
	"무엇입니까",
	"무엇",
	"뭔가요",
	"什么是",
	"什麼是",
	"是什么",
	"是什麼",
	"的",
	"了",
	"是",
	"什么",
	"什麼",
	"क्या",
	"है",
	"हैं",
	"कैसे",
	"का",
	"की",
	"के",
	"में",
	"को",
	"से",
	"और",
	"या",
	"एक",
	"คืออะไร",
	"คือ",
	"อะไร",
	"อย่างไร",
	"что",
	"такое",
	"это",
	"как",
	"где",
	"когда",
	"почему",
	"зачем",
	"кто",
	"какой",
	"какая",
	"какое",
	"какие",
	"во",
	"со",
	"ко",
	"по",
	"из",
	"от",
	"до",
	"для",
	"без",
	"при",
	"об",
	"за",
	"над",
	"под",
	"между",
	"или",
	"но",
	"не",
	"ни",
	"же",
	"ли",
	"бы",
	"быть",
	"есть",
	"на",
	"про",
	"через",
	"можно",
	"нужно",
	"работает",
	"использовать",
	"настроить",
	"в",
	"и",
	"с",
	"к",
	"о",
	"у",
	"а",
	"що",
	"таке",
	"це",
	"як",
	"де",
	"коли",
	"чому",
	"навіщо",
	"хто",
	"який",
	"яка",
	"яке",
	"які",
	"та",
	"або",
	"але",
	"чи",
	"від",
	"після",
	"перед",
	"між",
	"щоб",
	"потрібно",
	"працює",
	"використовувати",
	"налаштувати",
	"бути",
	"є",
	"їх",
	"його",
	"її",
	"з",
	"і",
	"й",
	"nedir",
	"nasıl",
	"nasil",
	"nerede",
	"neden",
	"niçin",
	"nicin",
	"kim",
	"hangi",
	"bir",
	"bu",
	"şu",
	"ve",
	"veya",
	"ile",
	"için",
	"icin",
	"gibi",
	"kadar",
	"daha",
	"çok",
	"cok",
	"mi",
	"mı",
	"mu",
	"mü",
	"olan",
	"olarak",
	"nasıldır",
	"nasildir",
	"çalışır",
	"calisir",
	"kullanılır",
	"kullanilir",
	"ayarlanır",
	"ayarlanir",
	"là",
	"gì",
	"như",
	"thế",
	"nào",
	"đâu",
	"khi",
	"tại",
	"sao",
	"của",
	"và",
	"hoặc",
	"trong",
	"trên",
	"dưới",
	"với",
	"cho",
	"từ",
	"đến",
	"không",
	"có",
	"các",
	"những",
	"một",
	"này",
	"đó",
	"để",
	"cách",
	"làm",
	"dùng",
	"được",
	"bằng",
	"về",
	"wat",
	"zijn",
	"hoe",
	"ik",
	"op",
	"het",
	"een",
	"van",
	"voor",
	"aan",
	"naar",
	"uit",
	"bij",
	"tot",
	"met",
	"zonder",
	"tussen",
	"onder",
	"door",
	"tegen",
	"niet",
	"geen",
	"dit",
	"dat",
	"deze",
	"er",
	"jij",
	"wij",
	"als",
	"maar",
	"om",
	"te",
	"kan",
	"kun",
	"kunt",
	"kunnen",
	"wordt",
	"worden",
	"heeft",
	"hebben",
	"waar",
	"wanneer",
	"waarom",
	"wie",
	"welke",
	"werkt",
	"gebruiken",
	"gebruik",
	"stel",
	"vad",
	"är",
	"hur",
	"jag",
	"och",
	"eller",
	"men",
	"inte",
	"ett",
	"det",
	"att",
	"som",
	"för",
	"med",
	"utan",
	"från",
	"fran",
	"till",
	"på",
	"av",
	"hos",
	"mellan",
	"genom",
	"mot",
	"efter",
	"före",
	"fore",
	"över",
	"vilken",
	"vilket",
	"vilka",
	"när",
	"nar",
	"varför",
	"varfor",
	"vem",
	"ska",
	"skulle",
	"har",
	"hade",
	"blir",
	"bli",
	"fungerar",
	"använda",
	"anvanda",
	"ställer",
	"staller",
	"jsou",
	"je",
	"jsem",
	"jsi",
	"jsme",
	"jste",
	"být",
	"byt",
	"jaký",
	"jaky",
	"jaká",
	"jaka",
	"jaké",
	"jake",
	"kde",
	"kdy",
	"proč",
	"kdo",
	"který",
	"ktery",
	"která",
	"ktera",
	"které",
	"ktere",
	"kteří",
	"kteri",
	"bez",
	"při",
	"pri",
	"před",
	"pred",
	"mezi",
	"nebo",
	"však",
	"vsak",
	"že",
	"aby",
	"když",
	"kdyz",
	"pokud",
	"není",
	"neni",
	"tento",
	"tato",
	"toto",
	"tyto",
	"může",
	"muze",
	"mohu",
	"lze",
	"funguje",
	"použít",
	"pouzit",
	"používat",
	"pouzivat",
	"nastavit",
	"sunt",
	"este",
	"fost",
	"fi",
	"cum",
	"care",
	"unde",
	"când",
	"cand",
	"cine",
	"pentru",
	"din",
	"cu",
	"pe",
	"fără",
	"fara",
	"sau",
	"și",
	"dar",
	"însă",
	"insa",
	"nu",
	"unui",
	"unei",
	"niște",
	"niste",
	"acest",
	"această",
	"aceasta",
	"acești",
	"acesti",
	"aceste",
	"acel",
	"acea",
	"îmi",
	"imi",
	"pot",
	"poate",
	"poți",
	"poti",
	"funcționează",
	"functioneaza",
	"folosi",
	"folosesc",
	"configurez",
	"configura"
]);
// src/search/modules/synonyms.js
/**
* @fileoverview Curated domain synonym and conceptual expansion dictionary bridging natural
* developer phrasing to Antigravity product terminology.
* @type {Record<string, string[]>}
*/
const SYNONYM_MAP = {
	undo: [
		"rewind",
		"revert",
		"rollback",
		"restore",
		"checkpoint",
		"conversation"
	],
	rollback: [
		"rewind",
		"undo",
		"revert",
		"restore",
		"conversation"
	],
	revert: [
		"rewind",
		"undo",
		"diff",
		"discard",
		"review"
	],
	rewind: [
		"undo",
		"rollback",
		"revert",
		"conversation",
		"checkpoint"
	],
	headless: [
		"print",
		"noninteractive",
		"ci",
		"cd",
		"pipeline",
		"automation",
		"script",
		"stream-json",
		"prompting"
	],
	ci: [
		"headless",
		"print",
		"noninteractive",
		"pipeline",
		"automation",
		"output-format",
		"json"
	],
	cd: [
		"headless",
		"print",
		"noninteractive",
		"pipeline",
		"automation"
	],
	pipeline: [
		"headless",
		"ci",
		"noninteractive",
		"print",
		"output-format"
	],
	noninteractive: [
		"headless",
		"print",
		"ci",
		"output-format",
		"prompting"
	],
	background: [
		"remote-agents",
		"headless",
		"schedule",
		"subagents",
		"async",
		"daemon",
		"remote-control"
	],
	cron: [
		"scheduled",
		"tasks",
		"schedule",
		"automation",
		"automations",
		"sidecars",
		"periodic",
		"timers",
		"repeat",
		"features"
	],
	scheduled: [
		"cron",
		"tasks",
		"schedule",
		"automation",
		"automations",
		"timers",
		"repeat",
		"periodic",
		"features"
	],
	schedule: [
		"automations",
		"automation",
		"scheduled",
		"cron",
		"timers",
		"tasks",
		"sidecars"
	],
	automation: [
		"automations",
		"schedule",
		"scheduled",
		"cron",
		"sidecars",
		"tasks",
		"triggers"
	],
	automations: [
		"automation",
		"schedule",
		"scheduled",
		"cron",
		"sidecars",
		"tasks",
		"triggers"
	],
	timers: [
		"scheduled",
		"tasks",
		"cron",
		"schedule",
		"repeat",
		"features"
	],
	periodic: [
		"scheduled",
		"tasks",
		"cron",
		"every",
		"triggers"
	],
	sidecar: [
		"sidecars",
		"scheduled",
		"tasks",
		"cron",
		"automation",
		"background"
	],
	sidecars: [
		"scheduled",
		"tasks",
		"cron",
		"automation",
		"automations",
		"sidecar",
		"features"
	],
	plugin: [
		"plugins",
		"marketplace",
		"plugin.json",
		"bundles",
		"extensions"
	],
	plugins: [
		"plugin",
		"marketplace",
		"plugin.json",
		"bundles",
		"extensions"
	],
	extension: [
		"extensions",
		"ide",
		"vscode",
		"jetbrains",
		"plugins"
	],
	extensions: [
		"extension",
		"ide",
		"vscode",
		"jetbrains",
		"plugins"
	],
	workflow: [
		"workflows",
		"skills",
		"migrate-workflows",
		"dynamic-workflows",
		"playbooks",
		"reusable"
	],
	workflows: [
		"workflow",
		"skills",
		"migrate-workflows",
		"dynamic-workflows",
		"playbooks",
		"reusable"
	],
	live: [
		"voice-mode",
		"voice",
		"dictate",
		"dictation",
		"hands-free",
		"audio"
	],
	byok: [
		"api",
		"key",
		"gemini_api_key",
		"models",
		"billing",
		"personal"
	],
	paygo: [
		"pay-as-you-go",
		"billing",
		"plans",
		"vertex",
		"credits",
		"pricing"
	],
	login: [
		"sign-in",
		"signin",
		"authenticate",
		"authentication",
		"oauth",
		"account"
	],
	signin: [
		"sign-in",
		"login",
		"authenticate",
		"authentication",
		"oauth"
	],
	"sign-in": [
		"login",
		"signin",
		"authenticate",
		"authentication",
		"oauth"
	],
	vpc: [
		"vpc-sc",
		"security",
		"networking",
		"psc",
		"perimeter",
		"enterprise"
	],
	"vpc-sc": [
		"vpc",
		"security",
		"perimeter",
		"exfiltration",
		"enterprise"
	],
	workspace: [
		"google",
		"projects",
		"worktrees",
		"company",
		"account",
		"domain",
		"workspaces"
	],
	workspaces: [
		"projects",
		"worktrees",
		"workspace",
		"folders",
		"multi-root"
	],
	swarm: [
		"swarms",
		"multi-agent",
		"teamwork",
		"subagents",
		"parallel",
		"orchestration"
	],
	swarms: [
		"swarm",
		"multi-agent",
		"teamwork",
		"subagents",
		"parallel",
		"orchestration"
	],
	"agent-manager": [
		"side-panel",
		"agents",
		"overview",
		"conversations",
		"subagents"
	],
	acp: [
		"agent-client-protocol",
		"zed",
		"jetbrains",
		"android-studio",
		"extensions",
		"editors"
	],
	browser: [
		"subagents",
		"chrome",
		"recordings",
		"allowlist-denylist",
		"automation"
	],
	strict: [
		"permissions",
		"sandbox",
		"security",
		"enterprise",
		"settings"
	],
	knowledge: [
		"learn",
		"rules",
		"skills",
		"memory",
		"agents.md",
		"context"
	],
	conversation: [
		"conversations",
		"resume",
		"history",
		"rewind",
		"compact",
		"search"
	],
	conversations: [
		"conversation",
		"resume",
		"history",
		"rewind",
		"compact",
		"clean",
		"search"
	],
	troubleshoot: [
		"troubleshooting",
		"diagnostics",
		"logs",
		"cli.log",
		"error",
		"faq"
	],
	troubleshooting: [
		"troubleshoot",
		"diagnostics",
		"logs",
		"cli.log",
		"error",
		"faq"
	],
	voice: [
		"dictate",
		"dictation",
		"microphone",
		"speech",
		"record",
		"mic-serve",
		"antigravity_mic",
		"transcription",
		"audio",
		"ptt"
	],
	dictate: [
		"voice",
		"dictation",
		"microphone",
		"speech",
		"mic-serve",
		"ssh",
		"antigravity_mic",
		"audio",
		"ptt"
	],
	dictation: [
		"voice",
		"dictate",
		"microphone",
		"speech",
		"mic-serve",
		"f5",
		"audio",
		"ptt"
	],
	microphone: [
		"voice",
		"dictation",
		"dictate",
		"mic-serve",
		"antigravity_mic",
		"speech",
		"audio",
		"mic"
	],
	speech: [
		"voice",
		"dictation",
		"transcription",
		"microphone",
		"audio"
	],
	talk: [
		"voice",
		"dictate",
		"dictation",
		"speech",
		"audio",
		"microphone",
		"mic-serve"
	],
	devbox: [
		"ssh",
		"remote",
		"remote-auth",
		"mic-serve",
		"voice",
		"workstation",
		"headless"
	],
	ssh: [
		"remote-auth",
		"mic-serve",
		"voice",
		"headless",
		"keyring",
		"troubleshooting",
		"remote"
	],
	quota: [
		"usage",
		"credits",
		"plans",
		"limits",
		"rate",
		"tokens",
		"overages",
		"refresh",
		"cost",
		"budget",
		"spend",
		"limit"
	],
	quotas: [
		"usage",
		"credits",
		"plans",
		"limits",
		"rate",
		"tokens",
		"overages",
		"cost",
		"budget",
		"spend"
	],
	billing: [
		"plans",
		"credits",
		"overages",
		"quota",
		"usage",
		"ultra",
		"pro",
		"cost",
		"budget"
	],
	cost: [
		"credits",
		"plans",
		"usage",
		"quota",
		"tokens",
		"overages",
		"spend",
		"budget",
		"limit"
	],
	burning: [
		"spend",
		"cost",
		"budget",
		"limit",
		"credits",
		"quota",
		"overages",
		"usage"
	],
	burn: [
		"spend",
		"cost",
		"budget",
		"limit",
		"credits",
		"quota",
		"overages",
		"usage"
	],
	spending: [
		"spend",
		"cost",
		"budget",
		"limit",
		"credits",
		"quota",
		"overages",
		"usage"
	],
	overages: [
		"credits",
		"plans",
		"quota",
		"usage",
		"lowbalancethreshold",
		"cost",
		"spend"
	],
	tokens: [
		"usage",
		"compact",
		"context",
		"quota",
		"credits",
		"usage_metadata",
		"cost"
	],
	compact: [
		"compaction",
		"summarize",
		"context",
		"history",
		"tokens",
		"slash-commands"
	],
	summarize: [
		"compact",
		"compaction",
		"context",
		"history",
		"slash-commands"
	],
	sandbox: [
		"seatbelt",
		"bubblewrap",
		"bwrap",
		"isolation",
		"container",
		"containerize",
		"filesystem",
		"apparmor"
	],
	containerize: [
		"sandbox",
		"seatbelt",
		"bubblewrap",
		"bwrap",
		"isolation",
		"filesystem"
	],
	seatbelt: [
		"sandbox",
		"macos",
		"sandbox-exec",
		"isolation",
		"filesystem"
	],
	bubblewrap: [
		"sandbox",
		"bwrap",
		"linux",
		"ubuntu",
		"apparmor",
		"userns",
		"troubleshooting"
	],
	bwrap: [
		"sandbox",
		"bubblewrap",
		"linux",
		"ubuntu",
		"apparmor",
		"troubleshooting"
	],
	ubuntu: [
		"troubleshooting",
		"sandbox",
		"bubblewrap",
		"bwrap",
		"apparmor",
		"userns"
	],
	isolation: [
		"sandbox",
		"seatbelt",
		"bubblewrap",
		"bwrap",
		"separate-chrome-profile"
	],
	изолировать: [
		"sandbox",
		"containerize",
		"isolation",
		"filesystem",
		"seatbelt",
		"bubblewrap"
	],
	allowlist: [
		"denylist",
		"allowlist-denylist",
		"badurlschecker",
		"blocklist",
		"filter",
		"domains",
		"malicious",
		"url"
	],
	denylist: [
		"allowlist",
		"allowlist-denylist",
		"badurlschecker",
		"blocklist",
		"filter",
		"domains",
		"malicious",
		"url"
	],
	blocklist: [
		"allowlist-denylist",
		"denylist",
		"allowlist",
		"badurlschecker",
		"malicious",
		"url",
		"domains"
	],
	malicious: [
		"allowlist-denylist",
		"denylist",
		"allowlist",
		"badurlschecker",
		"url",
		"filter"
	],
	firewall: [
		"allowlist-denylist",
		"sandbox",
		"allowlist",
		"denylist",
		"network"
	],
	cookies: [
		"separate-chrome-profile",
		"chrome",
		"profile",
		"browser",
		"isolated",
		"privacy"
	],
	privacy: [
		"separate-chrome-profile",
		"chrome",
		"profile",
		"permissions",
		"faq"
	],
	cursor: [
		"tab",
		"tab-to-jump",
		"tab-to-import",
		"supercomplete",
		"jump",
		"edit"
	],
	jump: [
		"tab",
		"tab-to-jump",
		"cursor",
		"next",
		"edit"
	],
	import: [
		"tab-to-import",
		"tab",
		"gcli-migration",
		"resume",
		"plugin"
	],
	missing: [
		"tab-to-import",
		"tab",
		"import",
		"supercomplete"
	],
	typing: [
		"tab",
		"tab-to-import",
		"supercomplete",
		"autocomplete"
	],
	autocomplete: [
		"tab",
		"supercomplete",
		"tab-to-jump",
		"tab-to-import"
	],
	env: [
		"permissions",
		"deny",
		"read",
		"edit",
		"settings",
		"secret",
		"secrets",
		"credentials",
		"strict"
	],
	credentials: [
		"secrets",
		"secret",
		"env",
		"strict",
		"security",
		"keys",
		"permissions",
		"adc",
		"enterprise"
	],
	secrets: [
		"credentials",
		"secret",
		"env",
		"strict",
		"security",
		"keys",
		"permissions"
	],
	secret: [
		"secrets",
		"credentials",
		"env",
		"strict",
		"security",
		"keys",
		"permissions"
	],
	yolo: [
		"dangerously-skip-permissions",
		"permissions",
		"auto",
		"turbo"
	],
	approve: [
		"permissions",
		"policies",
		"ask_user",
		"allow",
		"review"
	],
	block: [
		"hooks",
		"permissions",
		"denylist",
		"allowlist-denylist",
		"exit",
		"pretooluse"
	],
	validation: [
		"hooks",
		"pretooluse",
		"exit",
		"pydantic",
		"structured-output"
	],
	hook: [
		"hooks",
		"pretooluse",
		"posttooluse",
		"sessionstart",
		"pre_turn",
		"on_tool_error",
		"lifecycle"
	],
	hooks: [
		"pretooluse",
		"posttooluse",
		"sessionstart",
		"hooks.json",
		"pre_turn",
		"lifecycle"
	],
	offline: [
		"local-models",
		"litert",
		"litertagentconfig",
		"ollama",
		"localopenaiagentconfig",
		"gemma"
	],
	ollama: [
		"local-models",
		"localopenaiagentconfig",
		"vllm",
		"lmstudio",
		"openai"
	],
	vllm: [
		"local-models",
		"localopenaiagentconfig",
		"ollama"
	],
	litert: [
		"local-models",
		"litertagentconfig",
		"gemma",
		"on-device",
		"offline"
	],
	okta: [
		"enterprise",
		"byoid",
		"wif",
		"sso",
		"workforce",
		"identity",
		"federation"
	],
	sso: [
		"enterprise",
		"byoid",
		"wif",
		"okta",
		"workforce",
		"identity"
	],
	byoid: [
		"enterprise",
		"wif",
		"sso",
		"okta",
		"workforce",
		"identity"
	],
	adc: [
		"enterprise",
		"agy_adc_auth",
		"enableadc",
		"credentials"
	],
	shortcuts: [
		"keybindings",
		"using",
		"hotkeys",
		"keymap",
		"settings"
	],
	hotkeys: [
		"keybindings",
		"using",
		"shortcuts",
		"keymap",
		"settings"
	],
	keymap: [
		"keybindings",
		"using",
		"shortcuts",
		"hotkeys",
		"vim-editor-mode"
	],
	modal: [
		"vim-editor-mode",
		"vim",
		"viminsertfirst",
		"keybindings"
	],
	vi: [
		"vim-editor-mode",
		"vim",
		"viminsertfirst",
		"keybindings"
	],
	vim: [
		"vim-editor-mode",
		"viminsertfirst",
		"editormode"
	],
	rewrite: [
		"boost",
		"prompt",
		"refine",
		"expand",
		"improve"
	],
	improve: [
		"boost",
		"prompt",
		"refine",
		"expand"
	],
	image: [
		"nano-banana-pro",
		"nano",
		"banana",
		"generate_image",
		"mockups",
		"diagrams",
		"screenshots"
	],
	mockups: [
		"nano-banana-pro",
		"nano",
		"banana",
		"visualizing",
		"generate_image",
		"image",
		"diagrams"
	],
	diagrams: [
		"nano-banana-pro",
		"nano",
		"banana",
		"visualizing",
		"generate_image",
		"architecture"
	],
	worktree: [
		"projects",
		"worktrees",
		"branches",
		"parallel",
		"faq",
		"git"
	],
	worktrees: [
		"projects",
		"worktree",
		"branches",
		"parallel",
		"faq",
		"git"
	],
	parallel: [
		"worktrees",
		"worktree",
		"projects",
		"branches",
		"subagents",
		"faq"
	],
	uncommitted: [
		"diff",
		"vcs",
		"review",
		"comments",
		"git",
		"steering"
	],
	continue: [
		"resume",
		"conversation",
		"switch",
		"importing",
		"antigravity"
	],
	desktop: [
		"resume",
		"importing",
		"antigravity",
		"remote-control"
	],
	remotely: [
		"remote-agents",
		"remote-control",
		"remote",
		"cloud",
		"ssh"
	],
	phone: [
		"remote-control",
		"mobile",
		"browser",
		"qr",
		"relay",
		"workstation"
	],
	mobile: [
		"android",
		"ios",
		"iphone",
		"ipad",
		"foldable",
		"phone"
	],
	android: [
		"mobile",
		"foldable",
		"pixel",
		"play"
	],
	ios: [
		"mobile",
		"iphone",
		"ipad",
		"ipados"
	],
	iphone: [
		"ios",
		"mobile",
		"ipad"
	],
	ipad: [
		"ipados",
		"ios",
		"mobile",
		"split"
	],
	foldable: [
		"android",
		"mobile",
		"pixel",
		"split"
	],
	workstation: [
		"remote-control",
		"phone",
		"mobile",
		"browser"
	],
	sleep: [
		"faq",
		"sleeping",
		"computer",
		"laptop",
		"prevent"
	],
	sleeping: [
		"faq",
		"sleep",
		"computer",
		"laptop",
		"prevent"
	],
	laptop: [
		"faq",
		"sleep",
		"sleeping",
		"remote-control"
	],
	pydantic: [
		"structured-output",
		"response_schema",
		"structured_output",
		"json",
		"schema"
	],
	proof: [
		"teamwork",
		"orchestration",
		"multi-agent",
		"verify",
		"critique",
		"math"
	],
	critique: [
		"teamwork",
		"orchestration",
		"multi-agent",
		"verify",
		"proof"
	],
	mcp: [
		"mcp_config",
		"mcpstdioserver",
		"mcpstreamablehttpserver",
		"serverurl",
		"stdio",
		"protocol"
	],
	subagent: [
		"subagents",
		"agents",
		"subagentconfig",
		"enable_subagents",
		"delegate"
	],
	kill: [
		"agents",
		"subagents",
		"manage",
		"tui"
	],
	bell: [
		"notification",
		"chime",
		"sound",
		"alert",
		"using",
		"terminal"
	],
	chime: [
		"bell",
		"notification",
		"sound",
		"using",
		"terminal"
	],
	sound: [
		"bell",
		"chime",
		"notification",
		"voice",
		"audio",
		"using"
	],
	hunks: [
		"review-changes-editor",
		"diff",
		"accept",
		"reject",
		"revert",
		"changes"
	],
	hunk: [
		"review-changes-editor",
		"diff",
		"accept",
		"reject",
		"revert",
		"changes"
	],
	clipboard: [
		"paste",
		"xclip",
		"wl-clipboard",
		"image",
		"troubleshooting"
	],
	paste: [
		"clipboard",
		"xclip",
		"wl-clipboard",
		"image",
		"troubleshooting"
	],
	glibc: [
		"troubleshooting",
		"2.28",
		"linux",
		"alpine",
		"musl",
		"ubuntu"
	],
	keyring: [
		"gnome-keyring",
		"keychain",
		"troubleshooting",
		"ssh",
		"headless",
		"remote-auth"
	],
	keychain: [
		"keyring",
		"gnome-keyring",
		"troubleshooting",
		"macos",
		"ssh"
	],
	mac: [
		"macos",
		"apple",
		"homebrew",
		"darwin"
	],
	stdin: [
		"pipe",
		"piped",
		"headless",
		"print",
		"prompting"
	],
	pipe: [
		"stdin",
		"piped",
		"headless",
		"print",
		"prompting"
	],
	gitignored: [
		"gitignore",
		"using",
		"picker",
		"mention",
		"files"
	],
	gitignore: [
		"gitignored",
		"using",
		"picker",
		"files"
	],
	caffeinate: [
		"sleep",
		"sleeping",
		"faq",
		"laptop",
		"prevent"
	],
	corrections: [
		"learn",
		"rules",
		"skills",
		"memory",
		"permanent"
	],
	remember: [
		"learn",
		"rules",
		"memory",
		"persistent",
		"agents.md",
		"gemini.md"
	],
	autonomous: [
		"goal",
		"subagents",
		"headless",
		"loop",
		"noninteractive"
	],
	pricing: [
		"plans",
		"credits",
		"cost",
		"tier",
		"free",
		"pro",
		"ultra",
		"quota"
	],
	price: [
		"plans",
		"pricing",
		"credits",
		"cost",
		"tier",
		"quota"
	],
	tiers: [
		"plans",
		"pricing",
		"credits",
		"pro",
		"ultra",
		"free"
	],
	rate: [
		"plans",
		"quota",
		"limits",
		"usage",
		"credits",
		"refresh"
	],
	chromeos: [
		"chromebook",
		"cros",
		"crostini",
		"linux",
		"download",
		"web",
		"getting-started",
		"install",
		"troubleshooting"
	],
	chromebook: [
		"chromeos",
		"cros",
		"crostini",
		"linux",
		"download",
		"web",
		"getting-started",
		"install",
		"troubleshooting"
	],
	cros: [
		"chromeos",
		"chromebook",
		"crostini",
		"linux",
		"download"
	],
	crostini: [
		"chromeos",
		"chromebook",
		"linux",
		"terminal",
		"download"
	],
	googlebook: [
		"chromeos",
		"chromebook",
		"play",
		"store",
		"getting-started",
		"install"
	],
	btw: [
		"side",
		"question",
		"ephemeral",
		"interrupting",
		"cluttering",
		"aside",
		"tangential"
	],
	ephemeral: [
		"btw",
		"side",
		"question",
		"temporary",
		"branch"
	],
	clutter: [
		"btw",
		"cluttering",
		"side",
		"question",
		"ephemeral",
		"compact"
	],
	cluttering: [
		"btw",
		"clutter",
		"side",
		"question",
		"ephemeral",
		"compact"
	],
	tangential: [
		"btw",
		"side",
		"question",
		"ephemeral",
		"aside"
	],
	aside: [
		"btw",
		"side",
		"question",
		"ephemeral",
		"tangential"
	],
	effort: [
		"reasoning",
		"thinking",
		"budget",
		"depth",
		"level",
		"thoroughness",
		"xhigh"
	],
	think: [
		"effort",
		"thinking",
		"reasoning",
		"budget",
		"depth",
		"thoughts"
	],
	thinks: [
		"effort",
		"thinking",
		"reasoning",
		"budget",
		"depth"
	],
	thinking: [
		"effort",
		"reasoning",
		"budget",
		"depth",
		"level",
		"thoughts"
	],
	reasoning: [
		"effort",
		"thinking",
		"budget",
		"depth",
		"level",
		"models"
	],
	depth: [
		"effort",
		"reasoning",
		"thinking",
		"budget",
		"level",
		"thoroughness"
	],
	thoroughness: [
		"effort",
		"reasoning",
		"thinking",
		"budget",
		"depth",
		"level"
	],
	breakdown: [
		"context",
		"tokens",
		"usage",
		"capacity",
		"window",
		"panel"
	],
	capacity: [
		"context",
		"window",
		"tokens",
		"free",
		"usage",
		"limit"
	],
	consumption: [
		"context",
		"tokens",
		"usage",
		"breakdown",
		"window",
		"quota"
	],
	playbook: [
		"skills",
		"playbooks",
		"workflows",
		"instructions",
		"rules"
	],
	playbooks: [
		"skills",
		"playbook",
		"workflows",
		"instructions",
		"rules"
	],
	reusable: [
		"skills",
		"workflows",
		"instructions",
		"folders",
		"directories"
	],
	folders: [
		"skills",
		"directories",
		"reusable",
		"workspaces",
		"projects"
	],
	awake: [
		"sleep",
		"sleeping",
		"faq",
		"laptop",
		"caffeinate",
		"prevent"
	],
	touch: [
		"permissions",
		"read",
		"edit",
		"deny",
		"secret",
		"secrets"
	],
	touching: [
		"permissions",
		"read",
		"edit",
		"deny",
		"secret",
		"secrets"
	],
	specialist: [
		"subagents",
		"subagent",
		"agents",
		"delegate",
		"parallel"
	],
	helper: [
		"subagents",
		"subagent",
		"agents",
		"delegate",
		"parallel"
	],
	worker: [
		"subagents",
		"subagent",
		"agents",
		"background",
		"parallel"
	],
	customisation: [
		"customization",
		"customize",
		"customise",
		"agent-settings",
		"settings",
		"rules",
		"skills",
		"keybindings"
	],
	customization: [
		"customisation",
		"customize",
		"customise",
		"agent-settings",
		"settings",
		"rules",
		"skills",
		"keybindings"
	],
	customise: [
		"customize",
		"customization",
		"customisation",
		"keybindings",
		"using",
		"agent-settings",
		"settings"
	],
	customize: [
		"customise",
		"customization",
		"customisation",
		"keybindings",
		"using",
		"agent-settings",
		"settings"
	],
	behaviour: [
		"behavior",
		"rules",
		"steering",
		"agent-settings",
		"personas",
		"instructions"
	],
	behavior: [
		"behaviour",
		"rules",
		"steering",
		"agent-settings",
		"personas",
		"instructions"
	],
	authorisation: [
		"authorization",
		"authorize",
		"authorise",
		"permissions",
		"authentication",
		"auth",
		"install",
		"enterprise"
	],
	authorization: [
		"authorisation",
		"authorize",
		"authorise",
		"permissions",
		"authentication",
		"auth",
		"install",
		"enterprise"
	],
	authorise: [
		"authorize",
		"authorisation",
		"authorization",
		"permissions"
	],
	authorize: [
		"authorise",
		"authorization",
		"authorisation",
		"permissions"
	],
	colour: [
		"color",
		"colors",
		"colours",
		"theme",
		"display",
		"rendering",
		"statusline",
		"using",
		"agent-settings"
	],
	color: [
		"colour",
		"colors",
		"colours",
		"theme",
		"display",
		"rendering",
		"statusline",
		"using",
		"agent-settings"
	],
	colours: [
		"colors",
		"color",
		"colour",
		"theme",
		"display",
		"statusline"
	],
	colors: [
		"colours",
		"color",
		"colour",
		"theme",
		"display",
		"statusline"
	],
	organisation: [
		"organization",
		"organize",
		"organise",
		"enterprise",
		"administrator",
		"governance",
		"strict-mode"
	],
	organization: [
		"organisation",
		"organize",
		"organise",
		"enterprise",
		"administrator",
		"governance",
		"strict-mode"
	],
	organise: [
		"organize",
		"organisation",
		"organization",
		"enterprise"
	],
	organize: [
		"organise",
		"organization",
		"organisation",
		"enterprise"
	],
	initialise: [
		"initialize",
		"initialization",
		"initialisation",
		"install"
	],
	initialize: [
		"initialise",
		"initialization",
		"initialisation",
		"install"
	],
	initialisation: [
		"initialization",
		"initialize",
		"initialise",
		"install"
	],
	initialization: [
		"initialisation",
		"initialize",
		"initialise",
		"install"
	],
	analyse: [
		"analyze",
		"diagnostics",
		"troubleshooting"
	],
	analyze: [
		"analyse",
		"diagnostics",
		"troubleshooting"
	],
	licence: [
		"license",
		"licensing",
		"authentication",
		"plans",
		"enterprise"
	],
	license: [
		"licence",
		"licensing",
		"authentication",
		"plans",
		"enterprise"
	],
	catalogue: [
		"catalog",
		"marketplace",
		"plugins"
	],
	catalog: [
		"catalogue",
		"marketplace",
		"plugins"
	],
	dialogue: [
		"dialog",
		"conversation",
		"prompting"
	],
	dialog: [
		"dialogue",
		"conversation",
		"prompting"
	],
	cancelled: [
		"canceled",
		"cancel",
		"abort",
		"interrupt"
	],
	canceled: [
		"cancelled",
		"cancel",
		"abort",
		"interrupt"
	],
	labelled: [
		"labeled",
		"label",
		"labels"
	],
	labeled: [
		"labelled",
		"label",
		"labels"
	],
	modelling: [
		"modeling",
		"models",
		"model"
	],
	modeling: [
		"modelling",
		"models",
		"model"
	],
	permessi: [
		"autorizzazioni",
		"autorizzazione",
		"permissions",
		"permission",
		"permission-settings"
	],
	permesso: [
		"autorizzazioni",
		"autorizzazione",
		"permissions",
		"permission",
		"permission-settings"
	],
	autorizzazioni: [
		"permessi",
		"autorizzazione",
		"permissions",
		"permission",
		"permission-settings"
	],
	autorizzazione: [
		"autorizzazioni",
		"permessi",
		"permissions",
		"permission",
		"permission-settings"
	],
	autorisation: [
		"autorisations",
		"permissions",
		"permission",
		"permission-settings"
	],
	autorisations: [
		"autorisation",
		"permissions",
		"permission",
		"permission-settings"
	],
	permissão: [
		"permissões",
		"permissoes",
		"permissions",
		"permission",
		"permission-settings"
	],
	permissao: [
		"permissão",
		"permissões",
		"permissoes",
		"permissions",
		"permission",
		"permission-settings"
	],
	permissões: [
		"permissão",
		"permissao",
		"permissions",
		"permission",
		"permission-settings"
	],
	permissoes: [
		"permissão",
		"permissao",
		"permissões",
		"permissions",
		"permission",
		"permission-settings"
	],
	permisos: [
		"permissions",
		"permission",
		"permission-settings"
	],
	uprawnień: [
		"uprawnienia",
		"uprawnien",
		"permissions",
		"permission",
		"permission-settings"
	],
	uprawnien: [
		"uprawnień",
		"uprawnienia",
		"permissions",
		"permission",
		"permission-settings"
	],
	uprawnienia: [
		"uprawnień",
		"uprawnien",
		"permissions",
		"permission",
		"permission-settings"
	],
	berechtigungseinstellungen: [
		"permission-settings",
		"permissions",
		"berechtigungen",
		"agent-settings"
	],
	berechtigungen: [
		"permissions",
		"permission",
		"berechtigungseinstellungen",
		"permission-settings"
	],
	tastaturkürzel: [
		"tastenkombinationen",
		"keybindings",
		"shortcuts",
		"using"
	],
	tastaturkuerzel: [
		"tastenkombinationen",
		"keybindings",
		"shortcuts",
		"using"
	],
	tastenkombinationen: [
		"tastaturkürzel",
		"keybindings",
		"shortcuts",
		"using"
	],
	atajos: [
		"keybindings",
		"shortcuts",
		"teclado",
		"using"
	],
	atalhos: [
		"keybindings",
		"shortcuts",
		"teclado",
		"using"
	],
	raccourcis: [
		"keybindings",
		"shortcuts",
		"clavier",
		"using"
	],
	scorciatoie: [
		"keybindings",
		"shortcuts",
		"tastiera",
		"using"
	],
	skróty: [
		"keybindings",
		"shortcuts",
		"klawiszowe",
		"using"
	],
	skroty: [
		"keybindings",
		"shortcuts",
		"klawiszowe",
		"skróty",
		"using"
	],
	fähigkeiten: [
		"skills",
		"skill",
		"agent-skills",
		"agenten-skills"
	],
	faehigkeiten: [
		"skills",
		"skill",
		"agent-skills",
		"agenten-skills"
	],
	fähigkeit: [
		"skills",
		"skill",
		"agent-skills",
		"agenten-skills",
		"fähigkeiten"
	],
	faehigkeit: [
		"skills",
		"skill",
		"agent-skills",
		"agenten-skills",
		"fähigkeiten"
	],
	habilidades: [
		"skills",
		"skill",
		"agent-skills",
		"habilidad"
	],
	habilidad: [
		"skills",
		"skill",
		"agent-skills",
		"habilidades"
	],
	habilidade: [
		"skills",
		"skill",
		"agent-skills",
		"habilidades"
	],
	compétences: [
		"skills",
		"skill",
		"agent-skills",
		"compétence"
	],
	competences: [
		"skills",
		"skill",
		"agent-skills",
		"compétences",
		"compétence"
	],
	compétence: [
		"skills",
		"skill",
		"agent-skills",
		"compétences"
	],
	competence: [
		"skills",
		"skill",
		"agent-skills",
		"compétences",
		"compétence"
	],
	competenze: [
		"skills",
		"skill",
		"agent-skills",
		"competenza",
		"abilità"
	],
	competenza: [
		"skills",
		"skill",
		"agent-skills",
		"competenze",
		"abilità"
	],
	abilità: [
		"skills",
		"skill",
		"agent-skills",
		"competenze",
		"abilita"
	],
	abilita: [
		"skills",
		"skill",
		"agent-skills",
		"competenze",
		"abilità"
	],
	umiejętności: [
		"skills",
		"skill",
		"agent-skills",
		"umiejętność"
	],
	umiejetnosci: [
		"skills",
		"skill",
		"agent-skills",
		"umiejętności",
		"umiejętność"
	],
	umiejętność: [
		"skills",
		"skill",
		"agent-skills",
		"umiejętności"
	],
	umiejetnosc: [
		"skills",
		"skill",
		"agent-skills",
		"umiejętności",
		"umiejętność"
	],
	スキル: [
		"skills",
		"skill",
		"agent-skills",
		"エージェントスキル"
	],
	エージェントスキル: [
		"skills",
		"skill",
		"agent-skills",
		"スキル"
	],
	스킬: [
		"skills",
		"skill",
		"agent-skills"
	],
	技能: [
		"skills",
		"skill",
		"agent-skills"
	],
	कौशल: [
		"skills",
		"skill",
		"agent-skills",
		"स्किल्स"
	],
	स्किल: [
		"skills",
		"skill",
		"agent-skills",
		"स्किल्स",
		"कौशल"
	],
	benutzerdefinierte: [
		"eigene",
		"custom",
		"subagents",
		"subagenten"
	],
	subagenci: [
		"podagenci",
		"podagentów",
		"podagentow",
		"subagents",
		"subagent",
		"custom-subagents"
	],
	podagenci: [
		"subagenci",
		"subagents",
		"subagent",
		"custom-subagents"
	],
	subagentes: [
		"subagents",
		"subagent",
		"custom-subagents"
	],
	subagenten: [
		"subagents",
		"subagent",
		"eigene",
		"custom-subagents"
	],
	versión: [
		"changelog",
		"releases",
		"cambios",
		"registro"
	],
	cambios: [
		"changelog",
		"releases",
		"versión",
		"version"
	],
	estricto: [
		"strict-mode",
		"strict",
		"sandbox",
		"security"
	],
	piaskownicy: [
		"sandbox",
		"piaskownica",
		"terminal-sandbox-mode"
	],
	piaskownica: [
		"sandbox",
		"piaskownicy",
		"terminal-sandbox-mode"
	],
	キーボードショートカット: [
		"keybindings",
		"shortcuts",
		"using",
		"keymap",
		"ショートカット"
	],
	ショートカット: [
		"keybindings",
		"shortcuts",
		"using",
		"keymap",
		"キーボード"
	],
	キーボード: [
		"keybindings",
		"shortcuts",
		"using",
		"keymap"
	],
	サブエージェント: [
		"subagents",
		"subagent",
		"custom-subagents",
		"agent"
	],
	カスタムサブエージェント: [
		"subagents",
		"subagent",
		"custom-subagents",
		"カスタム"
	],
	サンドボックス: [
		"sandbox",
		"terminal-sandbox-mode",
		"seatbelt",
		"bwrap"
	],
	ブラウザ: [
		"browser",
		"chrome",
		"subagents",
		"separate-chrome-profile"
	],
	自動化: [
		"automations",
		"automation",
		"schedule",
		"browser",
		"headless"
	],
	変更履歴: [
		"changelog",
		"releases",
		"リリースノート",
		"version"
	],
	リリースノート: [
		"changelog",
		"releases",
		"変更履歴",
		"version"
	],
	代理: [
		"agent",
		"agents",
		"agent-settings",
		"subagents",
		"智能体"
	],
	智能体: [
		"代理",
		"agent",
		"agents",
		"skills",
		"subagents"
	],
	智能体技能: [
		"skills",
		"skill",
		"agent-skills",
		"技能"
	],
	代理技能: [
		"skills",
		"skill",
		"agent-skills",
		"技能"
	],
	子代理: [
		"subagents",
		"subagent",
		"custom-subagents",
		"子智能体"
	],
	子智能体: [
		"subagents",
		"subagent",
		"custom-subagents",
		"子代理"
	],
	自定义子代理: [
		"subagents",
		"subagent",
		"custom-subagents"
	],
	自定义子智能体: [
		"subagents",
		"subagent",
		"custom-subagents",
		"子代理"
	],
	代理设置: [
		"agent-settings",
		"settings",
		"agent",
		"设置"
	],
	沙盒: [
		"沙箱",
		"sandbox",
		"terminal-sandbox-mode",
		"终端沙箱"
	],
	沙箱: [
		"沙盒",
		"sandbox",
		"terminal-sandbox-mode",
		"终端沙箱"
	],
	终端沙盒: [
		"终端沙箱",
		"sandbox",
		"terminal-sandbox-mode"
	],
	配置: [
		"设置",
		"settings",
		"agent-settings",
		"permissions",
		"config"
	],
	权限: [
		"permissions",
		"security",
		"allow",
		"deny",
		"approval-mode"
	],
	补全: [
		"tab",
		"supercomplete",
		"autocomplete",
		"completion",
		"代码补全"
	],
	代码补全: [
		"tab",
		"supercomplete",
		"autocomplete",
		"completion"
	],
	身份验证: [
		"身份认证",
		"验证",
		"认证",
		"auth",
		"authentication",
		"install",
		"login"
	],
	身份认证: [
		"身份验证",
		"验证",
		"认证",
		"auth",
		"authentication",
		"install",
		"login"
	],
	验证: [
		"认证",
		"身份认证",
		"身份验证",
		"auth",
		"install"
	],
	浏览器: [
		"browser",
		"chrome",
		"subagents",
		"separate-chrome-profile"
	],
	自动化: [
		"browser",
		"automation",
		"headless",
		"chrome"
	],
	浏览器自动化: [
		"browser",
		"chrome",
		"subagents",
		"浏览器",
		"自动化"
	],
	快捷键: [
		"keybindings",
		"shortcuts",
		"using",
		"keymap"
	],
	更新日志: [
		"changelog",
		"releases",
		"版本",
		"发布说明"
	],
	代理程式: [
		"agent",
		"agents",
		"agent-settings",
		"subagents"
	],
	子代理程式: [
		"subagents",
		"subagent",
		"custom-subagents"
	],
	自訂子代理程式: [
		"subagents",
		"subagent",
		"custom-subagents"
	],
	代理程式設定: [
		"agent-settings",
		"settings",
		"agent",
		"設定"
	],
	終端機沙盒: [
		"終端機沙箱",
		"sandbox",
		"terminal-sandbox-mode"
	],
	權限: [
		"permissions",
		"security",
		"allow",
		"deny",
		"approval-mode"
	],
	驗證: [
		"認證",
		"身分驗證",
		"auth",
		"authentication",
		"install",
		"login"
	],
	瀏覽器: [
		"browser",
		"chrome",
		"subagents",
		"separate-chrome-profile"
	],
	瀏覽器自動化: [
		"browser",
		"chrome",
		"subagents",
		"瀏覽器",
		"自動化"
	],
	快速鍵: [
		"keybindings",
		"shortcuts",
		"using",
		"keymap"
	],
	變更記錄: [
		"changelog",
		"releases",
		"版本"
	],
	단축키: [
		"keybindings",
		"shortcuts",
		"using",
		"keymap",
		"키보드"
	],
	키보드: [
		"keybindings",
		"shortcuts",
		"using",
		"단축키"
	],
	서브에이전트: [
		"subagents",
		"subagent",
		"custom-subagents",
		"하위에이전트"
	],
	샌드박스: [
		"sandbox",
		"terminal-sandbox-mode",
		"터미널"
	],
	브라우저: [
		"browser",
		"chrome",
		"subagents",
		"separate-chrome-profile"
	],
	자동화: [
		"browser",
		"automation",
		"headless",
		"chrome"
	],
	인증: [
		"auth",
		"authentication",
		"install",
		"설치",
		"login"
	],
	설치: [
		"install",
		"installation",
		"getting-started",
		"인증"
	],
	권한: [
		"permissions",
		"security",
		"approval-mode",
		"설정"
	],
	변경로그: [
		"changelog",
		"releases",
		"릴리스"
	],
	เอเจนต์: [
		"agent",
		"agents",
		"agent-settings",
		"subagents"
	],
	ซับเอเจนต์: [
		"subagents",
		"subagent",
		"custom-subagents",
		"เอเจนต์ย่อย"
	],
	แซนด์บ็อกซ์: ["sandbox", "terminal-sandbox-mode"],
	แซนด์บ็อกซ์เทอร์มินัล: ["sandbox", "terminal-sandbox-mode"],
	การตั้งค่าเอเจนต์: [
		"agent-settings",
		"settings",
		"agent"
	],
	การตั้งค่าสิทธิ์: [
		"permissions",
		"agent-settings",
		"approval-mode"
	],
	สิทธิ์: [
		"permissions",
		"security",
		"approval-mode"
	],
	ทักษะ: [
		"skills",
		"skill",
		"agent-skills"
	],
	การติดตั้ง: [
		"install",
		"installation",
		"getting-started",
		"auth"
	],
	การยืนยันตัวตน: [
		"auth",
		"authentication",
		"install",
		"login"
	],
	คีย์ลัด: [
		"keybindings",
		"shortcuts",
		"using",
		"keymap"
	],
	เบราว์เซอร์: [
		"browser",
		"chrome",
		"subagents"
	],
	บันทึกการเปลี่ยนแปลง: ["changelog", "releases"],
	एजेंट: [
		"agent",
		"agents",
		"agent-settings",
		"subagents"
	],
	"सब-एजेंट": [
		"subagents",
		"subagent",
		"custom-subagents",
		"सबएजेंट"
	],
	सबएजेंट: [
		"subagents",
		"subagent",
		"custom-subagents",
		"सब-एजेंट"
	],
	सैंडबॉक्स: ["sandbox", "terminal-sandbox-mode"],
	सेटिंग्स: [
		"settings",
		"agent-settings",
		"सेटिंग"
	],
	अनुमति: [
		"permissions",
		"security",
		"approval-mode",
		"अनुमतियां"
	],
	अनुमतियां: [
		"permissions",
		"security",
		"approval-mode",
		"अनुमति"
	],
	स्किल्स: [
		"skills",
		"skill",
		"agent-skills",
		"कौशल"
	],
	इंस्टॉलेशन: [
		"install",
		"installation",
		"getting-started",
		"प्रमाणीकरण"
	],
	ऑथेंटिकेशन: [
		"प्रमाणीकरण",
		"auth",
		"authentication",
		"install",
		"इंस्टॉलेशन"
	],
	प्रमाणीकरण: [
		"ऑथेंटिकेशन",
		"auth",
		"authentication",
		"install",
		"इंस्टॉलेशन"
	],
	शॉर्टकट: [
		"keybindings",
		"shortcuts",
		"using",
		"keymap"
	],
	ब्राउज़र: [
		"browser",
		"chrome",
		"subagents"
	],
	ऑटोमेशन: [
		"browser",
		"automation",
		"headless",
		"chrome"
	],
	चेंजलॉग: ["changelog", "releases"],
	pengaturan: [
		"setelan",
		"settings",
		"agent-settings",
		"konfigurasi"
	],
	setelan: [
		"pengaturan",
		"settings",
		"agent-settings",
		"konfigurasi"
	],
	agen: [
		"agent",
		"agents",
		"skills",
		"subagents",
		"rules"
	],
	subagen: [
		"subagents",
		"subagent",
		"custom-subagents",
		"sub-agen"
	],
	"sub-agen": [
		"subagents",
		"subagent",
		"custom-subagents",
		"subagen"
	],
	"sub-agenti": [
		"subagents",
		"subagent",
		"custom-subagents",
		"subagenti"
	],
	subagenti: [
		"subagents",
		"subagent",
		"custom-subagents",
		"sub-agenti"
	],
	"sous-agents": [
		"subagents",
		"subagent",
		"custom-subagents"
	],
	"sub-agenten": [
		"subagents",
		"subagent",
		"custom-subagents",
		"subagenten"
	],
	keterampilan: [
		"skills",
		"skill",
		"agent-skills",
		"keahlian"
	],
	keahlian: [
		"skills",
		"skill",
		"agent-skills",
		"keterampilan"
	],
	izin: [
		"permissions",
		"permission",
		"sandbox",
		"security",
		"approval-mode"
	],
	instalasi: [
		"install",
		"installation",
		"getting-started",
		"autentikasi"
	],
	autentikasi: [
		"auth",
		"authentication",
		"install",
		"instalasi",
		"login"
	],
	pintasan: [
		"keybindings",
		"shortcuts",
		"using",
		"keymap"
	],
	otomatisasi: [
		"browser",
		"automation",
		"headless",
		"chrome"
	],
	fernsteuerung: [
		"remote",
		"control",
		"remote-control"
	],
	remoto: [
		"remote",
		"control",
		"remote-control"
	],
	remota: [
		"remote",
		"control",
		"remote-control"
	],
	controllo: [
		"control",
		"remote",
		"remote-control"
	],
	controle: [
		"control",
		"remote",
		"remote-control"
	],
	contrôle: [
		"control",
		"remote",
		"remote-control"
	],
	distance: [
		"remote",
		"control",
		"remote-control"
	],
	रिमोट: [
		"remote",
		"control",
		"remote-control"
	],
	कंट्रोल: [
		"control",
		"remote",
		"remote-control"
	],
	kontrol: [
		"control",
		"remote",
		"remote-control"
	],
	jarak: [
		"remote",
		"control",
		"remote-control"
	],
	jauh: [
		"remote",
		"control",
		"remote-control"
	],
	リモートコントロール: [
		"remote",
		"control",
		"remote-control"
	],
	リモートエージェント: [
		"remote-agents",
		"remote",
		"agents",
		"agent"
	],
	リモート: [
		"remote",
		"remote-agents",
		"remote-control"
	],
	コントロール: [
		"control",
		"remote",
		"remote-control"
	],
	원격에이전트: [
		"remote-agents",
		"remote",
		"agents",
		"agent"
	],
	원격: [
		"remote",
		"remote-agents",
		"remote-control"
	],
	제어: [
		"control",
		"remote",
		"remote-control"
	],
	zdalne: [
		"remote",
		"control",
		"remote-control"
	],
	zdalny: [
		"remote",
		"control",
		"remote-control"
	],
	sterowanie: [
		"control",
		"remote",
		"remote-control"
	],
	การควบคุมระยะไกล: [
		"remote",
		"control",
		"remote-control"
	],
	ควบคุมระยะไกล: [
		"remote",
		"control",
		"remote-control"
	],
	ระยะไกล: [
		"remote",
		"control",
		"remote-control"
	],
	การควบคุม: [
		"control",
		"remote",
		"remote-control"
	],
	ควบคุม: [
		"control",
		"remote",
		"remote-control"
	],
	远程智能体: [
		"remote-agents",
		"remote",
		"agents",
		"agent"
	],
	远程代理: [
		"remote-agents",
		"remote",
		"agents",
		"agent"
	],
	远端智能体: [
		"remote-agents",
		"remote",
		"agents",
		"agent"
	],
	远程控制: [
		"remote",
		"control",
		"remote-control"
	],
	远程: [
		"remote",
		"remote-agents",
		"remote-control"
	],
	控制: [
		"control",
		"remote",
		"remote-control"
	],
	遠端智能體: [
		"remote-agents",
		"remote",
		"agents",
		"agent"
	],
	遠端代理程式: [
		"remote-agents",
		"remote",
		"agents",
		"agent"
	],
	遠端代理: [
		"remote-agents",
		"remote",
		"agents",
		"agent"
	],
	遠端控制: [
		"remote",
		"control",
		"remote-control"
	],
	遠端: [
		"remote",
		"remote-agents",
		"remote-control"
	],
	erste: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	schritte: [
		"started",
		"getting",
		"getting-started",
		"install"
	],
	primeros: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	pasos: [
		"started",
		"getting",
		"getting-started",
		"install"
	],
	primeiros: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	passos: [
		"started",
		"getting",
		"getting-started",
		"install"
	],
	premiers: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	iniziare: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	pierwsze: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	kroki: [
		"started",
		"getting",
		"getting-started",
		"install"
	],
	memulai: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	शुरुआत: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	เริ่มต้นใช้งาน: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	เริ่มต้น: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	はじめに: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	시작하기: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	快速入门: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	入门: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	快速入門: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	入門: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	"agenten-skills": [
		"agent skills",
		"skills",
		"agent-skills",
		"skill"
	],
	代理程式技能: [
		"agent skills",
		"skills",
		"skill",
		"agent-skills",
		"技能"
	],
	ทักษะของเอเจนต์: [
		"agent skills",
		"skills",
		"agent-skills",
		"skill"
	],
	ทักษะและกฎของเอเจนต์: [
		"agent skills",
		"skills",
		"rules",
		"agent-skills",
		"skill"
	],
	reglas: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	regla: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	regras: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	regra: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	règles: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	regles: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	règle: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	regle: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	regeln: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	regel: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	regole: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	regola: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	reguły: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	reguly: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	reguła: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	regula: [
		"rules",
		"rule",
		"instructions",
		"skills"
	],
	aturan: [
		"rules",
		"rule",
		"skills",
		"instructions"
	],
	नियम: [
		"rules",
		"rule",
		"skills",
		"instructions"
	],
	กฎ: [
		"rules",
		"rule",
		"skills",
		"instructions"
	],
	ルール: [
		"rules",
		"rule",
		"skills",
		"instructions"
	],
	규칙: [
		"rules",
		"rule",
		"skills",
		"instructions"
	],
	规则: [
		"rules",
		"rule",
		"skills",
		"instructions"
	],
	規則: [
		"rules",
		"rule",
		"skills",
		"instructions"
	],
	agente: [
		"agent",
		"agents",
		"skills",
		"subagents",
		"rules"
	],
	agentes: [
		"agents",
		"agent",
		"subagents",
		"skills",
		"rules"
	],
	agenten: [
		"agents",
		"agent",
		"subagents",
		"skills",
		"rules"
	],
	agenta: [
		"agent",
		"agents",
		"skills",
		"subagents",
		"rules"
	],
	에이전트: [
		"agent",
		"agents",
		"skills",
		"subagents"
	],
	エージェント: [
		"agent",
		"agents",
		"skills",
		"subagents"
	],
	personalizados: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	personalizado: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	personnalisés: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	personnalises: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	personnalisé: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	personnalise: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	"sous-agent": [
		"subagents",
		"subagent",
		"custom-subagents"
	],
	personalizzati: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	personalizzato: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	niestandardowi: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	niestandardowe: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	podagent: [
		"subagents",
		"subagent",
		"custom-subagents"
	],
	kustom: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	कस्टम: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	커스텀: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	カスタム: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	自定义: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	自訂: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	ซับเอเจนต์แบบกำหนดเอง: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	ซับเอเจนต์แบบกําหนดเอง: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	แบบกำหนดเอง: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	แบบกําหนดเอง: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	กำหนดเอง: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	กําหนดเอง: [
		"custom",
		"subagents",
		"custom-subagents"
	],
	ซับเอเจนต์และการทำงานเป็นทีม: [
		"subagents",
		"teamwork",
		"custom-subagents"
	],
	子智能体与团队协作: [
		"subagents",
		"teamwork",
		"custom-subagents"
	],
	团队协作: [
		"teamwork",
		"subagents",
		"parallel"
	],
	團隊協作: [
		"teamwork",
		"subagents",
		"parallel"
	],
	extensiones: [
		"extensions",
		"ide",
		"extension"
	],
	extensión: [
		"extension",
		"extensions",
		"ide"
	],
	extensões: [
		"extensions",
		"ide",
		"extension"
	],
	extensoes: [
		"extensions",
		"ide",
		"extension"
	],
	extensão: [
		"extension",
		"extensions",
		"ide"
	],
	extensao: [
		"extension",
		"extensions",
		"ide"
	],
	erweiterungen: [
		"extensions",
		"ide",
		"extension"
	],
	erweiterung: [
		"extension",
		"extensions",
		"ide"
	],
	"ide-erweiterungen": [
		"extensions",
		"ide",
		"extension"
	],
	estensioni: [
		"extensions",
		"ide",
		"extension"
	],
	estensione: [
		"extension",
		"extensions",
		"ide"
	],
	rozszerzenia: [
		"extensions",
		"ide",
		"extension"
	],
	rozszerzenie: [
		"extension",
		"extensions",
		"ide"
	],
	ekstensi: [
		"extensions",
		"ide",
		"extension"
	],
	एक्सटेंशन: [
		"extensions",
		"ide",
		"extension"
	],
	ส่วนขยาย: [
		"extensions",
		"ide",
		"extension"
	],
	拡張機能: [
		"extensions",
		"ide",
		"extension"
	],
	拡張: [
		"extensions",
		"ide",
		"extension"
	],
	확장: [
		"extensions",
		"ide",
		"extension"
	],
	프로그램: [
		"extensions",
		"ide",
		"extension"
	],
	扩展: [
		"extensions",
		"ide",
		"extension"
	],
	扩展程序: [
		"extensions",
		"ide",
		"extension"
	],
	擴充功能: [
		"extensions",
		"ide",
		"extension"
	],
	擴充: [
		"extensions",
		"ide",
		"extension"
	],
	"sandbox-berechtigungen": [
		"permissions",
		"sandbox",
		"permission-settings"
	],
	permiso: [
		"permissions",
		"permission",
		"sandbox"
	],
	aislado: [
		"sandbox",
		"permissions",
		"terminal-sandbox-mode"
	],
	entorno: [
		"sandbox",
		"permissions",
		"environment"
	],
	sable: [
		"sandbox",
		"permissions",
		"terminal-sandbox-mode"
	],
	अनुमतियाँ: [
		"permissions",
		"permission",
		"sandbox"
	],
	สิทธิ์ของแซนด์บ็อกซ์: [
		"permissions",
		"sandbox",
		"permission-settings"
	],
	สิทธิ์และแซนด์บ็อกซ์: [
		"permissions",
		"sandbox",
		"permission-settings"
	],
	サンドボックスの権限: [
		"permissions",
		"sandbox",
		"permission-settings"
	],
	権限とサンドボックス: [
		"permissions",
		"sandbox",
		"permission-settings"
	],
	沙盒权限: [
		"permissions",
		"sandbox",
		"permission-settings"
	],
	权限与沙盒: [
		"permissions",
		"sandbox",
		"permission-settings"
	],
	沙盒權限: [
		"permissions",
		"sandbox",
		"permission-settings"
	],
	權限與沙盒: [
		"permissions",
		"sandbox",
		"permission-settings"
	],
	comandos: [
		"commands",
		"slash",
		"slash-commands",
		"command"
	],
	comando: [
		"command",
		"commands",
		"slash",
		"slash-commands"
	],
	barra: [
		"slash",
		"commands",
		"slash-commands"
	],
	commandes: [
		"commands",
		"slash",
		"slash-commands",
		"command"
	],
	commande: [
		"command",
		"commands",
		"slash",
		"slash-commands"
	],
	befehle: [
		"commands",
		"slash",
		"slash-commands",
		"command"
	],
	befehl: [
		"command",
		"commands",
		"slash",
		"slash-commands"
	],
	polecenia: [
		"commands",
		"slash",
		"slash-commands",
		"command"
	],
	polecenie: [
		"command",
		"commands",
		"slash",
		"slash-commands"
	],
	perintah: [
		"commands",
		"slash",
		"slash-commands",
		"command"
	],
	कमांड: [
		"commands",
		"slash",
		"slash-commands",
		"command"
	],
	คำสั่ง: [
		"commands",
		"slash",
		"slash-commands",
		"command"
	],
	コマンド: [
		"commands",
		"slash",
		"slash-commands",
		"command"
	],
	スラッシュコマンド: [
		"slash",
		"commands",
		"slash-commands"
	],
	명령어: [
		"commands",
		"slash",
		"slash-commands",
		"command"
	],
	명령: [
		"commands",
		"slash",
		"slash-commands",
		"command"
	],
	命令: [
		"commands",
		"slash",
		"slash-commands",
		"command"
	],
	斜杠命令: [
		"slash",
		"commands",
		"slash-commands"
	],
	指令: [
		"commands",
		"slash",
		"slash-commands",
		"command"
	],
	斜線指令: [
		"slash",
		"commands",
		"slash-commands"
	],
	начало: [
		"getting",
		"started",
		"getting-started",
		"начать",
		"install"
	],
	начать: [
		"getting",
		"started",
		"getting-started",
		"начало",
		"install"
	],
	работы: [
		"started",
		"getting-started",
		"работу"
	],
	навыки: [
		"skills",
		"skill",
		"agent-skills"
	],
	навык: [
		"skills",
		"skill",
		"agent-skills"
	],
	агента: [
		"agent",
		"agents",
		"агентов",
		"агентів",
		"skills",
		"subagents"
	],
	агентов: [
		"agent",
		"agents",
		"агента",
		"skills",
		"subagents"
	],
	агентів: [
		"agent",
		"agents",
		"агента",
		"skills",
		"subagents"
	],
	разрешения: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	разрешение: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	разрешений: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	песочница: [
		"sandbox",
		"terminal",
		"isolation"
	],
	песочницы: [
		"sandbox",
		"terminal",
		"isolation"
	],
	удаленное: [
		"remote",
		"control",
		"remote-control"
	],
	удалённое: [
		"remote",
		"control",
		"remote-control"
	],
	управление: [
		"control",
		"remote",
		"remote-control"
	],
	расширения: [
		"extensions",
		"ide",
		"extension"
	],
	расширение: [
		"extensions",
		"ide",
		"extension"
	],
	субагенты: [
		"subagents",
		"subagent",
		"custom-subagents"
	],
	субагент: [
		"subagents",
		"subagent",
		"custom-subagents"
	],
	початок: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	почати: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	навички: [
		"skills",
		"skill",
		"agent-skills"
	],
	навичка: [
		"skills",
		"skill",
		"agent-skills"
	],
	дозволи: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	дозвіл: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	дозволів: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	пісочниця: [
		"sandbox",
		"terminal",
		"термінальна",
		"isolation"
	],
	пісочниці: [
		"sandbox",
		"terminal",
		"термінальна",
		"isolation"
	],
	терміналу: [
		"terminal",
		"cli",
		"sandbox"
	],
	термінальна: [
		"terminal",
		"cli",
		"sandbox"
	],
	віддалене: [
		"remote",
		"control",
		"remote-control"
	],
	керування: [
		"control",
		"remote",
		"remote-control"
	],
	розширення: [
		"extensions",
		"ide",
		"extension"
	],
	başlarken: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	baslarken: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	becerileri: [
		"skills",
		"skill",
		"agent-skills"
	],
	beceriler: [
		"skills",
		"skill",
		"agent-skills"
	],
	beceri: [
		"skills",
		"skill",
		"agent-skills"
	],
	izinler: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	izinleri: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	korumalı: [
		"sandbox",
		"terminal",
		"isolation"
	],
	korumali: [
		"sandbox",
		"terminal",
		"isolation"
	],
	uzaktan: [
		"remote",
		"control",
		"remote-control"
	],
	uzantıları: [
		"extensions",
		"ide",
		"extension"
	],
	uzantilari: [
		"extensions",
		"ide",
		"extension"
	],
	uzantılar: [
		"extensions",
		"ide",
		"extension"
	],
	uzantilar: [
		"extensions",
		"ide",
		"extension"
	],
	uzantı: [
		"extensions",
		"ide",
		"extension"
	],
	uzanti: [
		"extensions",
		"ide",
		"extension"
	],
	kỹ: [
		"skills",
		"skill",
		"agent-skills"
	],
	năng: [
		"skills",
		"skill",
		"agent-skills"
	],
	quyền: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	quyen: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	điều: [
		"remote",
		"control",
		"remote-control"
	],
	khiển: [
		"remote",
		"control",
		"remote-control"
	],
	tiện: [
		"extensions",
		"ide",
		"extension"
	],
	ích: [
		"extensions",
		"ide",
		"extension"
	],
	machtigingen: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	machtiging: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	bediening: [
		"remote",
		"control",
		"remote-control"
	],
	afstand: [
		"remote",
		"control",
		"remote-control"
	],
	extensies: [
		"extensions",
		"ide",
		"extension"
	],
	extensie: [
		"extensions",
		"ide",
		"extension"
	],
	terminalsandbox: [
		"sandbox",
		"terminal",
		"isolation"
	],
	vaardigheden: [
		"skills",
		"skill",
		"agent-skills"
	],
	fjärrkontroll: [
		"remote",
		"control",
		"remote-control",
		"fjärrstyrning"
	],
	fjarrkontroll: [
		"remote",
		"control",
		"remote-control",
		"fjärrstyrning"
	],
	fjärrstyrning: [
		"remote",
		"control",
		"remote-control"
	],
	fjarrstyrning: [
		"remote",
		"control",
		"remote-control"
	],
	behörigheter: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	behorigheter: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	behörighet: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	agentfärdigheter: [
		"skills",
		"skill",
		"agent-skills"
	],
	agentfardigheter: [
		"skills",
		"skill",
		"agent-skills"
	],
	färdigheter: [
		"skills",
		"skill",
		"agent-skills"
	],
	fardigheter: [
		"skills",
		"skill",
		"agent-skills"
	],
	tillägg: [
		"extensions",
		"ide",
		"extension"
	],
	tillagg: [
		"extensions",
		"ide",
		"extension"
	],
	terminalsandlåda: [
		"sandbox",
		"terminal",
		"isolation"
	],
	terminalsandlada: [
		"sandbox",
		"terminal",
		"isolation"
	],
	sandlåda: [
		"sandbox",
		"terminal",
		"isolation"
	],
	sandlada: [
		"sandbox",
		"terminal",
		"isolation"
	],
	subagenter: [
		"subagents",
		"subagent",
		"custom-subagents"
	],
	dovednosti: [
		"skills",
		"skill",
		"agent-skills"
	],
	dovednost: [
		"skills",
		"skill",
		"agent-skills"
	],
	oprávnění: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	opravneni: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	vzdálené: [
		"remote",
		"control",
		"remote-control"
	],
	vzdalene: [
		"remote",
		"control",
		"remote-control"
	],
	ovládání: [
		"remote",
		"control",
		"remote-control"
	],
	ovladani: [
		"remote",
		"control",
		"remote-control"
	],
	rozšíření: [
		"extensions",
		"ide",
		"extension"
	],
	rozsireni: [
		"extensions",
		"ide",
		"extension"
	],
	začínáme: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	zaciname: [
		"getting",
		"started",
		"getting-started",
		"install"
	],
	abilitățile: [
		"skills",
		"skill",
		"agent-skills"
	],
	abilitatile: [
		"skills",
		"skill",
		"agent-skills"
	],
	abilități: [
		"skills",
		"skill",
		"agent-skills"
	],
	abilitati: [
		"skills",
		"skill",
		"agent-skills"
	],
	permisiunile: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	permisiuni: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	permisiune: [
		"permissions",
		"permission",
		"sandbox",
		"security"
	],
	distanță: [
		"remote",
		"control",
		"remote-control"
	],
	distanta: [
		"remote",
		"control",
		"remote-control"
	],
	extensii: [
		"extensions",
		"ide",
		"extension"
	],
	extensiile: [
		"extensions",
		"ide",
		"extension"
	],
	izolare: [
		"sandbox",
		"terminal",
		"isolation"
	],
	subagenți: [
		"subagents",
		"subagent",
		"custom-subagents"
	],
	soc2: [
		"compliance",
		"security",
		"enterprise",
		"audit"
	],
	hipaa: [
		"compliance",
		"security",
		"enterprise",
		"audit"
	],
	retention: [
		"privacy",
		"data",
		"collection",
		"telemetry",
		"security"
	],
	train: [
		"training",
		"data-collection",
		"privacy",
		"retention",
		"telemetry"
	],
	training: [
		"train",
		"data-collection",
		"privacy",
		"retention",
		"telemetry"
	],
	econnrefused: [
		"troubleshooting",
		"networking",
		"proxy",
		"connection",
		"error"
	],
	etimedout: [
		"troubleshooting",
		"networking",
		"proxy",
		"timeout",
		"error"
	],
	enotfound: [
		"troubleshooting",
		"networking",
		"proxy",
		"dns",
		"error"
	],
	zscaler: [
		"proxy",
		"certificate",
		"networking",
		"enterprise",
		"troubleshooting"
	],
	429: [
		"rate-limit",
		"quota",
		"retry",
		"troubleshooting",
		"limits"
	],
	مهارات: [
		"skills",
		"skill",
		"agent-skills"
	],
	المهارات: [
		"skills",
		"skill",
		"agent-skills"
	],
	تثبيت: [
		"install",
		"download",
		"getting-started"
	],
	التثبيت: [
		"install",
		"download",
		"getting-started"
	],
	تسعير: [
		"pricing",
		"plans",
		"credits"
	],
	الأسعار: [
		"pricing",
		"plans",
		"credits"
	],
	الاسعار: [
		"pricing",
		"plans",
		"credits"
	],
	وكلاء: [
		"remote-agents",
		"agents",
		"subagents"
	],
	الوكلاء: [
		"remote-agents",
		"agents",
		"subagents"
	],
	تحكم: [
		"remote-control",
		"remote",
		"control"
	],
	التحكم: [
		"remote-control",
		"remote",
		"control"
	],
	بعد: [
		"remote",
		"remote-control",
		"remote-agents"
	],
	أذونات: [
		"permissions",
		"permission",
		"security"
	],
	اذونات: [
		"permissions",
		"permission",
		"security"
	],
	الأذونات: [
		"permissions",
		"permission",
		"security"
	],
	صلاحيات: [
		"permissions",
		"permission",
		"security"
	],
	الصلاحيات: [
		"permissions",
		"permission",
		"security"
	],
	إعدادات: [
		"settings",
		"config",
		"configuration"
	],
	اعدادات: [
		"settings",
		"config",
		"configuration"
	],
	الإعدادات: [
		"settings",
		"config",
		"configuration"
	],
	إضافات: [
		"plugins",
		"extensions",
		"marketplace"
	],
	اضافات: [
		"plugins",
		"extensions",
		"marketplace"
	],
	الإضافات: [
		"plugins",
		"extensions",
		"marketplace"
	],
	ملحقات: [
		"extensions",
		"plugins",
		"ide"
	],
	نماذج: [
		"models",
		"model",
		"gemini"
	],
	النماذج: [
		"models",
		"model",
		"gemini"
	],
	تحديث: [
		"changelog",
		"update",
		"releases"
	],
	تحديثات: [
		"changelog",
		"releases",
		"whats-new"
	],
	تغييرات: [
		"changelog",
		"releases",
		"whats-new"
	],
	التغييرات: [
		"changelog",
		"releases",
		"whats-new"
	],
	متصفح: ["browser", "browser-use"],
	المتصفح: ["browser", "browser-use"],
	خطط: [
		"plans",
		"pricing",
		"credits"
	],
	الخطط: [
		"plans",
		"pricing",
		"credits"
	],
	أمان: [
		"security",
		"permissions",
		"sandbox"
	],
	امان: [
		"security",
		"permissions",
		"sandbox"
	],
	الأمان: [
		"security",
		"permissions",
		"sandbox"
	],
	خصوصية: [
		"privacy",
		"security",
		"data-collection"
	],
	الخصوصية: [
		"privacy",
		"security",
		"data-collection"
	],
	صوت: [
		"voice-mode",
		"voice",
		"dictation"
	],
	الصوت: [
		"voice-mode",
		"voice",
		"dictation"
	],
	إملاء: [
		"voice-mode",
		"dictation",
		"voice"
	],
	جدولة: [
		"schedule",
		"automation",
		"cron"
	],
	مجدولة: [
		"schedule",
		"automation",
		"cron"
	],
	خطافات: [
		"hooks",
		"hook",
		"lifecycle"
	],
	الخطافات: [
		"hooks",
		"hook",
		"lifecycle"
	],
	قواعد: [
		"rules",
		"rule",
		"agents.md"
	],
	القواعد: [
		"rules",
		"rule",
		"agents.md"
	],
	دخول: [
		"install",
		"authentication",
		"login"
	],
	الدخول: [
		"install",
		"authentication",
		"login"
	],
	مصادقة: [
		"authentication",
		"login",
		"oauth"
	],
	عزل: [
		"sandbox",
		"permissions",
		"isolation"
	],
	سرب: [
		"swarm",
		"multi-agent",
		"parallel"
	],
	اختصارات: [
		"shortcuts",
		"keybindings",
		"cheatsheet"
	],
	أوامر: [
		"commands",
		"slash-commands",
		"cli"
	],
	اوامر: [
		"commands",
		"slash-commands",
		"cli"
	],
	مشاكل: [
		"troubleshooting",
		"errors",
		"diagnostics"
	],
	أخطاء: [
		"troubleshooting",
		"errors",
		"diagnostics"
	],
	اشتراك: [
		"plans",
		"pricing",
		"billing"
	],
	فوترة: [
		"billing",
		"plans",
		"pricing"
	],
	права: [
		"permissions",
		"permission",
		"разрешения"
	],
	доступа: [
		"permissions",
		"access",
		"разрешения"
	],
	настроить: [
		"configure",
		"settings",
		"setup"
	],
	создать: [
		"create",
		"build",
		"new"
	],
	configurar: [
		"configure",
		"settings",
		"setup"
	],
	configurare: [
		"configure",
		"settings",
		"setup"
	],
	einrichten: [
		"configure",
		"setup",
		"settings"
	],
	richte: ["configure", "setup"],
	erstellen: ["create", "build"],
	erstelle: ["create", "build"]
};
// src/search/modules/search-light-utils.js
/**
* @fileoverview Lightweight, dependency-free search text and overlay utilities
* shared between the search modal UI and `hybrid-search-core.js`.
*
* Kept separate from `hybrid-search-core.js` so UI chunks (`search-modal-controller.ts`,
* `search-modal-helpers.ts`, `search-worker-client.ts`) do not statically pull the
* full ~108 KB hybrid ranking engine into the main thread when the Web Worker runs.
*/
const HAS_LATIN_EXTENDED_RE = /[\u0080-\u024f\u1e00-\u1eff]|[\u0300-\u036f]/;
/**
* Folds Latin diacritics and special European characters (Polish ł, German ß,
* Nordic ø/æ, French œ, etc.) into their base ASCII equivalents while preserving
* non-Latin scripts and combining marks (Devanagari, Thai, CJK).
* @param {string} str
* @returns {string}
*/
function foldDiacritics(str) {
	if (!str) return "";
	const s = String(str);
	if (!HAS_LATIN_EXTENDED_RE.test(s)) return s;
	return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u0142/g, "l").replace(/\u0141/g, "L").replace(/\u0131/g, "i").replace(/\u0130/g, "I").replace(/\u00df/g, "ss").replace(/\u1e9e/g, "SS").replace(/\u00f8/g, "o").replace(/\u00d8/g, "O").replace(/\u00e6/g, "ae").replace(/\u00c6/g, "AE").replace(/\u0153/g, "oe").replace(/\u0152/g, "OE").replace(/\u0111/g, "d").replace(/\u0110/g, "D").replace(/\u00f0/g, "d").replace(/\u00d0/g, "D").replace(/\u00fe/g, "th").replace(/\u00de/g, "TH").normalize("NFC");
}
/**
* Light morphological stemmer for English and multilingual (Romance & Germanic)
* documentation tokens across all 17 supported locales.
* @param {string} word
* @returns {string}
*/
function stemToken(word) {
	if (!word || typeof word !== "string" || word.length <= 3) return word;
	if (word.startsWith("-") || word.startsWith("/") || word.startsWith("@") || word.includes("_")) return word;
	let w = word;
	if (w.length >= 5) {
		if (w.endsWith("ções")) return w.slice(0, -4) + "ção";
		if (w.endsWith("coes")) return w.slice(0, -4) + "cao";
		if (w.endsWith("sões")) return w.slice(0, -4) + "são";
		if (w.endsWith("soes")) return w.slice(0, -4) + "sao";
		if (w.endsWith("keiten") || w.endsWith("ungen") || w.endsWith("heiten") || w.endsWith("schaften") || w.endsWith("agenten")) return w.slice(0, -2);
		if (w.endsWith("dades")) return w.slice(0, -2);
		if (w.endsWith("ciones") || w.endsWith("siones") || w.endsWith("xiones")) return foldDiacritics(w.slice(0, -2));
	}
	if (w.endsWith("ies") && w.length > 4) return w.slice(0, -3) + "y";
	if (w.endsWith("ing") && w.length > 5) {
		w = w.slice(0, -3);
		if (w.length > 3 && w[w.length - 1] === w[w.length - 2]) w = w.slice(0, -1);
		return w;
	}
	if (w.endsWith("ed") && w.length > 4) {
		w = w.slice(0, -2);
		return w;
	}
	if (w.endsWith("es") && w.length > 4 && !w.endsWith("ses") && !w.endsWith("tes") && !w.endsWith("les") && !w.endsWith("ces") && !w.endsWith("res") && !w.endsWith("des") && !w.endsWith("nes") && !w.endsWith("ges") && !w.endsWith("ves")) return w.slice(0, -2);
	if (w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("us") && !w.endsWith("is") && w.length > 3) return w.slice(0, -1);
	return w;
}
/**
* Strips redundant trailing product surface suffixes from titles or headings.
* @param {string} text
* @returns {string}
*/
function stripSurfaceSuffix(text) {
	if (!text) return "";
	return text.replace(/\s*(?:\((?:Antigravity\s+(?:IDE|CLI|SDK|2\.0|app|mobile)|IDE\s+Extensions)\)|[—–-]\s*(?:Antigravity\s+(?:IDE|CLI|SDK|2\.0|app|mobile)|IDE\s+Extensions))\s*$/i, "").trim();
}
/**
* Finds a chunk's entry in a locale overlay's `chunks` map: by chunk id, then by
* URL. The first chunk of a page can also be keyed by its page: the page URL
* with or without the trailing slash, or the page's `::sec-0`, `::shared-0`, or
* `::shared-1` id.
*
* @param {Record<string, any>} overlayChunks
* @param {{ id?: string, url?: string, pageUrl?: string }} chunk
* @param {boolean} isFirstChunkOfPage
* @returns {any}
*/
function findOverlayChunk(overlayChunks, chunk, isFirstChunkOfPage) {
	const entry = (key) => Object.hasOwn(overlayChunks, key) ? overlayChunks[key] : void 0;
	let ov = entry(chunk.id);
	if (!ov && chunk.url) ov = entry(chunk.url);
	if (!ov && isFirstChunkOfPage && chunk.pageUrl) {
		const pUrl = chunk.pageUrl;
		const pNoSlash = pUrl.replace(/\/$/, "");
		ov = entry(pUrl) || entry(pNoSlash) || entry(`${pUrl}::sec-0`) || entry(`${pNoSlash}::sec-0`) || entry(`${pUrl}::shared-0`) || entry(`${pUrl}::shared-1`);
	}
	return ov;
}
/**
* Normalizes a Pagefind or canonical URL to a consistent `/path/` pageUrl.
* @param {string} url
* @returns {string}
*/
function normalizePageUrl(url) {
	if (!url) return "/";
	const withoutHashQuery = url.split("?")[0].split("#")[0];
	return withoutHashQuery.endsWith("/") ? withoutHashQuery : `${withoutHashQuery}/`;
}
// src/search/modules/safe-dict.js
/**
* @fileoverview Prototype-safe dictionary property accessors for search index lookups.
*/
/**
* Safely retrieves an own array property from a plain dictionary object,
* preventing Object.prototype property collisions (e.g. `constructor`, `toString`, `valueOf`).
* @param {Record<string, any> | undefined | null} obj
* @param {string} key
* @returns {any[] | undefined}
*/
function getOwnArray(obj, key) {
	if (!obj || !key || !Object.hasOwn(obj, key)) return void 0;
	const val = obj[key];
	return Array.isArray(val) ? val : void 0;
}
/**
* Safely retrieves an own finite number property from a plain dictionary object,
* preventing Object.prototype property collisions.
* @param {Record<string, any> | undefined | null} obj
* @param {string} key
* @returns {number | undefined}
*/
function getOwnNumber(obj, key) {
	if (!obj || !key || !Object.hasOwn(obj, key)) return void 0;
	const val = obj[key];
	return typeof val === "number" && Number.isFinite(val) ? val : void 0;
}
/**
* Safely retrieves a string value from a dictionary object without inheriting from Object.prototype.
* @param {Record<string, any> | undefined | null} obj
* @param {string} key
* @returns {string | undefined}
*/
function getOwnString(obj, key) {
	if (!obj || !key || !Object.hasOwn(obj, key)) return void 0;
	const val = obj[key];
	return typeof val === "string" ? val : void 0;
}
// src/search/modules/tokenization.js
/**
* @fileoverview Multilingual tokenization, CJK/Thai sub-tokenization, symbol extraction,
* conversational framing stripping, query highlight terms, and synonym expansion.
*/
const NON_SYMBOL_BRAND_WORDS = /* @__PURE__ */ new Set([
	"antigravity",
	"github",
	"gitlab",
	"macos",
	"ios",
	"javascript",
	"typescript",
	"jetbrains",
	"pycharm",
	"webstorm",
	"goland",
	"clion",
	"intellij",
	"vscode",
	"xcode",
	"eclipse",
	"youtube",
	"openai",
	"devtools"
]);
/**
* Extracts technical symbols (flags, slash commands, CamelCase/snake_case identifiers)
* from raw query or document text before standard tokenization.
* @param {string} text
* @returns {string[]}
*/
function extractRawSymbols(text) {
	if (!text) return [];
	const found = /* @__PURE__ */ new Set();
	const flagMatches = text.match(/(?:^|\s)(--[a-zA-Z0-9_-]+|-[a-zA-Z0-9])\b/g) || [];
	for (const m of flagMatches) found.add(m.trim().toLowerCase());
	const slashMatches = text.match(/(?:^|\s)(\/[a-zA-Z0-9_-]+|@[a-zA-Z0-9_.-]+)\b/g) || [];
	for (const m of slashMatches) {
		const clean = m.trim();
		if (!clean.startsWith("//") && !clean.includes("/docs/") && !clean.includes("/blog/")) found.add(clean.toLowerCase());
	}
	const idMatches = text.match(/([A-Z][a-z0-9]+(?:[A-Z][a-zA-Z0-9]*)+|[a-z]{2,}[A-Z][a-zA-Z0-9]*|[a-zA-Z0-9_]+\.[a-zA-Z0-9_.]+(?:\(\))?|[a-zA-Z0-9]+_[a-zA-Z0-9_]+(?:\(\))?|[A-Z]{2,}_[A-Z0-9_]+)/g) || [];
	for (const m of idMatches) {
		const clean = m.trim().replace(/^[.]+|[.]+$/g, "");
		if (!clean) continue;
		if (/^\d+(?:\.\d+)+$/.test(clean)) continue;
		const low = clean.toLowerCase();
		if (NON_SYMBOL_BRAND_WORDS.has(low)) continue;
		found.add(low);
		found.add(low.replace(/\(\)$/, ""));
		if (clean.includes(".") && !/\.(?:json|md|mdx|sh|ps1|py|ts|js|yaml|yml|toml|lock|worktrees|env)$/i.test(clean)) {
			const rhs = clean.split(".").pop() || "";
			const rhsNoParens = rhs.replace(/\(\)$/, "");
			if (rhs.endsWith("()") || rhsNoParens.includes("_") || /[A-Z]/.test(rhsNoParens)) {
				const rhsLow = rhs.toLowerCase();
				if (!NON_SYMBOL_BRAND_WORDS.has(rhsLow) && rhsNoParens.length >= 3) {
					found.add(rhsLow);
					found.add(rhsNoParens.toLowerCase());
				}
			}
		}
	}
	return Array.from(found);
}
const THAI_CHAR_RE = /\p{Script=Thai}/u;
const CJK_THAI_RUN_RE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\u30fc\u3005]+/gu;
const CJK_THAI_TEST_RE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\u30fc\u3005]/u;
const HAN_CHAR_RE = /[\p{Script=Han}\u3005]/u;
const KANA_CHAR_RE = /[\p{Script=Hiragana}\p{Script=Katakana}\u30fc]/u;
const KATAKANA_RUN_RE = /[\p{Script=Katakana}\u30fc]{2,}/gu;
const HAN_RUN_RE = /[\p{Script=Han}\u3005]{2,}/gu;
const HIRAGANA_RUN_RE = /[\p{Script=Hiragana}]{2,}/gu;
/**
* Emits scriptio continua sub-tokens (script sub-runs, character/cluster bigrams,
* and single Han/Kana characters) for CJK and Thai sequences so queries in `ja`,
* `zh-CN`, `zh-TW`, and `th` match subsections and snippets via BM25 without whitespace.
* @param {string} text
* @param {(tok: string) => void} pushToken
*/
function emitCjkAndThaiSubTokens(text, pushToken) {
	const runs = text.match(CJK_THAI_RUN_RE);
	if (!runs) return;
	for (const run of runs) {
		pushToken(run);
		const kataRuns = run.match(KATAKANA_RUN_RE);
		if (kataRuns) for (const kr of kataRuns) pushToken(kr);
		const hanRuns = run.match(HAN_RUN_RE);
		if (hanRuns) for (const hr of hanRuns) {
			pushToken(hr);
			const hanParts = hr.split(/[与與和及的之]+/u);
			if (hanParts.length > 1) {
				for (const hp of hanParts) if (hp.length >= 2) pushToken(hp);
			}
		}
		const hiraRuns = run.match(HIRAGANA_RUN_RE);
		if (hiraRuns) for (const hr of hiraRuns) pushToken(hr);
		if (THAI_CHAR_RE.test(run)) {
			const cleanThai = run.replace(/\u0e4d\u0e32/g, "ำ");
			if (cleanThai !== run) pushToken(cleanThai);
			const thaiParts = cleanThai.split(/(?:ของ|และ|หรือ|แบบ|ใน|จาก|เพื่อ|ด้วย|สำหรับ|เกี่ยวกับ)+/u);
			if (thaiParts.length > 1) {
				for (const tp of thaiParts) if (tp.length >= 2) pushToken(tp);
			}
			const clusters = cleanThai.match(/\p{L}\p{M}*/gu);
			if (clusters && clusters.length >= 2) for (let i = 0; i < clusters.length - 1; i++) pushToken(clusters[i] + clusters[i + 1]);
		}
		const chars = Array.from(run);
		if (chars.length >= 2) for (let i = 0; i < chars.length - 1; i++) pushToken(chars[i] + chars[i + 1]);
		for (const ch of chars) if (HAN_CHAR_RE.test(ch) || KANA_CHAR_RE.test(ch)) pushToken(ch);
	}
}
/**
* Strips CJK and Asian conversational question framing (Japanese `とは何ですか`/`とは`,
* Korean `이란 무엇인가요`/`란 무엇인가요`/`이란`/`무엇인가요`, Chinese `什么是`/`是什么`,
* Hindi `क्या है`/`क्या हैं`, Thai `คืออะไร`/`คือ`) from a query or heading string.
* @param {string} text
* @returns {string}
*/
function stripConversationalFraming(text) {
	if (!text || typeof text !== "string") return "";
	let s = text.normalize("NFKC");
	s = s.replace(/(?:とは何ですか|とは何か|とは何|って何ですか|って何|ですか|とは(?=\s|$|[?？。、！]))/gu, " ");
	s = s.replace(/([\p{Script=Hangul}A-Za-z0-9]+?)(?:이란|란)\s*(?:무엇인가요|무엇입니까|뭔가요|무엇)?(?=\s|$|[?？.,!])/gu, "$1 ");
	s = s.replace(/(?:이란\s*무엇인가요|란\s*무엇인가요|무엇인가요|무엇입니까|뭔가요|(?<=^|\s)(?:이란|란|무엇)(?=\s|$|[?？.,!]))/gu, " ");
	s = s.replace(/(?:什么是|什麼是|是什么|是什麼)/gu, " ");
	s = s.replace(/(?:क्या\s+हैं|क्या\s+है|(?<=^|\s)(?:क्या|हैं|है|कैसे)(?=\s|$|[?？।.,!]))/gu, " ");
	s = s.replace(/(?:คืออะไร|อย่างไร|คือ|อะไร)/gu, " ");
	return s.replace(/[?？।]+/gu, " ").replace(/\s+/g, " ").trim();
}
/**
* Checks whether a token or hyphenated compound token (such as French `est-ce`)
* consists entirely of stop words.
* @param {string} tok
* @returns {boolean}
*/
function isStopWordOrCompound(tok) {
	if (!tok) return true;
	if (STOP_WORDS.has(tok)) return true;
	const folded = foldDiacritics(tok);
	if (folded !== tok && STOP_WORDS.has(folded)) return true;
	if (tok.includes("-")) {
		const parts = tok.split("-").filter(Boolean);
		if (parts.length > 0 && parts.every((p) => {
			if (STOP_WORDS.has(p)) return true;
			const pf = foldDiacritics(p);
			return pf !== p && STOP_WORDS.has(pf);
		})) return true;
	}
	return false;
}
/**
* Tokenizes a string into normalized lowercase lexical tokens across all 17 supported
* locales (preserving CLI flags, slash commands, versions, dotted identifiers, Unicode
* word tokens across Latin/Devanagari/Hangul/Cyrillic, and CJK/Thai bigrams & unigrams)
* while filtering out conversational stop words when appropriate.
* @param {string} text
* @param {boolean} [keepStopWords=false]
* @returns {string[]}
*/
function tokenize(text, keepStopWords = false) {
	if (!text) return [];
	const rawInput = String(text).normalize("NFKC");
	const strippedFraming = keepStopWords ? rawInput : stripConversationalFraming(rawInput);
	const normalizedInput = strippedFraming || rawInput;
	const camelExpanded = normalizedInput.replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").replace(/([a-z0-9])([A-Z])/g, "$1 $2");
	const rawTokens = (camelExpanded !== normalizedInput ? `${normalizedInput} ${camelExpanded}` : normalizedInput).toLowerCase().replace(/['\u2018\u2019\u02bc\u2032\u00b4`]+/gu, " ").replace(/[^\p{L}\p{M}\p{N}/_.:-]+/gu, " ").split(/\s+/).filter(Boolean);
	const hadFramingStripped = !keepStopWords && strippedFraming !== rawInput.trim();
	const result = [];
	const seen = /* @__PURE__ */ new Set();
	const pushToken = (tok) => {
		if (!tok) return;
		if (!keepStopWords && isStopWordOrCompound(tok) && (rawTokens.length > 1 || tok.length === 1 || hadFramingStripped || tok.includes("-"))) return;
		if (!seen.has(tok)) {
			seen.add(tok);
			result.push(tok);
		}
		const folded = foldDiacritics(tok);
		if (folded && folded !== tok && (keepStopWords || !isStopWordOrCompound(folded)) && !seen.has(folded)) {
			seen.add(folded);
			result.push(folded);
		}
	};
	for (const rawTok of rawTokens) {
		const trimmedRight = rawTok.replace(/[.:/-]+$/g, "");
		if (!trimmedRight) continue;
		if (/^--?[\p{L}\p{N}][\p{L}\p{N}_-]*$/u.test(trimmedRight)) pushToken(trimmedRight);
		else if (/^\/[\p{L}\p{N}][\p{L}\p{N}_-]*$/u.test(trimmedRight) && trimmedRight !== "/docs" && trimmedRight !== "/blog") pushToken(trimmedRight);
		const tok = trimmedRight.replace(/^[.:/-]+/g, "");
		if (!tok) continue;
		if (!keepStopWords && isStopWordOrCompound(tok) && (rawTokens.length > 1 || tok.length === 1 || hadFramingStripped || tok.includes("-"))) continue;
		pushToken(tok);
		if (tok.includes("-") || tok.includes("_") || tok.includes(".") || tok.includes("/")) {
			const subParts = tok.split(/[-_./:]+/).filter((p) => p.length > 1 || HAN_CHAR_RE.test(p));
			for (const sp of subParts) pushToken(sp);
		}
		const wordMatches = tok.match(/[\p{L}\p{M}\p{N}_]+/gu);
		if (wordMatches) {
			for (const wm of wordMatches) if (wm.length > 1 || HAN_CHAR_RE.test(wm) || KANA_CHAR_RE.test(wm)) pushToken(wm);
		}
		emitCjkAndThaiSubTokens(tok, pushToken);
	}
	return result;
}
/**
* Expands query tokens using morphological stems and the domain SYNONYM_MAP.
* @param {string[]} tokens
* @param {Record<string, string[]>} [customSynonyms]
* @returns {{ primary: string[], expanded: Array<{ token: string, weight: number }> }}
*/
function expandQueryTokens(tokens, customSynonyms = SYNONYM_MAP) {
	const primarySet = /* @__PURE__ */ new Set();
	const expandedMap = /* @__PURE__ */ new Map();
	for (const tok of tokens) {
		primarySet.add(tok);
		const stem = stemToken(tok);
		primarySet.add(stem);
		const syns = getOwnArray(customSynonyms, tok) || getOwnArray(customSynonyms, stem);
		if (syns) for (const s of syns) {
			const sNorm = s.toLowerCase();
			if (!primarySet.has(sNorm)) expandedMap.set(sNorm, Math.max(expandedMap.get(sNorm) || 0, .48));
		}
	}
	return {
		primary: Array.from(primarySet),
		expanded: Array.from(expandedMap.entries()).map(([token, weight]) => ({
			token,
			weight
		}))
	};
}
// src/search/modules/vectors.js
/**
* @fileoverview 64-dim int8 vector Base64 encoding/decoding, dimension-major unpacking,
* cosine similarity, and query vector projection.
*/
/**
* Encodes a 64-element int8 vector (`ArrayLike<number>`) into a compact 88-character
* Base64 ASCII string so JSON files stay pure UTF-8 text while using 60% less space.
* @param {ArrayLike<number> | string} vec
* @returns {string}
*/
function encodeVec64ToBase64(vec) {
	if (typeof vec === "string") return vec;
	const i8 = Int8Array.from(vec);
	if (typeof Buffer !== "undefined") return Buffer.from(i8.buffer, i8.byteOffset, i8.byteLength).toString("base64");
	let bin = "";
	const u8 = new Uint8Array(i8.buffer, i8.byteOffset, i8.byteLength);
	for (let i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
	return btoa(bin);
}
/**
* Decodes a 64-element int8 vector from a Base64 string, `Int8Array`, or `number[]`
* into a contiguous `Int8Array(64)`.
* @param {string | Int8Array | number[] | undefined | null} val
* @returns {Int8Array | undefined}
*/
function decodeVec64(val) {
	if (!val) return void 0;
	if (val instanceof Int8Array) return val.length === 64 ? val : void 0;
	if (Array.isArray(val)) return val.length === 64 ? Int8Array.from(val) : void 0;
	if (typeof val === "string") {
		if (typeof Buffer !== "undefined") {
			const buf = Buffer.from(val, "base64");
			if (buf.byteLength !== 64) return void 0;
			return new Int8Array(buf.buffer, buf.byteOffset, 64);
		}
		const bin = atob(val);
		if (bin.length !== 64) return void 0;
		const u8 = /* @__PURE__ */ new Uint8Array(64);
		for (let i = 0; i < 64; i++) u8[i] = bin.charCodeAt(i);
		return new Int8Array(u8.buffer);
	}
}
/**
* Safely retrieves and lazily decodes a 64d int8 vector from a dictionary object,
* caching the decoded `Int8Array(64)` in place for subsequent queries.
* @param {Record<string, any> | undefined | null} obj
* @param {string} key
* @returns {Int8Array | undefined}
*/
function getOwnVec64(obj, key) {
	if (!obj || !key || !Object.hasOwn(obj, key)) return void 0;
	const val = obj[key];
	if (val instanceof Int8Array) return val.length === 64 ? val : void 0;
	const decoded = decodeVec64(val);
	if (decoded) obj[key] = decoded;
	return decoded;
}
/**
* Computes cosine similarity between two int8/float vectors of equal length.
* @param {ArrayLike<number>} a
* @param {ArrayLike<number>} b
* @returns {number}
*/
function cosineSimilarityVec(a, b) {
	if (!a || !b || a.length !== b.length || a.length === 0) return 0;
	let dot = 0;
	let normA = 0;
	let normB = 0;
	const len = a.length;
	for (let i = 0; i < len; i++) {
		const va = a[i];
		const vb = b[i];
		dot += va * vb;
		normA += va * va;
		normB += vb * vb;
	}
	if (normA === 0 || normB === 0) return 0;
	return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}
/**
* Encodes a query into the 64-dimensional neural SVD subspace using the precomputed
* `vocab64` neural token embeddings and IDF weights.
* @param {string} query
* @param {Record<string, number[]>} vocab64
* @param {Record<string, number>} [idfMap]
* @param {Record<string, string[]>} [synonyms]
* @returns {Float32Array | null}
*/
function encodeQueryVec64(query, vocab64, idfMap = {}, synonyms = SYNONYM_MAP, conceptBridge = {}) {
	if (!vocab64) return null;
	const rawTokens = tokenize(query, false);
	const filteredTokens = rawTokens.filter((t) => {
		if (!CJK_THAI_TEST_RE.test(t)) return true;
		return !rawTokens.some((p) => p.length > t.length && p.includes(t) && (Object.hasOwn(vocab64, p) || Object.hasOwn(synonyms, p) || conceptBridge && Object.hasOwn(conceptBridge, p)));
	});
	const { primary, expanded } = expandQueryTokens(filteredTokens.length > 0 ? filteredTokens : rawTokens, synonyms);
	const vec = /* @__PURE__ */ new Float32Array(64);
	let matchedCount = 0;
	const matchedConceptStems = /* @__PURE__ */ new Set();
	const resolveBridge = (tok) => {
		if (!conceptBridge || !tok) return void 0;
		const tf = foldDiacritics(tok) || tok;
		return getOwnString(conceptBridge, tok) || getOwnString(conceptBridge, tf) || getOwnString(conceptBridge, stemToken(tok)) || getOwnString(conceptBridge, stemToken(tf));
	};
	const accumulate = (token, mult) => {
		const stem = stemToken(token);
		const bTok = resolveBridge(token);
		const v = (bTok ? getOwnVec64(vocab64, bTok) : void 0) || getOwnVec64(vocab64, token) || getOwnVec64(vocab64, stem);
		if (!v || v.length !== 64) return false;
		const weight = mult * ((bTok ? getOwnNumber(idfMap, bTok) : void 0) ?? getOwnNumber(idfMap, token) ?? getOwnNumber(idfMap, stem) ?? 2.2);
		for (let i = 0; i < 64; i++) vec[i] += v[i] * weight;
		matchedCount++;
		return true;
	};
	let primaryMatched = 0;
	for (const tok of primary) {
		const tf = foldDiacritics(tok) || tok;
		const tStem = stemToken(tf) || tf;
		const bTok = resolveBridge(tok);
		const bStem = bTok ? stemToken(bTok) || bTok : void 0;
		if (matchedConceptStems.has(tStem) || bStem && matchedConceptStems.has(bStem)) continue;
		if (accumulate(tok, 1)) {
			primaryMatched++;
			matchedConceptStems.add(tStem);
			if (bTok) matchedConceptStems.add(bTok);
			if (bStem) matchedConceptStems.add(bStem);
		}
	}
	for (const { token, weight } of expanded) {
		if (primaryMatched > 0 && token.includes("-")) continue;
		const tf = foldDiacritics(token) || token;
		const tStem = stemToken(tf) || tf;
		const bTok = resolveBridge(token);
		const bStem = bTok ? stemToken(bTok) || bTok : void 0;
		if (matchedConceptStems.has(tStem) || bStem && matchedConceptStems.has(bStem)) continue;
		if (accumulate(token, weight * .65)) {
			matchedConceptStems.add(tStem);
			if (bStem) matchedConceptStems.add(bStem);
		}
	}
	if (matchedCount === 0) return null;
	let norm = 0;
	for (let i = 0; i < 64; i++) norm += vec[i] * vec[i];
	norm = Math.sqrt(norm);
	if (norm > 0) for (let i = 0; i < 64; i++) vec[i] = vec[i] / norm * 127;
	return vec;
}
/**
* Decodes a Base64 string into raw bytes (Node `Buffer` or browser `atob`).
* @param {string} b64
* @returns {Uint8Array}
*/
function decodeBase64Bytes(b64) {
	if (typeof Buffer !== "undefined") {
		const buf = Buffer.from(b64, "base64");
		return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
	}
	const bin = atob(b64);
	const out = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
	return out;
}
/**
* Unpacks a dimension-major int8 matrix (`dims` rows of `count` bytes) into
* `count` row vectors (`Int8Array(dims)` views over one shared buffer).
* @param {string} b64
* @param {number} count
* @param {number} dims
* @returns {Int8Array[] | null}
*/
function unpackDimMajorInt8(b64, count, dims) {
	const bytes = decodeBase64Bytes(b64);
	if (bytes.length !== count * dims) return null;
	const rows = new Int8Array(count * dims);
	for (let d = 0; d < dims; d++) {
		const base = d * count;
		for (let i = 0; i < count; i++) rows[i * dims + d] = bytes[base + i];
	}
	const out = new Array(count);
	for (let i = 0; i < count; i++) out[i] = rows.subarray(i * dims, (i + 1) * dims);
	return out;
}
// src/search/modules/surface-intent.js
/**
* @fileoverview Query product-surface intent detection and surface filter predicates.
*/
/**
* Detects explicit product surface signals and high-precision technical intents in a user query.
* @param {string} query
*/
function detectQuerySurfaceIntent(query) {
	const qLower = query.toLowerCase().trim();
	const qTokens = new Set(tokenize(query, true));
	const wantsSdk = qTokens.has("sdk") || qTokens.has("python") || qTokens.has("pip") || qTokens.has("pydantic") || qTokens.has("litert") || qLower.includes("litertagentconfig") || qLower.includes("localopenaiagentconfig") || qLower.includes("mcpstdioserver") || qLower.includes("mcpstreamablehttpserver") || qLower.includes("templatedsysteminstructions") || qLower.includes("customsysteminstructions") || qLower.includes("builtintools") || qLower.includes("subagentconfig") || qLower.includes("capabilitiesconfig") || qLower.includes("localagentconfig") || qLower.includes("pre_turn") || qLower.includes("on_tool_error") || qLower.includes("ask_user") || qLower.includes("skills_paths") || qLower.includes("structured_output") || qLower.includes("response_schema") || qLower.includes("usage_metadata") || qLower.includes("app_data_dir") || qLower.includes("policy.allow_all") || qLower.includes("policy.ask_user") || qLower.includes("policy.safe_defaults") || qLower.includes("run_interactive_loop") || qLower.includes("hookresult") || qLower.includes("google-antigravity") || qLower.includes("google.antigravity");
	const wantsJetbrains = qTokens.has("jetbrains") || qTokens.has("intellij") || qTokens.has("pycharm") || qTokens.has("webstorm") || qTokens.has("goland") || qTokens.has("clion") || qTokens.has("rider") || qLower.includes("android studio");
	const wantsZed = qTokens.has("zed");
	const wantsXcode = qTokens.has("xcode") || qLower.includes("codingassistant") || qLower.includes("xcodeintelligence");
	const wantsVscode = qTokens.has("vscode") || qLower.includes("visual studio code");
	const wantsVisualStudio = !wantsVscode && (qLower.includes("visual studio") || qTokens.has("vsix"));
	const wantsEclipse = qTokens.has("eclipse");
	const extensionWords = /* @__PURE__ */ new Set([
		"extension",
		"extensions",
		"extensiones",
		"extensión",
		"extensões",
		"extensoes",
		"extensão",
		"extensao",
		"erweiterung",
		"erweiterungen",
		"estensione",
		"estensioni",
		"rozszerzenie",
		"rozszerzenia",
		"ekstensi",
		"एक्सटेंशन",
		"ส่วนขยาย",
		"拡張機能",
		"拡張",
		"확장",
		"扩展",
		"扩展程序",
		"擴充",
		"擴充功能",
		"расширение",
		"расширения",
		"расширений",
		"розширення",
		"uzantı",
		"uzanti",
		"uzantılar",
		"uzantilar",
		"uzantıları",
		"uzantilari",
		"extensie",
		"extensies",
		"tillägg",
		"tillagg",
		"rozšíření",
		"rozsireni",
		"extensii",
		"extensiile"
	]);
	const allToks = Array.from(qTokens);
	const wantsIdeExtensions = wantsJetbrains || wantsZed || wantsXcode || wantsVscode || wantsVisualStudio || wantsEclipse || allToks.some((t) => extensionWords.has(t)) || qLower.includes("tiện ích mở rộng") || qLower.includes("tien ich mo rong") || qLower.includes("ide") && (qLower.includes("拡張") || qLower.includes("扩展") || qLower.includes("擴充") || qLower.includes("확장") || qLower.includes("ส่วนขยาย") || qLower.includes("एक्सटेंशन"));
	const explicitAntigravityIde = qLower.includes("antigravity ide") && !wantsIdeExtensions || !wantsIdeExtensions && qTokens.has("ide");
	const wantsMobile = qTokens.has("mobile") || qTokens.has("android") && !qLower.includes("android studio") || qTokens.has("ios") || qTokens.has("ipados") || qTokens.has("iphone") || qTokens.has("ipad") || qTokens.has("foldable") || qTokens.has("foldables") || qLower.includes("play store") || qLower.includes("app store");
	const wants20 = /\b2\.0\b/.test(qLower) || qLower.includes("antigravity 2") || qLower.includes("antigravity app") || qLower.includes("desktop app") || !wantsMobile && /\b(?:in|for|on)\s+(?:the\s+)?app\b/.test(qLower) || !wantsMobile && /\bapp\s+(?:overview|settings|permissions|changelog|releases?|features?|download|install|shortcuts)\b/.test(qLower) || qLower === "app" || qLower === "hub";
	const CLI_ONLY_SLASH_COMMANDS = /* @__PURE__ */ new Set([
		"/codesearch",
		"/cs",
		"/voice",
		"/record",
		"/diff",
		"/context",
		"/resume",
		"/switch",
		"/agents",
		"/permissions",
		"/effort",
		"/statusline",
		"/title",
		"/credits",
		"/changelog",
		"/usage",
		"/quota",
		"/open",
		"/rename",
		"/add-dir",
		"/keybindings",
		"/logout"
	]);
	const hasCliOnlySlashCommand = (qLower.match(/(?:^|\s)(\/[a-z0-9][a-z0-9_-]*)/g) || []).some((m) => CLI_ONLY_SLASH_COMMANDS.has(m.trim()));
	const wantsCli = qTokens.has("cli") || qTokens.has("terminal") && !explicitAntigravityIde || qTokens.has("tui") || qTokens.has("agy") || qTokens.has("vim") || qTokens.has("statusline") || qTokens.has("keybindings") || qTokens.has("headless") || qLower.includes("command line") || qLower.includes("mic-serve") || qLower.includes("viminsertfirst") || qLower.includes("stack_with_default") || qLower.includes("gcli") || hasCliOnlySlashCommand || /^--[a-z0-9]/i.test(qLower) || /(?:^|\s)--[a-z]{2,}/.test(qLower);
	const isCursorMigrationQuery = qTokens.has("cursor") && /\b(?:migrat(?:e|ing|ion)|import(?:ing)?|switch(?:ing)?|convert(?:ing)?|from\s+cursor|cursor\s+(?:rules|mdc|mcp|migration|settings))\b/.test(qLower);
	const wantsAntigravityIde = explicitAntigravityIde || !wantsIdeExtensions && (qTokens.has("cursor") && !isCursorMigrationQuery || qLower.includes("missing import") || qLower.includes("import statement") || qLower.includes("tab-to-jump") || qLower.includes("tab-to-import") || qLower.includes("supercomplete") || qLower.includes("chrome profile") || qLower.includes("browser profile") || qLower.includes("allowlist") || qLower.includes("denylist") || qLower.includes("blocklist") || qLower.includes("malicious url") || qLower.includes("side panel") || qLower.includes("inline command"));
	const wantsBlog = qTokens.has("blog") || qTokens.has("article") || qTokens.has("announcement") || qLower.includes("built an os") || qLower.includes("knuth") || qLower.includes("research partner");
	const wantsGettingStarted = /\b(get(?:ting)?\s+started|quickstart|onboarding|install\s+(?:google\s+)?antigravity|primeros\s+pasos|primeiros\s+passos|premiers\s+pas|erste\s+schritte|pierwsze\s+kroki|per\s+iniziare|memulai|aan\s+de\s+slag|kom\s+ig[aå]ng|za[cč][ií]n[aá]me|primii\s+pa[sș]i|ba[sş]larken|b[aắ]t\s+[dđ][aầ]u)\b/i.test(qLower) || qLower.includes("начало работы") || qLower.includes("начать работу") || qLower.includes("початок роботи") || qLower.includes("почати роботу") || qLower.includes("はじめに") || qLower.includes("快速入门") || qLower.includes("快速入門") || qLower.includes("시작하기") || qLower.includes("เริ่มต้นใช้งาน") || qLower.includes("शुरुआत करें");
	const coreTopicQuery = qLower.replace(/\b(?:in|for|on|with|using|from|to)\s+(?:the\s+)?(?:google\s+)?(?:antigravity\s+)?(?:2\.0|app|hub|mobile|cli|ide\s+extensions?|ide|sdk|python(?:\s+sdk)?|terminal|desktop)\b/gi, " ").replace(/^(?:google\s+)?(?:antigravity\s+)?(?:2\.0|app|hub|mobile|cli|ide|sdk|python(?:\s+sdk)?)\s+/i, "").replace(/\s+(?:google\s+)?(?:antigravity\s+)?(?:2\.0|app|hub|mobile|cli|ide|sdk|python(?:\s+sdk)?)$/i, "").replace(/\s+/g, " ").trim();
	const overviewMetaWords = /* @__PURE__ */ new Set([
		"what",
		"whats",
		"is",
		"are",
		"the",
		"a",
		"an",
		"overview",
		"introduction",
		"intro",
		"about",
		"explain",
		"guide",
		"documentation",
		"docs",
		"with",
		"de",
		"da",
		"do",
		"del",
		"des",
		"pour",
		"für",
		"per",
		"dla",
		"untuk"
	]);
	const surfaceOnlyWords = /* @__PURE__ */ new Set([
		"antigravity",
		"google",
		"ide",
		"cli",
		"sdk",
		"python",
		"terminal",
		"2.0",
		"2",
		"0",
		"app",
		"hub",
		"desktop",
		"mobile",
		"android",
		"ios",
		"ipados"
	]);
	return {
		wantsSdk,
		wantsCli,
		wantsMobile,
		wants20,
		wantsIdeExtensions,
		wantsJetbrains,
		wantsZed,
		wantsXcode,
		wantsVscode,
		wantsVisualStudio,
		wantsEclipse,
		wantsAntigravityIde,
		explicitAntigravityIde,
		isCursorMigrationQuery,
		wantsBlog,
		wantsGettingStarted,
		coreTopicQuery,
		isSurfaceOverview: !wantsGettingStarted && allToks.length > 0 && allToks.every((t) => overviewMetaWords.has(t) || surfaceOnlyWords.has(t) || extensionWords.has(t))
	};
}
/**
* Expands `excludedSurfaces` so muting the consolidated `ide` pill (`IDEs and
* extensions`) also excludes standalone `antigravity-ide` chunks.
*
* @param {Set<string> | null | undefined} excludedSet
* @returns {Set<string> | null}
*/
function expandExcludedSurfaces(excludedSet) {
	if (!excludedSet || excludedSet.size === 0) return null;
	const addIde = excludedSet.has("ide") && !excludedSet.has("antigravity-ide");
	const addModels = excludedSet.has("releases") && !excludedSet.has("models");
	if (addIde || addModels) {
		const expanded = new Set(excludedSet);
		if (addIde) expanded.add("antigravity-ide");
		if (addModels) expanded.add("models");
		return expanded;
	}
	return excludedSet;
}
const FACET_SURFACES = /* @__PURE__ */ new Set([
	"commands",
	"learn",
	"business"
]);
/**
* Checks whether a canonical route belongs to the Business docs & landing scope.
* @param {string | undefined} pageUrl
* @returns {boolean}
*/
function isBusinessRoute(pageUrl) {
	if (typeof pageUrl !== "string") return false;
	return pageUrl === "/business" || pageUrl === "/business/" || pageUrl === "/docs/business" || pageUrl === "/docs/business/" || pageUrl.startsWith("/docs/business/") || pageUrl === "/docs/enterprise" || pageUrl === "/docs/enterprise/" || pageUrl.startsWith("/docs/enterprise/") || pageUrl === "/docs/workspace" || pageUrl === "/docs/workspace/" || pageUrl.startsWith("/docs/workspace/") || pageUrl === "/docs/teams" || pageUrl === "/docs/teams/" || pageUrl.startsWith("/docs/teams/");
}
/**
* Checks whether a chunk is muted by `effectiveExcluded`.
* Facet pills (`commands`, `learn`, `business`) exclude matching chunks directly when muted;
* product pills exclude a chunk only when all of its product surfaces are muted
* (defensively ignoring any legacy non-pill `'web'` tag).
*
* @param {any} chunk
* @param {string[]} surfaces
* @param {Set<string> | null} effectiveExcluded
* @returns {boolean}
*/
function isChunkExcludedBySurfaces(chunk, surfaces, effectiveExcluded) {
	if (!effectiveExcluded) return false;
	if (effectiveExcluded.has("commands") && (chunk?.surface === "commands" || surfaces.includes("commands"))) return true;
	const isLearnRoute = typeof chunk?.pageUrl === "string" && (chunk.pageUrl === "/docs/learn/" || chunk.pageUrl.startsWith("/docs/learn/"));
	if (effectiveExcluded.has("learn") && (chunk?.surface === "learn" || surfaces.includes("learn") || isLearnRoute)) return true;
	if (effectiveExcluded.has("business") && (chunk?.surface === "business" || surfaces.includes("business") || isBusinessRoute(chunk?.pageUrl))) return true;
	const productSurfaces = surfaces.filter((s) => s !== "web" && !FACET_SURFACES.has(s));
	if (productSurfaces.length > 0) return productSurfaces.every((s) => effectiveExcluded.has(s));
	const filterable = surfaces.filter((s) => s !== "web");
	return filterable.length > 0 && filterable.every((s) => effectiveExcluded.has(s));
}
/**
* Returns all product surfaces (and facet tags like `'commands'` / `'learn'`)
* a chunk applies to, expanding cross-surface `'all'` chunks to every docs
* product surface (excluding `blog`, `releases`, `commands`, `learn` unless
* explicitly listed in `chunk.surfaces`).
*
* @param {any} chunk
* @returns {string[]}
*/
function getChunkSurfaces(chunk) {
	const hasExplicit = Array.isArray(chunk?.surfaces) && chunk.surfaces.length > 0;
	if (chunk?.surface === "all") {
		if (!hasExplicit) return Array.from(DOCS_PRODUCT_SURFACES);
		const merged = new Set(DOCS_PRODUCT_SURFACES);
		for (const s of chunk.surfaces) if (s && s !== "all") merged.add(s);
		return Array.from(merged);
	}
	if (hasExplicit) {
		if (chunk?.surface && !chunk.surfaces.includes(chunk.surface)) return [chunk.surface, ...chunk.surfaces];
		return chunk.surfaces;
	}
	return chunk?.surface ? [chunk.surface] : ["app"];
}
/**
* Checks whether a doc chunk passes the active surface filter and excluded-surface set.
* - Cross-surface chunks (`surface: 'all'`) match every docs product surface pill
*   (`app`, `cli`, `antigravity-ide`, `ide`, `sdk`) — never `blog`, `releases`, or
*   `commands` (unless explicitly listed in `chunk.surfaces`).
* - Consolidated `'ide'` pill matches chunks belonging to either `'ide'` OR
*   `'antigravity-ide'`; explicit `'antigravity-ide'` still matches only standalone IDE.
* - `'commands'` matches chunks tagged with `'commands'`.
* - `'learn'` matches chunks tagged with `'learn'` (or under `/docs/learn/`).
* - Multi-surface chunks (`surfaces: ['app', 'cli', ...]`) match any listed surface.
*
* @param {any} chunk
* @param {string | null} requestedSurface
* @param {Set<string> | null} excludedSet
* @returns {boolean}
*/
function chunkMatchesSurfaceFilter(chunk, requestedSurface, excludedSet) {
	const surfaces = getChunkSurfaces(chunk);
	if (requestedSurface) {
		if (requestedSurface === "ide") {
			if (!(chunk?.surface === "all" || chunk?.surface === "ide" || chunk?.surface === "antigravity-ide" || surfaces.includes("ide") || surfaces.includes("antigravity-ide"))) return false;
		} else if (requestedSurface === "ide-extensions") {
			if (!(chunk?.surface === "all" || chunk?.surface === "ide" || surfaces.includes("ide"))) return false;
		} else if (requestedSurface === "commands") {
			if (chunk?.surface !== "commands" && !surfaces.includes("commands")) return false;
		} else if (requestedSurface === "learn") {
			const isLearnRoute = typeof chunk?.pageUrl === "string" && (chunk.pageUrl === "/docs/learn/" || chunk.pageUrl.startsWith("/docs/learn/"));
			if (chunk?.surface !== "learn" && !surfaces.includes("learn") && !isLearnRoute) return false;
		} else if (requestedSurface === "business") {
			if (chunk?.surface !== "business" && !surfaces.includes("business") && !isBusinessRoute(chunk?.pageUrl)) return false;
		} else if (chunk?.surface === "all") {
			if (!DOCS_PRODUCT_SURFACES.has(requestedSurface)) return false;
		} else if (chunk?.surface !== requestedSurface && !surfaces.includes(requestedSurface)) return false;
	}
	if (isChunkExcludedBySurfaces(chunk, surfaces, expandExcludedSurfaces(excludedSet))) return false;
	return true;
}
// src/search/modules/matching-and-typos.js
/**
* @fileoverview Word-boundary token/phrase matching and bounded Damerau-Levenshtein
* zero-hit typo correction.
*/
const TOKEN_REGEX_CACHE = /* @__PURE__ */ new Map();
const EXACT_PHRASE_REGEX_CACHE = /* @__PURE__ */ new Map();
/**
* Matches a phrase inside normalized text, enforcing ASCII word boundaries for
* short alphanumeric queries (<= 5 chars) so tokens like "sso", "pro", "mac",
* "bot", "log", or "api" do not falsely match substrings like "lesson",
* "project", "machine", "both", "logging", or "agentapi".
* @param {string} text
* @param {string} phrase
* @returns {boolean}
*/
function matchesExactPhrase(text, phrase) {
	if (!text || !phrase) return false;
	if (!text.includes(phrase)) return false;
	if (phrase.length <= 5 && /^[a-z0-9]+$/.test(phrase)) {
		let re = EXACT_PHRASE_REGEX_CACHE.get(phrase);
		if (!re) {
			re = new RegExp(`(?<![a-z0-9])${phrase}(?![a-z0-9])`);
			EXACT_PHRASE_REGEX_CACHE.set(phrase, re);
		}
		return re.test(text);
	}
	return true;
}
/**
* Computes bounded Optimal String Alignment (Damerau-Levenshtein) edit distance
* between two strings, returning `maxDist + 1` as soon as the bound is exceeded.
* Counts adjacent character transpositions (e.g. `subagnet` -> `subagent`) as 1.
* @param {string} a
* @param {string} b
* @param {number} maxDist
* @returns {number}
*/
function damerauLevenshteinBounded(a, b, maxDist) {
	const la = a.length;
	const lb = b.length;
	if (Math.abs(la - lb) > maxDist) return maxDist + 1;
	if (a === b) return 0;
	let prev2 = null;
	let prev = new Int32Array(lb + 1);
	let curr = new Int32Array(lb + 1);
	for (let j = 0; j <= lb; j++) prev[j] = j;
	for (let i = 1; i <= la; i++) {
		curr[0] = i;
		let rowMin = i;
		const ca = a.charCodeAt(i - 1);
		for (let j = 1; j <= lb; j++) {
			const cb = b.charCodeAt(j - 1);
			const cost = ca === cb ? 0 : 1;
			let val = prev[j] + 1;
			const ins = curr[j - 1] + 1;
			const sub = prev[j - 1] + cost;
			if (ins < val) val = ins;
			if (sub < val) val = sub;
			if (prev2 && i > 1 && j > 1 && ca === b.charCodeAt(j - 2) && a.charCodeAt(i - 2) === cb) {
				const trans = prev2[j - 2] + 1;
				if (trans < val) val = trans;
			}
			curr[j] = val;
			if (val < rowMin) rowMin = val;
		}
		if (rowMin > maxDist) return maxDist + 1;
		prev2 = prev;
		prev = curr;
		curr = new Int32Array(lb + 1);
	}
	return prev[lb];
}
/**
* Returns the lazily built ASCII vocabulary list used exclusively for zero-hit
* typo recovery.
* @param {any} indexData
* @returns {Array<{ term: string, idf: number }>}
*/
function getTypoVocab(indexData) {
	if (indexData._typoVocab) return indexData._typoVocab;
	const idfMap = indexData.idf || {};
	const entries = [];
	const seen = /* @__PURE__ */ new Set();
	for (const [term, idfVal] of Object.entries(idfMap)) if (typeof idfVal === "number" && term.length >= 4 && term.length <= 28 && /^[a-z][a-z0-9-]*$/.test(term) && !STOP_WORDS.has(term)) {
		seen.add(term);
		entries.push({
			term,
			idf: idfVal
		});
	}
	const synDict = indexData._mergedSynonyms || SYNONYM_MAP;
	for (const key of Object.keys(synDict)) if (!seen.has(key) && key.length >= 4 && key.length <= 28 && /^[a-z][a-z0-9-]*$/.test(key) && !STOP_WORDS.has(key)) {
		seen.add(key);
		entries.push({
			term: key,
			idf: 5
		});
	}
	indexData._typoVocab = entries;
	return entries;
}
/**
* Attempts to rewrite out-of-vocabulary ASCII words in a zero-hit query using
* bounded Damerau-Levenshtein distance (`len 4-6`: <= 1, `len >= 7`: <= 2).
* Valid in-vocabulary words are never altered so scoped surface filters still
* return 0 results and trigger cross-surface fallback cleanly.
* @param {any} indexData
* @param {string} rawQuery
* @returns {string | null}
*/
function suggestTypoCorrectedQuery(indexData, rawQuery) {
	if (!rawQuery || rawQuery.length < 4 || rawQuery.length > 120) return null;
	const idfMap = indexData.idf || {};
	const synDict = indexData._mergedSynonyms || SYNONYM_MAP;
	const vocab = getTypoVocab(indexData);
	if (vocab.length === 0) return null;
	const parts = rawQuery.split(/(\s+)/);
	let changed = false;
	for (let i = 0; i < parts.length; i++) {
		const part = parts[i];
		if (!part || /^\s+$/.test(part)) continue;
		const prefixMatch = part.match(/^([/-]*)(.+)$/);
		if (!prefixMatch) continue;
		const prefix = prefixMatch[1];
		const coreWord = prefixMatch[2].toLowerCase();
		if (coreWord.length < 4 || !/^[a-z][a-z-]*$/.test(coreWord) || STOP_WORDS.has(coreWord)) continue;
		const stem = stemToken(coreWord);
		if (getOwnNumber(idfMap, coreWord) !== void 0 || getOwnNumber(idfMap, stem) !== void 0 || getOwnArray(synDict, coreWord) || getOwnArray(synDict, stem)) continue;
		const maxDist = coreWord.length <= 6 ? 1 : 2;
		let bestTerm = null;
		let bestDist = maxDist + 1;
		let bestSameFirst = false;
		let bestIdf = Infinity;
		for (let v = 0; v < vocab.length; v++) {
			const { term, idf } = vocab[v];
			if (Math.abs(term.length - coreWord.length) > maxDist) continue;
			const sameFirst = term.charCodeAt(0) === coreWord.charCodeAt(0);
			const d = damerauLevenshteinBounded(coreWord, term, Math.min(maxDist, bestDist));
			if (d > maxDist) continue;
			if (d === 2 && !sameFirst && coreWord.length < 9) continue;
			if (d < bestDist || d === bestDist && sameFirst && !bestSameFirst || d === bestDist && sameFirst === bestSameFirst && idf < bestIdf) {
				bestDist = d;
				bestTerm = term;
				bestSameFirst = sameFirst;
				bestIdf = idf;
			}
		}
		if (bestTerm && bestTerm !== coreWord) {
			parts[i] = `${prefix}${bestTerm}`;
			changed = true;
		}
	}
	return changed ? parts.join("") : null;
}
const NON_ASCII_TOKEN_RE = /[^a-z0-9-]/;
/**
* Resolves the compiled word-boundary RegExp for `tok`, or `null` when plain
* substring inclusion (`text.includes(tok)`) is already exact. Hoisting this
* lookup out of per-chunk loops avoids repeated regex checks and Map lookups.
* @param {string} tok
* @returns {RegExp | null}
*/
function getTokenBoundaryRegex(tok) {
	if (!tok) return null;
	if (NON_ASCII_TOKEN_RE.test(tok) || !tok.startsWith("-") && tok.length >= 7 || tok.startsWith("-") && tok.length > 3) return null;
	let re = TOKEN_REGEX_CACHE.get(tok);
	if (!re) {
		const esc = tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		if (tok.startsWith("-")) re = new RegExp(`(?<![a-z0-9-])${esc}(?![a-z0-9-])`);
		else if (tok.length >= 5) re = new RegExp(`(?<![a-z0-9])${esc}`);
		else if (tok.length === 4) re = new RegExp(`(?<![a-z0-9])${esc}(?:s|es|ed|ing|er|ers|ly|tion|ment|able)?(?![a-z0-9])`);
		else re = new RegExp(`(?<![a-z0-9])${esc}(?:s|es|ed|ing)?(?![a-z0-9])`);
		TOKEN_REGEX_CACHE.set(tok, re);
	}
	return re;
}
function matchesTokenInText(text, tok) {
	if (!text || !tok) return false;
	if (!text.includes(tok)) return false;
	const re = getTokenBoundaryRegex(tok);
	return re ? re.test(text) : true;
}
// src/search/modules/index-preparation.js
/**
* @fileoverview Compact search index unpacking, chunk normalization, BM25 IDF preparation,
* token field bitmask caching, and release-cache invalidation.
*/
const NON_ASCII_RE = /[^\x20-\x7f\n\r\t]/;
const TITLE_SLASH_SUFFIX_RE = /\s*\(\/[a-z0-9_-]+\)\s*$/;
const TOP_LEVEL_DOCS_SLUG_RE = /^\/docs\/([a-z0-9-]+)\/$/;
const PLAIN_MASK_CACHE = /* @__PURE__ */ new WeakMap();
const EXACT_PHRASE_MASK_CACHE = /* @__PURE__ */ new WeakMap();
const MAX_PLAIN_MASK_ENTRIES = 512;
function fastNfkcLower(str) {
	if (!str) return "";
	return (NON_ASCII_RE.test(str) ? str.normalize("NFKC") : str).toLowerCase();
}
function fastFold(str) {
	if (!str) return "";
	return NON_ASCII_RE.test(str) ? foldDiacritics(str) : str;
}
/**
* Marks the lazily built release structures stale (after `prepareSearchIndex()`
* or a locale overlay switch). `getReleaseInfo()` rebuilds them on demand.
*
* @param {any} indexData
*/
function invalidateReleaseInfo(indexData) {
	indexData._releaseInfo = null;
	const releases = [];
	const docs = [];
	for (let i = 0; i < indexData.chunks.length; i++) {
		const c = indexData.chunks[i];
		if (c.kind === "release") releases.push(c);
		else docs.push(c);
	}
	indexData._releaseChunks = releases;
	indexData._docChunks = docs;
}
/**
* Normalizes chunk fields (`_norm`), prepares BM25 IDF weights, and initializes
* lazy token field bitmask/IDF caches across `indexData.chunks`. When
* `chunk._searchExtraText` is present (from `applyLocaleOverlay`), both the
* localized text and canonical English text are indexed.
*
* @param {object} indexData
* @returns {object}
*/
function computeChunkNorm(chunk) {
	const titleLower = fastNfkcLower(chunk.title || "");
	const rawTitleLower = fastNfkcLower(chunk.rawTitle || chunk.title || "");
	const titleFolded = fastFold(titleLower);
	const rawTitleFolded = fastFold(rawTitleLower);
	const enTitleLower = fastNfkcLower(chunk._en?.title || "");
	const enRawTitleLower = fastNfkcLower(chunk._en?.rawTitle || chunk._en?.title || "");
	const cleanRawTitleLower = rawTitleLower.includes("(/") ? rawTitleLower.replace(TITLE_SLASH_SUFFIX_RE, "") : rawTitleLower;
	const cleanEnRawTitleLower = enRawTitleLower.includes("(/") ? enRawTitleLower.replace(TITLE_SLASH_SUFFIX_RE, "") : enRawTitleLower;
	const canonicalMetaTitle = cleanEnRawTitleLower || cleanRawTitleLower;
	const isGenericMetaTitle = canonicalMetaTitle === "settings" || canonicalMetaTitle === "cli reference" || canonicalMetaTitle === "overview" || canonicalMetaTitle === "features" || canonicalMetaTitle === "learn" || canonicalMetaTitle === "faq";
	const pageUrl = chunk.pageUrl || "";
	const topLevelDocsSlug = TOP_LEVEL_DOCS_SLUG_RE.test(pageUrl) ? pageUrl.slice(6, -1) : "";
	const topLevelSlugSingular = topLevelDocsSlug.length > 3 && topLevelDocsSlug.endsWith("s") ? topLevelDocsSlug.slice(0, -1) : topLevelDocsSlug;
	const trimmedPageUrl = pageUrl.replace(/^\/|\/$/g, "");
	const pageUrlParts = trimmedPageUrl ? trimmedPageUrl.split("/") : [];
	const pathDepth = pageUrlParts.length;
	const leafSlug = (pageUrlParts[pathDepth - 1] || "").toLowerCase();
	const titleSearchLower = [
		titleLower,
		titleFolded !== titleLower ? titleFolded : "",
		enTitleLower && enTitleLower !== titleLower ? enTitleLower : ""
	].filter(Boolean).join(" ");
	const displayHeading = chunk.heading || chunk.section || "";
	const headingLower = fastNfkcLower(chunk.parentHeading ? `${chunk.parentHeading} ${displayHeading}` : displayHeading);
	const headingCleanLower = fastNfkcLower(stripSurfaceSuffix(displayHeading));
	const headingFolded = fastFold(headingLower);
	const headingCleanFolded = fastFold(headingCleanLower);
	const enHeadingLower = fastNfkcLower(chunk._en?.heading || chunk._en?.section || "");
	const headingSearchLower = [
		headingLower,
		headingFolded !== headingLower ? headingFolded : "",
		enHeadingLower && enHeadingLower !== headingLower ? enHeadingLower : ""
	].filter(Boolean).join(" ");
	const displaySnippet = chunk.snippet ?? chunk.text ?? "";
	const rawSnippetLower = fastNfkcLower([
		chunk.rest ? `${displaySnippet}${chunk.rest}` : displaySnippet,
		chunk.text && chunk.text !== displaySnippet ? chunk.text : "",
		chunk._searchExtraText || ""
	].filter(Boolean).join(" "));
	const snippetFolded = fastFold(rawSnippetLower);
	const snippetLower = snippetFolded !== rawSnippetLower ? `${rawSnippetLower} ${snippetFolded}` : rawSnippetLower;
	const keywordsStr = (chunk.keywords || []).join(" ").toLowerCase();
	const symbolsLower = (chunk.symbols || []).map((s) => s.toLowerCase());
	const symbolsLowerSet = symbolsLower.length > 0 ? new Set(symbolsLower) : null;
	const symbolsStrippedLower = symbolsLower.map((s) => s.replace(/^--?|^\/|^@/, ""));
	const symbolsStr = symbolsLower.join(" ");
	const hasSymbols = symbolsStr.length > 0;
	const urlLower = (chunk.url || "").toLowerCase();
	const rawTitleCompact = rawTitleLower.replace(/\s+/g, "");
	const headingCleanCompact = headingCleanLower.replace(/\s+/g, "");
	const displayHeadingSearchLower = [
		headingCleanLower,
		headingCleanFolded !== headingCleanLower ? headingCleanFolded : "",
		enHeadingLower && enHeadingLower !== headingCleanLower ? enHeadingLower : ""
	].filter(Boolean).join(" ");
	const metaSearchText = `${titleSearchLower}\n${headingSearchLower}\n${keywordsStr}\n${symbolsStr}\n${urlLower}\n${displayHeadingSearchLower}`;
	const hasNonAscii = NON_ASCII_RE.test(metaSearchText) || NON_ASCII_RE.test(snippetLower);
	const chunkIdStr = String(chunk.id || "");
	const isRootChunk = chunkIdStr.endsWith("sec-0") || chunkIdStr.endsWith("sec-1") || chunkIdStr.endsWith("shared-0") || chunkIdStr.endsWith("shared-1") || chunk.headingLevel === 1 || Boolean(chunk.url && chunk.pageUrl && chunk.url === chunk.pageUrl) || /::tab-[a-z0-9-]+-\d+-[01]$/.test(chunkIdStr) || headingLower === rawTitleLower || headingCleanLower === rawTitleLower || Boolean(enHeadingLower && enHeadingLower === enRawTitleLower) || headingLower === "overview" || enHeadingLower === "overview";
	const isBoilerplateHeading = headingLower === "next steps" || headingLower === "see also" || headingLower === "related resources" || enHeadingLower === "next steps" || enHeadingLower === "see also" || enHeadingLower === "related resources";
	return {
		titleLower,
		rawTitleLower,
		cleanRawTitleLower,
		rawTitleCompact,
		titleFolded,
		rawTitleFolded,
		enTitleLower,
		enRawTitleLower,
		cleanEnRawTitleLower,
		titleContainsRaw: titleLower.includes(rawTitleLower) && enTitleLower.includes(enRawTitleLower),
		isGenericMetaTitle,
		topLevelDocsSlug,
		topLevelSlugSingular,
		leafSlug,
		pathDepth,
		titleSearchLower,
		displayHeading,
		headingLower,
		headingCleanLower,
		headingCleanCompact,
		headingFolded,
		headingCleanFolded,
		enHeadingLower,
		headingSearchLower,
		displayHeadingSearchLower,
		displaySnippet,
		snippetLower,
		keywordsStr,
		symbolsLower,
		symbolsLowerSet,
		symbolsStrippedLower,
		symbolsStr,
		hasSymbols,
		urlLower,
		metaSearchText,
		hasNonAscii,
		chunkIdStr,
		isRootChunk,
		isBoilerplateHeading
	};
}
function getTokenFieldMask(indexData, tok, hintMask = null) {
	if (!tok) return null;
	let cache = indexData._tokenFieldMasks;
	if (!cache) {
		cache = /* @__PURE__ */ new Map();
		indexData._tokenFieldMasks = cache;
	}
	let mask = cache.get(tok);
	if (mask !== void 0) return mask;
	let dfCache = indexData._tokenDocFreq;
	if (!dfCache) {
		dfCache = /* @__PURE__ */ new Map();
		indexData._tokenDocFreq = dfCache;
	}
	let plainCache = PLAIN_MASK_CACHE.get(cache);
	if (!plainCache) {
		plainCache = {
			entries: [],
			zeroKeys: []
		};
		PLAIN_MASK_CACHE.set(cache, plainCache);
	}
	const chunks = indexData.chunks;
	const nChunks = chunks.length;
	mask = new Uint8Array(nChunks);
	const tokHasNonAscii = NON_ASCII_RE.test(tok);
	const tokRe = getTokenBoundaryRegex(tok);
	const docChunks = indexData._docChunks;
	const canPrune = Boolean(docChunks) && !tok.includes("\n");
	let bestSubMask = null;
	let bestSubHits = null;
	let bestDf = Infinity;
	if (canPrune) {
		const tokLen = tok.length;
		const zeroKeys = plainCache.zeroKeys;
		for (let z = 0; z < zeroKeys.length; z++) {
			const zk = zeroKeys[z];
			if (zk.length < tokLen && tok.includes(zk)) {
				cache.set(tok, mask);
				dfCache.set(tok, 0);
				return mask;
			}
		}
		if (hintMask && hintMask.length === nChunks) {
			bestSubMask = hintMask;
			bestDf = docChunks.length;
		}
		const entries = plainCache.entries;
		for (let e = 0; e < entries.length; e++) {
			const entry = entries[e];
			if (entry.df < bestDf && entry.key.length < tokLen && entry.mask.length === nChunks && tok.includes(entry.key)) {
				bestDf = entry.df;
				bestSubMask = entry.mask;
				bestSubHits = entry.hits;
			}
		}
	}
	let df = 0;
	const trackHits = tokRe === null && canPrune;
	let hitList = null;
	if (docChunks) {
		const nDocs = docChunks.length;
		if (bestSubMask) {
			if (bestSubHits) for (let h = 0; h < bestSubHits.length; h++) {
				const d = bestSubHits[h];
				const c = docChunks[d];
				const i = c._idx ?? d;
				const sb = bestSubMask[i];
				const norm = c._norm || (c._norm = computeChunkNorm(c));
				if (tokHasNonAscii && !norm.hasNonAscii) continue;
				let bits = 0;
				if ((sb & 95) !== 0 && norm.metaSearchText.includes(tok)) {
					if ((sb & 1) !== 0 && norm.titleSearchLower.includes(tok) && (!tokRe || tokRe.test(norm.titleSearchLower))) bits |= 1;
					if ((sb & 2) !== 0 && norm.headingSearchLower.includes(tok) && (!tokRe || tokRe.test(norm.headingSearchLower))) bits |= 2;
					if ((sb & 4) !== 0 && norm.keywordsStr.includes(tok) && (!tokRe || tokRe.test(norm.keywordsStr))) bits |= 4;
					if ((sb & 8) !== 0 && norm.hasSymbols && norm.symbolsStr.includes(tok) && (!tokRe || tokRe.test(norm.symbolsStr))) bits |= 8;
					if ((sb & 16) !== 0 && norm.urlLower.includes(tok) && (!tokRe || tokRe.test(norm.urlLower))) bits |= 16;
					if ((sb & 64) !== 0 && norm.displayHeadingSearchLower.includes(tok) && (!tokRe || tokRe.test(norm.displayHeadingSearchLower))) bits |= 64;
					if (norm.rawTitleLower === tok || norm.enRawTitleLower === tok || norm.headingCleanLower === tok || norm.enHeadingLower === tok) bits |= 128;
				}
				if ((sb & 32) !== 0 && norm.snippetLower.includes(tok) && (!tokRe || tokRe.test(norm.snippetLower))) bits |= 32;
				if (bits !== 0) {
					mask[i] = bits;
					if (trackHits && df < 512) {
						if (!hitList) hitList = [];
						hitList.push(d);
					}
					df++;
				}
			}
			else for (let d = 0; d < nDocs; d++) {
				const c = docChunks[d];
				const i = c._idx ?? d;
				const sb = bestSubMask[i];
				if (sb === 0) continue;
				const norm = c._norm || (c._norm = computeChunkNorm(c));
				if (tokHasNonAscii && !norm.hasNonAscii) continue;
				let bits = 0;
				if ((sb & 95) !== 0 && norm.metaSearchText.includes(tok)) {
					if ((sb & 1) !== 0 && norm.titleSearchLower.includes(tok) && (!tokRe || tokRe.test(norm.titleSearchLower))) bits |= 1;
					if ((sb & 2) !== 0 && norm.headingSearchLower.includes(tok) && (!tokRe || tokRe.test(norm.headingSearchLower))) bits |= 2;
					if ((sb & 4) !== 0 && norm.keywordsStr.includes(tok) && (!tokRe || tokRe.test(norm.keywordsStr))) bits |= 4;
					if ((sb & 8) !== 0 && norm.hasSymbols && norm.symbolsStr.includes(tok) && (!tokRe || tokRe.test(norm.symbolsStr))) bits |= 8;
					if ((sb & 16) !== 0 && norm.urlLower.includes(tok) && (!tokRe || tokRe.test(norm.urlLower))) bits |= 16;
					if ((sb & 64) !== 0 && norm.displayHeadingSearchLower.includes(tok) && (!tokRe || tokRe.test(norm.displayHeadingSearchLower))) bits |= 64;
					if (norm.rawTitleLower === tok || norm.enRawTitleLower === tok || norm.headingCleanLower === tok || norm.enHeadingLower === tok) bits |= 128;
				}
				if ((sb & 32) !== 0 && norm.snippetLower.includes(tok) && (!tokRe || tokRe.test(norm.snippetLower))) bits |= 32;
				if (bits !== 0) {
					mask[i] = bits;
					if (trackHits && df < 512) {
						if (!hitList) hitList = [];
						hitList.push(d);
					}
					df++;
				}
			}
		} else for (let d = 0; d < nDocs; d++) {
			const c = docChunks[d];
			const i = c._idx ?? d;
			const norm = c._norm || (c._norm = computeChunkNorm(c));
			if (tokHasNonAscii && !norm.hasNonAscii) continue;
			let bits = 0;
			if (norm.metaSearchText.includes(tok)) {
				if (norm.titleSearchLower.includes(tok) && (!tokRe || tokRe.test(norm.titleSearchLower))) bits |= 1;
				if (norm.headingSearchLower.includes(tok) && (!tokRe || tokRe.test(norm.headingSearchLower))) bits |= 2;
				if (norm.keywordsStr.includes(tok) && (!tokRe || tokRe.test(norm.keywordsStr))) bits |= 4;
				if (norm.hasSymbols && norm.symbolsStr.includes(tok) && (!tokRe || tokRe.test(norm.symbolsStr))) bits |= 8;
				if (norm.urlLower.includes(tok) && (!tokRe || tokRe.test(norm.urlLower))) bits |= 16;
				if (norm.displayHeadingSearchLower.includes(tok) && (!tokRe || tokRe.test(norm.displayHeadingSearchLower))) bits |= 64;
				if (norm.rawTitleLower === tok || norm.enRawTitleLower === tok || norm.headingCleanLower === tok || norm.enHeadingLower === tok) bits |= 128;
			}
			if (norm.snippetLower.includes(tok) && (!tokRe || tokRe.test(norm.snippetLower))) bits |= 32;
			if (bits !== 0) {
				mask[i] = bits;
				if (trackHits && df < 512) {
					if (!hitList) hitList = [];
					hitList.push(d);
				}
				df++;
			}
		}
	} else for (let i = 0; i < nChunks; i++) {
		const c = chunks[i];
		if (c.kind === "release") continue;
		const norm = c._norm || (c._norm = computeChunkNorm(c));
		if (tokHasNonAscii && !norm.hasNonAscii) continue;
		let bits = 0;
		if (norm.metaSearchText.includes(tok)) {
			if (norm.titleSearchLower.includes(tok) && (!tokRe || tokRe.test(norm.titleSearchLower))) bits |= 1;
			if (norm.headingSearchLower.includes(tok) && (!tokRe || tokRe.test(norm.headingSearchLower))) bits |= 2;
			if (norm.keywordsStr.includes(tok) && (!tokRe || tokRe.test(norm.keywordsStr))) bits |= 4;
			if (norm.hasSymbols && norm.symbolsStr.includes(tok) && (!tokRe || tokRe.test(norm.symbolsStr))) bits |= 8;
			if (norm.urlLower.includes(tok) && (!tokRe || tokRe.test(norm.urlLower))) bits |= 16;
			if (norm.displayHeadingSearchLower.includes(tok) && (!tokRe || tokRe.test(norm.displayHeadingSearchLower))) bits |= 64;
			if (norm.rawTitleLower === tok || norm.enRawTitleLower === tok || norm.headingCleanLower === tok || norm.enHeadingLower === tok) bits |= 128;
		}
		if (norm.snippetLower.includes(tok) && (!tokRe || tokRe.test(norm.snippetLower))) bits |= 32;
		if (bits !== 0) {
			mask[i] = bits;
			df++;
		}
	}
	cache.set(tok, mask);
	dfCache.set(tok, df);
	if (trackHits) {
		if (df === 0) {
			if (plainCache.zeroKeys.length < MAX_PLAIN_MASK_ENTRIES) plainCache.zeroKeys.push(tok);
		} else if (df <= docChunks.length * .45 && plainCache.entries.length < MAX_PLAIN_MASK_ENTRIES) plainCache.entries.push({
			key: tok,
			mask,
			df,
			hits: hitList && df <= 512 ? Int32Array.from(hitList) : null
		});
	}
	return mask;
}
/**
* Returns a cached plain-substring bitmask (`1=title`, `2=heading`, `8=symbols`,
* `32=snippet`) for phrases whose `matchesExactPhrase()` behavior is pure
* `.includes()` (e.g. 6-char ASCII words like `"skills"` or `"remote"` where
* `getTokenFieldMask()` applies a word-initial boundary regex). Cache lifetime
* tracks `indexData._tokenFieldMasks` automatically via a WeakMap.
*
* @param {any} indexData
* @param {string} phrase
* @returns {Uint8Array | null}
*/
function getPlainPhraseMask(indexData, phrase) {
	if (!phrase) return null;
	let tokCache = indexData._tokenFieldMasks;
	if (!tokCache) {
		tokCache = /* @__PURE__ */ new Map();
		indexData._tokenFieldMasks = tokCache;
	}
	let phraseCache = EXACT_PHRASE_MASK_CACHE.get(tokCache);
	if (!phraseCache) {
		phraseCache = /* @__PURE__ */ new Map();
		EXACT_PHRASE_MASK_CACHE.set(tokCache, phraseCache);
	}
	let mask = phraseCache.get(phrase);
	if (mask !== void 0) return mask;
	const chunks = indexData.chunks;
	const nChunks = chunks.length;
	mask = new Uint8Array(nChunks);
	const phraseHasNonAscii = NON_ASCII_RE.test(phrase);
	const docChunks = indexData._docChunks;
	if (docChunks) {
		const nDocs = docChunks.length;
		for (let d = 0; d < nDocs; d++) {
			const c = docChunks[d];
			const i = c._idx ?? d;
			const norm = c._norm || (c._norm = computeChunkNorm(c));
			if (phraseHasNonAscii && !norm.hasNonAscii) continue;
			let bits = 0;
			if (norm.metaSearchText.includes(phrase)) {
				if (norm.titleSearchLower.includes(phrase)) bits |= 1;
				if (norm.headingSearchLower.includes(phrase)) bits |= 2;
				if (norm.hasSymbols && norm.symbolsStr.includes(phrase)) bits |= 8;
			}
			if (norm.snippetLower.includes(phrase)) bits |= 32;
			if (bits !== 0) mask[i] = bits;
		}
	} else for (let i = 0; i < nChunks; i++) {
		const c = chunks[i];
		if (c.kind === "release") continue;
		const norm = c._norm || (c._norm = computeChunkNorm(c));
		if (phraseHasNonAscii && !norm.hasNonAscii) continue;
		let bits = 0;
		if (norm.metaSearchText.includes(phrase)) {
			if (norm.titleSearchLower.includes(phrase)) bits |= 1;
			if (norm.headingSearchLower.includes(phrase)) bits |= 2;
			if (norm.hasSymbols && norm.symbolsStr.includes(phrase)) bits |= 8;
		}
		if (norm.snippetLower.includes(phrase)) bits |= 32;
		if (bits !== 0) mask[i] = bits;
	}
	phraseCache.set(phrase, mask);
	return mask;
}
/**
* Returns the BM25 IDF weight for `tok`, reading precomputed `indexData.idf`
* first and falling back to an exact on-demand calculation backed by
* `getTokenFieldMask()` (which is already called during scoring, so zero
* duplicate chunk scans occur). Never mutates `indexData.idf`.
*
* @param {any} indexData
* @param {string} tok
* @param {number | undefined} [fallback=undefined]
* @returns {number | undefined}
*/
function getTokenIdf(indexData, tok, fallback = void 0) {
	if (!tok) return fallback;
	const existing = indexData?.idf ? getOwnNumber(indexData.idf, tok) : void 0;
	if (existing !== void 0) return existing;
	if (!indexData || !Array.isArray(indexData.chunks)) return fallback;
	let lazyCache = indexData._lazyIdf;
	if (!lazyCache) {
		lazyCache = /* @__PURE__ */ new Map();
		indexData._lazyIdf = lazyCache;
	}
	const cached = lazyCache.get(tok);
	if (cached !== void 0) return cached === null ? fallback : cached;
	getTokenFieldMask(indexData, tok);
	const df = indexData._tokenDocFreq?.get(tok) || 0;
	if (df <= 0) {
		lazyCache.set(tok, null);
		return fallback;
	}
	const docCount = indexData._docChunkCount || indexData.chunks.length;
	const val = Number(Math.max(.35, Math.log(1 + (docCount - df + .5) / (df + .5))).toFixed(3));
	lazyCache.set(tok, val);
	return val;
}
/**
* Release titles are "<Product> <version> — <description>"; returns the tail.
* @param {string | undefined} title
* @param {{ rawTitle?: string, productLabel?: string, version?: string }} ref
* @returns {string}
*/
function deriveReleaseDescription(title, ref) {
	const t = String(title || "");
	const heads = [ref.rawTitle, ref.productLabel && ref.version ? `${ref.productLabel} ${ref.version}` : ""].filter(Boolean);
	for (const head of heads) if (t.startsWith(`${head} — `)) return t.slice(head.length + 3);
	return "";
}
/**
* Expands the compact `format: 2` index payload in place (idempotent) so the
* rest of the engine sees the classic in-memory shape:
* - `vocabKeys` + `vocabPacked` (Base64, dimension-major int8) → `vocab64`
* - `idfVocab` (aligned to `vocabKeys`, null = none) + `idfExtraKeys`/`idfExtra` → `idf`
* - `chunkVecPacked` (Base64, dimension-major int8, chunk order) → `chunk.vec64`
* - omitted derivable chunk fields → their defaults (`symbols`/`keywords` = [],
*   `headingLevel` = 2, `surfaceLabel` = SURFACE_LABELS[surface], `tab` = null,
*   `parentHeading` = '', release `description` = title tail after
*   "<rawTitle> — "; `pageUrl`/`rawTitle`/`section` are filled by
*   `prepareSearchIndex()`).
*
* Packing is lossless: the unpacked vectors are byte-identical.
*
* @param {any} indexData
* @returns {any}
*/
function unpackSearchIndex(indexData) {
	if (!indexData || !Array.isArray(indexData.chunks)) return indexData;
	if (indexData._unpacked) return indexData;
	const dims = indexData.projectedDim || 64;
	if (typeof indexData.vocabPacked === "string" && Array.isArray(indexData.vocabKeys)) {
		const keys = indexData.vocabKeys;
		if (Array.isArray(indexData.idfVocab)) {
			const idf = { ...indexData.idf || {} };
			for (let i = 0; i < keys.length; i++) {
				const v = indexData.idfVocab[i];
				if (typeof v === "number") idf[keys[i]] = v;
			}
			const extraKeys = indexData.idfExtraKeys || [];
			const extraVals = indexData.idfExtra || [];
			for (let i = 0; i < extraKeys.length; i++) if (typeof extraVals[i] === "number") idf[extraKeys[i]] = extraVals[i];
			indexData.idf = idf;
			delete indexData.idfVocab;
			delete indexData.idfExtraKeys;
			delete indexData.idfExtra;
		}
		const rows = unpackDimMajorInt8(indexData.vocabPacked, keys.length, dims);
		if (rows) {
			const vocab = { ...indexData.vocab64 || {} };
			for (let i = 0; i < keys.length; i++) vocab[keys[i]] = rows[i];
			indexData.vocab64 = vocab;
		}
		delete indexData.vocabPacked;
		delete indexData.vocabKeys;
	}
	if (typeof indexData.chunkVecPacked === "string") {
		const rows = unpackDimMajorInt8(indexData.chunkVecPacked, indexData.chunks.length, dims);
		if (rows) {
			for (let i = 0; i < rows.length; i++) if (!indexData.chunks[i].vec64) indexData.chunks[i].vec64 = rows[i];
		}
		delete indexData.chunkVecPacked;
	}
	if ((indexData.format || 1) >= 2) for (const chunk of indexData.chunks) {
		if (chunk.symbols === void 0) chunk.symbols = [];
		if (chunk.keywords === void 0) chunk.keywords = [];
		if (chunk.headingLevel === void 0) chunk.headingLevel = 2;
		if (chunk.surfaceLabel === void 0 && chunk.surface) chunk.surfaceLabel = SURFACE_LABELS[chunk.surface];
		if (chunk.tab === void 0) chunk.tab = null;
		if (chunk.parentHeading === void 0) chunk.parentHeading = "";
		if (chunk.kind === "release" && chunk.description === void 0) chunk.description = deriveReleaseDescription(chunk.title, chunk);
	}
	Object.defineProperty(indexData, "_unpacked", {
		value: true,
		enumerable: false,
		configurable: true,
		writable: true
	});
	return indexData;
}
function prepareSearchIndex(indexData) {
	if (!indexData || !Array.isArray(indexData.chunks)) return indexData;
	if (indexData._prepared) return indexData;
	unpackSearchIndex(indexData);
	indexData._mergedSynonyms = indexData.synonyms ? {
		...SYNONYM_MAP,
		...indexData.synonyms
	} : SYNONYM_MAP;
	indexData._typoVocab = null;
	if (!indexData._baseIdf) indexData._baseIdf = { ...indexData.idf || {} };
	const isEnActive = !indexData.activeLocale || indexData.activeLocale === "en-US";
	if (isEnActive && indexData._enPreparedIdf) {
		let allHaveEnNorm = true;
		for (let i = 0; i < indexData.chunks.length; i++) {
			const chunk = indexData.chunks[i];
			chunk._idx = i;
			if (chunk.kind === "release") continue;
			if (chunk._enNorm && !chunk._searchExtraText) chunk._norm = chunk._enNorm;
			else {
				allHaveEnNorm = false;
				break;
			}
		}
		if (allHaveEnNorm) {
			indexData.idf = indexData._enPreparedIdf;
			indexData._tokenFieldMasks = indexData._enTokenFieldMasks || (indexData._enTokenFieldMasks = /* @__PURE__ */ new Map());
			indexData._tokenDocFreq = indexData._enTokenDocFreq || (indexData._enTokenDocFreq = /* @__PURE__ */ new Map());
			indexData._lazyIdf = indexData._enLazyIdf || (indexData._enLazyIdf = /* @__PURE__ */ new Map());
			invalidateReleaseInfo(indexData);
			indexData._prepared = true;
			return indexData;
		}
	}
	let N = 0;
	for (const c of indexData.chunks) if (c.kind !== "release") N++;
	indexData._docChunkCount = N;
	const docFreq = Object.keys(indexData._baseIdf).length > 0 ? null : /* @__PURE__ */ new Map();
	for (let i = 0; i < indexData.chunks.length; i++) {
		const chunk = indexData.chunks[i];
		chunk._idx = i;
		if (chunk.text === void 0 && chunk.snippet !== void 0) chunk.text = chunk.snippet;
		else if (chunk.snippet === void 0 && chunk.text !== void 0) chunk.snippet = chunk.text;
		if (chunk.heading === void 0 && chunk.section !== void 0) chunk.heading = chunk.section;
		else if (chunk.section === void 0 && chunk.heading !== void 0) chunk.section = chunk.heading;
		else if (chunk.section === void 0 && chunk.sectionTitle !== void 0) {
			chunk.section = chunk.sectionTitle;
			chunk.heading = chunk.sectionTitle;
		}
		if (chunk.sectionTitle === void 0 && chunk.section !== void 0) chunk.sectionTitle = chunk.section;
		if (!chunk.rawTitle && chunk.title) chunk.rawTitle = stripSurfaceSuffix(chunk.title) || chunk.title;
		if (!chunk.url && chunk.pageUrl) chunk.url = chunk.pageUrl;
		if (!chunk.pageUrl && chunk.url) chunk.pageUrl = normalizePageUrl(chunk.url);
		if (!Array.isArray(chunk.symbols)) {
			const symText = chunk.text && chunk.snippet && chunk.text !== chunk.snippet ? `${chunk.text} ${chunk.snippet}` : chunk.text || chunk.snippet || "";
			chunk.symbols = extractRawSymbols(`${chunk.title || ""} ${chunk.section || ""} ${chunk.heading || ""} ${symText} ${chunk._searchExtraText || ""}`);
		}
		if (chunk.kind === "release") {
			chunk._norm = void 0;
			continue;
		}
		chunk._norm = computeChunkNorm(chunk);
		if (!chunk._searchExtraText && isEnActive) chunk._enNorm = chunk._norm;
		if (docFreq) {
			const baseBodyText = chunk.snippet ?? chunk.text ?? "";
			const fullBodyText = chunk.rest ? `${baseBodyText}${chunk.rest}` : baseBodyText;
			const combinedText = [
				chunk.title || "",
				chunk.rawTitle && chunk.rawTitle !== chunk.title ? chunk.rawTitle : "",
				chunk.section || "",
				chunk.heading && chunk.heading !== chunk.section ? chunk.heading : "",
				chunk.parentHeading || "",
				fullBodyText,
				chunk.text && chunk.text !== baseBodyText ? chunk.text : "",
				chunk._searchExtraText || ""
			].filter(Boolean).join(" ");
			const tokenSet = new Set(tokenize(combinedText, false));
			for (const t of tokenSet) {
				if (!t) continue;
				docFreq.set(t, (docFreq.get(t) || 0) + 1);
				const stem = stemToken(t);
				if (stem && stem !== t) docFreq.set(stem, (docFreq.get(stem) || 0) + 1);
			}
		}
	}
	let nextIdf = indexData._baseIdf;
	if (docFreq) {
		nextIdf = { ...indexData._baseIdf };
		for (const [term, df] of docFreq.entries()) if (!Object.hasOwn(nextIdf, term)) {
			const val = Math.log(1 + (N - df + .5) / (df + .5));
			nextIdf[term] = Number(Math.max(.35, val).toFixed(3));
		}
	}
	indexData.idf = nextIdf;
	indexData._tokenFieldMasks = /* @__PURE__ */ new Map();
	indexData._tokenDocFreq = /* @__PURE__ */ new Map();
	indexData._lazyIdf = /* @__PURE__ */ new Map();
	if (isEnActive) {
		indexData._enPreparedIdf = nextIdf;
		indexData._enTokenFieldMasks = indexData._tokenFieldMasks;
		indexData._enTokenDocFreq = indexData._tokenDocFreq;
		indexData._enLazyIdf = indexData._lazyIdf;
	}
	invalidateReleaseInfo(indexData);
	indexData._prepared = true;
	return indexData;
}
// src/search/modules/locale-overlay.js
/**
* @fileoverview Runtime locale overlay application and cross-lingual concept bridge builder.
*/
const GENERIC_CONCEPT_MODIFIERS = /* @__PURE__ */ new Set([
	"agent",
	"agents",
	"agente",
	"agentes",
	"agenten",
	"agenta",
	"agen",
	"एजेंट",
	"เอเจนต์",
	"ของเอเจนต์",
	"에이전트",
	"エージェント",
	"智能体",
	"代理",
	"代理程式",
	"智慧體",
	"antigravity",
	"google",
	"app",
	"cli",
	"ide",
	"sdk",
	"mode",
	"modo",
	"modus",
	"overview",
	"custom",
	"personalizados",
	"personalizado",
	"personnalises",
	"personnalise",
	"personnalisés",
	"personnalisé",
	"benutzerdefinierte",
	"eigene",
	"personalizzati",
	"personalizzate",
	"kustom",
	"niestandardowi",
	"агент",
	"агента",
	"агентов",
	"агенты",
	"агентів",
	"агенти",
	"пользовательские",
	"власні",
	"ajan",
	"ajanlar",
	"ajanı",
	"ajani",
	"özel",
	"ozel",
	"tác",
	"nhân",
	"tùy",
	"chỉnh",
	"aangepaste",
	"aangepast",
	"anpassade",
	"anpassad",
	"vlastní",
	"vlastni",
	"agentului",
	"agenți",
	"agenti",
	"agenților",
	"agentilor",
	"personalizați",
	"personalizati",
	"personalizate"
]);
/**
* Extracts 1–3 core concept word/script tokens from a title, heading, or category phrase
* (stripping surface suffixes, stop words, CJK/Thai sub-ngrams, and generic "agent/antigravity"
* modifiers when a more specific concept token is present).
* @param {string} phrase
* @returns {string[]}
*/
function extractCoreConceptTokens(phrase) {
	if (!phrase || typeof phrase !== "string") return [];
	let clean = stripSurfaceSuffix(phrase).normalize("NFKC").trim();
	if (!clean) return [];
	clean = clean.replace(/^(?:エージェント|에이전트\s*|智能体|代理程式|代理|智慧體|एजेंट\s*|Agenten-|Agent-)/iu, " ").replace(/(?:の|ของ)?(?:เอเจนต์)$/u, " ").trim();
	if (!clean) clean = stripSurfaceSuffix(phrase).normalize("NFKC").trim();
	const lowered = clean.toLowerCase().replace(/['\u2018\u2019\u02bc\u2032\u00b4`]+/gu, " ").replace(/[^\p{L}\p{M}\p{N}_-]+/gu, " ").trim();
	if (!lowered) return [];
	const rawParts = lowered.split(/[\s-]+/).map((w) => w.trim()).filter((w) => w.length >= 2 && !isStopWordOrCompound(w) && !/^\d+$/.test(w));
	if (rawParts.length === 0) return [];
	const filtered = rawParts.filter((w) => !GENERIC_CONCEPT_MODIFIERS.has(w) && !GENERIC_CONCEPT_MODIFIERS.has(foldDiacritics(w)));
	return filtered.length > 0 ? filtered : rawParts;
}
/**
* Automatically builds a cross-lingual concept bridge (`synonyms`, `localeHighlightMap`,
* `localeConceptBridge`, and synthesized 64-dim `queryVocab` vectors) by aligning canonical
* English chunk titles/headings/categories against localized overlay chunks and `SYNONYM_MAP`.
*
* @param {Array<object>} chunks
* @param {Record<string, any>} overlayChunks
* @param {Record<string, any>} [baseVocab64={}]
* @param {Record<string, string[]>} [baseSynonyms=SYNONYM_MAP]
* @param {Record<string, any>} [extraData={}]
* @returns {{
*   synonyms: Record<string, string[]>,
*   localeHighlightMap: Record<string, string[]>,
*   localeConceptBridge: Record<string, string>,
*   queryVocab: Record<string, string>
* }}
*/
function buildCrossLingualConceptBridge(chunks = [], overlayChunks = {}, baseVocab64 = {}, baseSynonyms = SYNONYM_MAP, extraData = {}) {
	const synMap = /* @__PURE__ */ new Map();
	const highlightMap = /* @__PURE__ */ new Map();
	const conceptBridge = {};
	const addSyn = (k, v) => {
		if (!k || !v || k === v) return;
		let set = synMap.get(k);
		if (!set) {
			set = /* @__PURE__ */ new Set();
			synMap.set(k, set);
		}
		set.add(v);
	};
	const addHighlight = (k, v) => {
		if (!k || !v || k === v) return;
		let set = highlightMap.get(k);
		if (!set) {
			set = /* @__PURE__ */ new Set();
			highlightMap.set(k, set);
		}
		set.add(v);
	};
	for (const [k, arr] of Object.entries(baseSynonyms || {})) {
		if (!Array.isArray(arr)) continue;
		for (const v of arr) if (typeof v === "string" && v) addSyn(k, v.toLowerCase());
	}
	const expandMorphVariants = (tok) => {
		const out = /* @__PURE__ */ new Set();
		if (!tok) return out;
		const low = tok.toLowerCase();
		const folded = foldDiacritics(low) || low;
		const stem = stemToken(low);
		const stemFolded = foldDiacritics(stem) || stem;
		for (const v of [
			low,
			folded,
			stem,
			stemFolded
		]) if (v && v.length >= 2 && !isStopWordOrCompound(v)) out.add(v);
		if (low.endsWith("dades") && low.length >= 6) {
			out.add(low.slice(0, -1));
			out.add(foldDiacritics(low.slice(0, -1)));
		}
		return out;
	};
	const mappedEnStems = /* @__PURE__ */ new Set();
	const registerAlignedPair = (locTok, enTok, isHighConfidence = false, includeHighlight = true) => {
		if (!locTok || !enTok) return;
		const locLow = locTok.toLowerCase();
		const enLow = enTok.toLowerCase();
		if (locLow === enLow) return;
		const enStem = stemToken(enLow);
		const locVariants = expandMorphVariants(locLow);
		const enVariants = expandMorphVariants(enLow);
		if (isHighConfidence && enStem) {
			mappedEnStems.add(enStem);
			mappedEnStems.add(enLow);
		}
		for (const lv of locVariants) {
			for (const ev of enVariants) {
				addSyn(lv, ev);
				addHighlight(lv, ev);
				if (includeHighlight) addHighlight(ev, lv);
			}
			for (const lv2 of locVariants) if (lv !== lv2) {
				addSyn(lv, lv2);
				addHighlight(lv, lv2);
			}
			if (isHighConfidence && enStem && !conceptBridge[lv]) conceptBridge[lv] = enStem;
		}
		if (includeHighlight) {
			for (const ev of enVariants) for (const ev2 of enVariants) if (ev !== ev2) addHighlight(ev, ev2);
		}
	};
	const multiTokenPairs = [];
	const activeLocaleTextParts = [];
	if (extraData?.uiStarlight && typeof extraData.uiStarlight === "object") for (const [enKey, locVal] of Object.entries(extraData.uiStarlight)) {
		if (typeof locVal !== "string" || !locVal.trim()) continue;
		activeLocaleTextParts.push(locVal.toLowerCase());
		if (enKey.toLowerCase() === locVal.toLowerCase()) continue;
		const enToks = extractCoreConceptTokens(enKey);
		const locToks = extractCoreConceptTokens(locVal);
		if (enToks.length === 1 && locToks.length === 1) registerAlignedPair(locToks[0], enToks[0], true, true);
		else if (enToks.length >= 1 && locToks.length >= 1) multiTokenPairs.push([
			enToks,
			locToks,
			true
		]);
	}
	for (const chunk of chunks || []) {
		if (!chunk || typeof chunk !== "object") continue;
		const chunkId = chunk.id || chunk.url || chunk.pageUrl;
		const ov = (chunkId && Object.hasOwn(overlayChunks, chunkId) ? overlayChunks[chunkId] : void 0) || (chunk.url && Object.hasOwn(overlayChunks, chunk.url) ? overlayChunks[chunk.url] : void 0);
		if (!ov || typeof ov !== "object") continue;
		const enTitle = chunk._en?.rawTitle || chunk._en?.title || chunk.rawTitle || chunk.title || "";
		const locTitle = ov.rawTitle || ov.title || "";
		const enHeading = chunk._en?.heading || chunk._en?.section || chunk.heading || chunk.section || "";
		const locHeading = ov.heading || ov.section || ov.sectionTitle || "";
		const enCategory = chunk._en?.section || chunk.section || "";
		const locCategory = ov.category || "";
		if (locTitle) activeLocaleTextParts.push(locTitle.toLowerCase());
		if (locHeading) activeLocaleTextParts.push(locHeading.toLowerCase());
		if (locCategory) activeLocaleTextParts.push(locCategory.toLowerCase());
		const pairs = [
			[
				enCategory,
				locCategory,
				true
			],
			[
				enTitle,
				locTitle,
				true
			],
			[
				enHeading,
				locHeading,
				false
			]
		];
		for (const [enP, locP, isTitleOrCat] of pairs) {
			if (!enP || !locP || enP.toLowerCase() === locP.toLowerCase()) continue;
			const enToks = extractCoreConceptTokens(enP);
			const locToks = extractCoreConceptTokens(locP);
			if (enToks.length === 1 && locToks.length === 1) registerAlignedPair(locToks[0], enToks[0], true, true);
			else if (enToks.length >= 1 && enToks.length <= 3 && locToks.length >= 1 && locToks.length <= 3) multiTokenPairs.push([
				enToks,
				locToks,
				isTitleOrCat
			]);
		}
	}
	for (const [enToks, locToks, isTitleOrCat] of multiTokenPairs) {
		const sharedSet = new Set(enToks.filter((t) => locToks.includes(t)));
		const remEn = enToks.filter((et) => !sharedSet.has(et) && !mappedEnStems.has(et) && !mappedEnStems.has(stemToken(et)));
		const remLoc = locToks.filter((lt) => !sharedSet.has(lt) && !conceptBridge[lt] && !conceptBridge[foldDiacritics(lt) || lt]);
		if (remEn.length === 1 && remLoc.length === 1) registerAlignedPair(remLoc[0], remEn[0], isTitleOrCat, true);
	}
	const activeLocaleJoined = activeLocaleTextParts.join(" ");
	const isAsciiIdentifier = (s) => /^[a-z0-9_.-]+$/.test(s);
	for (const [key, vals] of Object.entries(baseSynonyms || {})) {
		if (!Array.isArray(vals) || vals.length === 0) continue;
		const keyLow = key.toLowerCase();
		const enTargets = vals.filter((v) => typeof v === "string" && isAsciiIdentifier(v) && (Object.hasOwn(baseVocab64, v) || Object.hasOwn(baseVocab64, stemToken(v)) || !v.includes("-")));
		if (enTargets.length === 0) continue;
		const isNonAsciiKey = !isAsciiIdentifier(keyLow);
		const hasEnglishSkillOrConcept = enTargets.some((t) => [
			"skills",
			"skill",
			"permissions",
			"permission",
			"subagents",
			"subagent",
			"sandbox",
			"keybindings",
			"settings",
			"changelog",
			"browser",
			"install",
			"auth"
		].includes(t));
		if (isNonAsciiKey || hasEnglishSkillOrConcept) {
			const primaryEn = enTargets.find((t) => !t.includes("-") && stemToken(t) === t) || stemToken(enTargets.find((t) => !t.includes("-")) || enTargets[0]);
			const inCurrentLocale = activeLocaleJoined.includes(keyLow) || activeLocaleJoined.includes(stemToken(keyLow));
			for (const et of enTargets.slice(0, 4)) if (!et.includes("-")) registerAlignedPair(keyLow, et, et === primaryEn || stemToken(et) === primaryEn, inCurrentLocale);
			for (const sib of vals) if (typeof sib === "string" && !isAsciiIdentifier(sib.toLowerCase())) {
				const sibLow = sib.toLowerCase();
				const sibInLocale = inCurrentLocale || activeLocaleJoined.includes(sibLow);
				addHighlight(keyLow, sibLow);
				addHighlight(sibLow, keyLow);
				for (const et of enTargets.slice(0, 3)) if (!et.includes("-")) registerAlignedPair(sibLow, et, et === primaryEn || stemToken(et) === primaryEn, sibInLocale);
			}
		}
	}
	const queryVocab = {};
	if (baseVocab64 && typeof baseVocab64 === "object") {
		const allLocKeys = /* @__PURE__ */ new Set([...Object.keys(conceptBridge), ...Array.from(synMap.keys())]);
		for (const locKey of allLocKeys) {
			if (Object.hasOwn(baseVocab64, locKey)) continue;
			const primaryBridge = conceptBridge[locKey];
			const candidateEn = [];
			if (primaryBridge) candidateEn.push(primaryBridge);
			const synSet = synMap.get(locKey);
			if (synSet) {
				for (const s of synSet) if (!candidateEn.includes(s)) candidateEn.push(s);
			}
			const acc = /* @__PURE__ */ new Float32Array(64);
			let count = 0;
			for (const enTok of candidateEn) {
				const v = getOwnVec64(baseVocab64, enTok) || getOwnVec64(baseVocab64, stemToken(enTok));
				if (v && v.length === 64) {
					const weight = enTok === primaryBridge ? 2 : 1;
					for (let d = 0; d < 64; d++) acc[d] += v[d] * weight;
					count++;
					if (enTok === primaryBridge) break;
				}
			}
			if (count > 0) {
				let norm = 0;
				for (let d = 0; d < 64; d++) norm += acc[d] * acc[d];
				norm = Math.sqrt(norm);
				if (norm > 0) {
					const quantized = /* @__PURE__ */ new Int8Array(64);
					for (let d = 0; d < 64; d++) quantized[d] = Math.max(-127, Math.min(127, Math.round(acc[d] / norm * 127)));
					queryVocab[locKey] = encodeVec64ToBase64(quantized);
				}
			}
		}
	}
	const outSynonyms = {};
	for (const [k, set] of synMap.entries()) outSynonyms[k] = Array.from(set);
	const outHighlightMap = {};
	for (const [k, set] of highlightMap.entries()) outHighlightMap[k] = Array.from(set);
	return {
		synonyms: outSynonyms,
		localeHighlightMap: outHighlightMap,
		localeConceptBridge: conceptBridge,
		queryVocab
	};
}
/**
* Applies a per-locale translation overlay (`{ locale, chunks: { [id]: { title?, section?, text? } }, queryVocab? }`)
* onto `indexData` in place, or restores canonical `en-US` when `localeOverlay` is null/undefined
* or `localeOverlay.locale === 'en-US'`.
*
* When a non-English overlay is active, each chunk displays the localized `{ title, section, text }`
* while storing the canonical English text in `chunk._searchExtraText` so `prepareSearchIndex` and
* `searchHybridIndex` match queries in both the active locale AND English (including code-mixed queries).
*
* @param {object} indexData
* @param {object | null | undefined} localeOverlay
* @returns {object}
*/
function applyLocaleOverlay(indexData, localeOverlay) {
	if (!indexData || !Array.isArray(indexData.chunks)) return indexData;
	unpackSearchIndex(indexData);
	if (!indexData._enQueryVocab) indexData._enQueryVocab = { ...indexData.queryVocab || {} };
	if (!indexData._enVocab64) indexData._enVocab64 = { ...indexData.vocab64 || {} };
	if (!indexData._enSynonyms) indexData._enSynonyms = {
		...SYNONYM_MAP,
		...indexData.synonyms || {}
	};
	if (!indexData._enPreparedIdf && (!indexData.activeLocale || indexData.activeLocale === "en-US")) prepareSearchIndex(indexData);
	for (const chunk of indexData.chunks) {
		if (!chunk._en) {
			chunk._en = {
				title: chunk.title || "",
				rawTitle: chunk.rawTitle || chunk.title || "",
				section: chunk.section ?? chunk.heading ?? chunk.sectionTitle ?? "",
				heading: chunk.heading ?? chunk.section ?? chunk.sectionTitle ?? "",
				sectionTitle: chunk.sectionTitle ?? chunk.section ?? chunk.heading ?? "",
				parentHeading: chunk.parentHeading || "",
				text: chunk.text ?? chunk.snippet ?? "",
				snippet: chunk.snippet ?? chunk.text ?? ""
			};
			if (typeof chunk.description === "string") chunk._en.description = chunk.description;
		}
		chunk.title = chunk._en.title;
		chunk.rawTitle = chunk._en.rawTitle;
		chunk.section = chunk._en.section;
		chunk.heading = chunk._en.heading;
		chunk.sectionTitle = chunk._en.sectionTitle;
		chunk.parentHeading = chunk._en.parentHeading;
		chunk.text = chunk._en.text;
		chunk.snippet = chunk._en.snippet;
		if (chunk._en.description !== void 0) chunk.description = chunk._en.description;
		delete chunk._searchExtraText;
	}
	if (!localeOverlay || localeOverlay.locale === "en-US") {
		indexData.queryVocab = { ...indexData._enQueryVocab };
		indexData.vocab64 = { ...indexData._enVocab64 };
		indexData.synonyms = { ...indexData._enSynonyms };
		indexData.localeHighlightMap = {};
		indexData.localeConceptBridge = {};
		indexData.activeLocale = "en-US";
		delete indexData._prepared;
		return prepareSearchIndex(indexData);
	}
	if (!indexData._overlayPrepCache) indexData._overlayPrepCache = /* @__PURE__ */ new WeakMap();
	const cachedOverlayPrep = indexData._overlayPrepCache.get(localeOverlay);
	const overlayChunks = localeOverlay.chunks || {};
	const seenPageUrls = /* @__PURE__ */ new Set();
	for (let i = 0; i < indexData.chunks.length; i++) {
		const chunk = indexData.chunks[i];
		const isFirstChunkOfPage = chunk.pageUrl ? !seenPageUrls.has(chunk.pageUrl) : false;
		if (chunk.pageUrl) seenPageUrls.add(chunk.pageUrl);
		const ov = findOverlayChunk(overlayChunks, chunk, isFirstChunkOfPage);
		if (ov && typeof ov === "object") {
			if (ov.title) {
				chunk.title = ov.title;
				chunk.rawTitle = ov.rawTitle || stripSurfaceSuffix(ov.title) || ov.title;
			}
			if (ov.section || ov.heading || ov.sectionTitle || ov.category) {
				const nextHeading = ov.heading || ov.section || ov.sectionTitle || chunk._en.heading;
				chunk.heading = nextHeading;
				if (ov.category) {
					chunk.section = ov.category;
					chunk.sectionTitle = ov.sectionTitle || ov.category;
				} else if (chunk._en.section && chunk._en.section !== chunk._en.heading) {
					chunk.section = chunk._en.section;
					chunk.sectionTitle = ov.sectionTitle || chunk._en.sectionTitle || chunk._en.section;
				} else {
					chunk.section = nextHeading;
					chunk.sectionTitle = ov.sectionTitle || nextHeading;
				}
			}
			if (ov.text || ov.snippet) {
				chunk.text = ov.text ?? ov.snippet;
				chunk.snippet = ov.snippet ?? ov.text;
			}
			if (ov.parentHeading) chunk.parentHeading = ov.parentHeading;
			if (chunk._en.description !== void 0) {
				const ovDescription = ov.description || (ov.title ? deriveReleaseDescription(ov.title, {
					rawTitle: ov.rawTitle || chunk._en.rawTitle,
					productLabel: chunk.productLabel,
					version: chunk.version
				}) : "");
				if (ovDescription) chunk.description = ovDescription;
			}
			chunk._searchExtraText = `${chunk._en.title} ${chunk._en.section} ${chunk._en.heading || ""} ${chunk._en.text}`.trim();
		}
		if (cachedOverlayPrep?.chunkNorms?.[i]) {
			chunk._idx = i;
			chunk._norm = cachedOverlayPrep.chunkNorms[i];
		}
	}
	if (cachedOverlayPrep) {
		indexData.queryVocab = cachedOverlayPrep.queryVocab;
		indexData.vocab64 = cachedOverlayPrep.vocab64;
		indexData.synonyms = cachedOverlayPrep.synonyms;
		indexData._mergedSynonyms = cachedOverlayPrep.mergedSynonyms;
		indexData.localeHighlightMap = cachedOverlayPrep.localeHighlightMap;
		indexData.localeConceptBridge = cachedOverlayPrep.localeConceptBridge;
		indexData.idf = cachedOverlayPrep.idf;
		indexData._tokenFieldMasks = cachedOverlayPrep.tokenFieldMasks || (cachedOverlayPrep.tokenFieldMasks = /* @__PURE__ */ new Map());
		indexData._tokenDocFreq = cachedOverlayPrep.tokenDocFreq || (cachedOverlayPrep.tokenDocFreq = /* @__PURE__ */ new Map());
		indexData._lazyIdf = cachedOverlayPrep.lazyIdf || (cachedOverlayPrep.lazyIdf = /* @__PURE__ */ new Map());
		indexData.activeLocale = localeOverlay.locale || "en-US";
		invalidateReleaseInfo(indexData);
		indexData._prepared = true;
		return indexData;
	}
	const hasPrebuiltBridge = Boolean(localeOverlay.localeSynonyms && typeof localeOverlay.localeSynonyms === "object") && Boolean(localeOverlay.localeHighlightMap && typeof localeOverlay.localeHighlightMap === "object") && Boolean(localeOverlay.localeConceptBridge && typeof localeOverlay.localeConceptBridge === "object");
	let mergedOverlayVocab;
	let nextSynonyms;
	let nextHighlightMap;
	let nextConceptBridge;
	if (hasPrebuiltBridge) {
		mergedOverlayVocab = localeOverlay.queryVocab && typeof localeOverlay.queryVocab === "object" ? { ...localeOverlay.queryVocab } : {};
		nextSynonyms = { ...indexData._enSynonyms };
		for (const [k, addedVals] of Object.entries(localeOverlay.localeSynonyms)) {
			if (!Array.isArray(addedVals) || addedVals.length === 0) continue;
			const baseVals = Object.hasOwn(nextSynonyms, k) ? nextSynonyms[k] : null;
			if (Array.isArray(baseVals) && baseVals.length > 0) {
				const seen = new Set(baseVals.map((v) => String(v).toLowerCase()));
				const combined = [...baseVals];
				for (const v of addedVals) {
					if (typeof v !== "string" || !v) continue;
					const vl = v.toLowerCase();
					if (!seen.has(vl)) {
						seen.add(vl);
						combined.push(vl);
					}
				}
				nextSynonyms[k] = combined;
			} else nextSynonyms[k] = addedVals.slice();
		}
		nextHighlightMap = { ...localeOverlay.localeHighlightMap };
		nextConceptBridge = { ...localeOverlay.localeConceptBridge };
	} else {
		const baseVocabSource = Object.keys(indexData._enVocab64).length > 0 ? indexData._enVocab64 : indexData._enQueryVocab;
		const bridge = buildCrossLingualConceptBridge(indexData.chunks, overlayChunks, baseVocabSource, indexData._enSynonyms);
		mergedOverlayVocab = {
			...bridge.queryVocab,
			...localeOverlay.queryVocab && typeof localeOverlay.queryVocab === "object" ? localeOverlay.queryVocab : {}
		};
		nextSynonyms = bridge.synonyms;
		nextHighlightMap = {
			...bridge.localeHighlightMap,
			...localeOverlay.localeHighlightMap && typeof localeOverlay.localeHighlightMap === "object" ? localeOverlay.localeHighlightMap : {}
		};
		nextConceptBridge = {
			...bridge.localeConceptBridge,
			...localeOverlay.localeConceptBridge && typeof localeOverlay.localeConceptBridge === "object" ? localeOverlay.localeConceptBridge : {}
		};
	}
	indexData.queryVocab = {
		...indexData._enQueryVocab,
		...mergedOverlayVocab
	};
	if (Object.keys(indexData._enVocab64).length > 0 || Object.keys(mergedOverlayVocab).length > 0) indexData.vocab64 = {
		...indexData._enVocab64,
		...mergedOverlayVocab
	};
	indexData.synonyms = nextSynonyms;
	indexData.localeHighlightMap = nextHighlightMap;
	indexData.localeConceptBridge = nextConceptBridge;
	indexData.activeLocale = localeOverlay.locale || "en-US";
	delete indexData._prepared;
	prepareSearchIndex(indexData);
	indexData._overlayPrepCache.set(localeOverlay, {
		queryVocab: indexData.queryVocab,
		vocab64: indexData.vocab64,
		synonyms: indexData.synonyms,
		mergedSynonyms: indexData._mergedSynonyms,
		localeHighlightMap: indexData.localeHighlightMap,
		localeConceptBridge: indexData.localeConceptBridge,
		idf: indexData.idf,
		tokenFieldMasks: indexData._tokenFieldMasks,
		tokenDocFreq: indexData._tokenDocFreq,
		lazyIdf: indexData._lazyIdf,
		chunkNorms: indexData.chunks.map((c) => c._norm)
	});
	return indexData;
}
// src/search/modules/release-ranking.js
/**
* @fileoverview Release-note (changelog) intent detection, version extraction/comparison,
* and dedicated release group ranking.
*/
const EMPTY_RELEASE_GROUP = Object.freeze({
	releaseResults: [],
	releaseTotal: 0,
	releasePlacement: null,
	releaseInsertIndex: null,
	releaseIntent: null
});
/**
* Words that signal "show me release notes" (English + cheap localized forms).
* Matched against the lowercased, diacritic-folded query.
*/
const RELEASE_INTENT_PATTERNS = [
	/\bwhat'?s\s+new\b/,
	/\bwhats\s+new\b/,
	/\bwhat\s+is\s+new\b/,
	/^new$/,
	/\bnew\s+(?:in|on|for|features?|releases?|versions?|updates?|changes?)\b/,
	/\b(?:added|fixed|introduced|shipped|launched|released|deprecated)\b/,
	/\bwhen\s+(?:was|were|did|is|are|does|do|will)\b/,
	/\bsince\s+(?:when|v?\d)/,
	/\b(?:latest|recent)\s+(?:release|releases|version|versions|update|updates|changes)\b/,
	/\brelease(?:s|d)?\b/,
	/\bchangelog\b/,
	/\bnovedades\b/,
	/\bque\s+hay\s+de\s+nuevo\b/,
	/\b(?:anadido|agregado|corregido|lanzado|anadida|agregada)\b/,
	/\bnotas\s+de\s+(?:la\s+)?version\b/,
	/\bregistro\s+de\s+cambios\b/,
	/\bcuando\s+(?:se|fue|salio)\b/,
	/\bnovidades\b/,
	/\bo\s+que\s+ha\s+de\s+novo\b/,
	/\b(?:adicionado|corrigido|lancado)\b/,
	/\bnotas\s+de\s+lancamento\b/,
	/\bnouveautes\b/,
	/\bquoi\s+de\s+neuf\b/,
	/\b(?:ajoute|corrige)\b/,
	/\bnotes\s+de\s+version\b/,
	/\bneuerungen\b/,
	/\bwas\s+ist\s+neu\b/,
	/\b(?:hinzugefugt|behoben)\b/,
	/\bversionshinweise\b/,
	/\bnovita\b/,
	/\bnote\s+di\s+rilascio\b/,
	/\bco\s+nowego\b/,
	/\bnowosci\b/,
	/\bapa\s+yang\s+baru\b/,
	/\bcatatan\s+rilis\b/,
	/\byenilikler\b/,
	/\bne\s+yeni\b/,
	/\bdegisiklik\s+gunlugu\b/,
	/\bsurum\s+notlari\b/,
	/\b(?:eklendi|duzeltildi)\b/,
	/\bco\s+gi\s+moi\b/,
	/\btinh\s+nang\s+moi\b/,
	/\bnhat\s+ky\s+thay\s+doi\b/,
	/\bghi\s+chu\s+phat\s+hanh\b/,
	/\bwat\s+is\s+(?:er\s+)?nieuw\b/,
	/\bnieuwe\s+functies\b/,
	/\bwijzigingslogboek\b/,
	/\breleaseopmerkingen\b/,
	/\btoegevoegd\b/,
	/\bvad\s+ar\s+nytt\b/,
	/\bnya\s+funktioner\b/,
	/\bandringslogg\b/,
	/\bversionsanteckningar\b/,
	/\btillagd\b/,
	/\bco\s+je\s+noveho\b/,
	/\bnove\s+funkce\b/,
	/\bprehled\s+zmen\b/,
	/\bpoznamky\s+k\s+vydani\b/,
	/\bpridano\b/,
	/\bce\s+(?:este|e)\s+nou\b/,
	/\bnoutati\b/,
	/\bfunctii\s+noi\b/,
	/\bjurnal\s+de\s+modificari\b/,
	/\bnote\s+de\s+lansare\b/,
	/\badaugat\b/
];
/** Scriptio-continua intent markers (substring match). */
const RELEASE_INTENT_SUBSTRINGS = [
	"新機能",
	"新着",
	"新しい機能",
	"いつから",
	"いつ追加",
	"追加された",
	"修正された",
	"リリースノート",
	"変更履歴",
	"アップデート情報",
	"新功能",
	"新增",
	"更新日志",
	"更新日誌",
	"更新内容",
	"更新內容",
	"發行說明",
	"发行说明",
	"變更記錄",
	"什么时候",
	"什麼時候",
	"새로운 기능",
	"새 기능",
	"릴리스 노트",
	"변경 로그",
	"추가된",
	"ฟีเจอร์ใหม่",
	"มีอะไรใหม่",
	"บันทึกการเปลี่ยนแปลง",
	"नया क्या है",
	"नई सुविधा",
	"चेंजलॉग",
	"что нового",
	"новые функции",
	"список изменений",
	"журнал изменений",
	"що нового",
	"нові функції",
	"журнал змін",
	"список змін"
];
/** Substrings stripped from CJK/Thai query runs before content matching. */
const RELEASE_INTENT_STRIP_SUBSTRINGS = [
	...RELEASE_INTENT_SUBSTRINGS,
	"追加",
	"修正",
	"いつ",
	"リリース",
	"新"
];
/** Signals that the user wants the *first* release that introduced something. */
const EARLIEST_INTENT_RE = /\b(?:when|since|introduced|first|cuando|quand|wann|quando|kiedy|kapan|wanneer|nar|kdy|cand|ne\s+zaman|khi\s+nao)\b|когда|коли|いつ|什么时候|什麼時候|何时|何時|언제/;
/**
* Words that carry release intent or product scope but not topical content.
* They are removed before matching release text.
*/
const RELEASE_GENERIC_WORDS = /* @__PURE__ */ new Set([
	"antigravity",
	"google",
	"version",
	"versions",
	"release",
	"releases",
	"released",
	"changelog",
	"changelogs",
	"change",
	"changes",
	"note",
	"notes",
	"new",
	"whats",
	"latest",
	"recent",
	"added",
	"add",
	"fixed",
	"fix",
	"fixes",
	"introduced",
	"shipped",
	"launched",
	"deprecated",
	"when",
	"since",
	"first",
	"feature",
	"features",
	"update",
	"updates",
	"novedades",
	"novedad",
	"nuevo",
	"nueva",
	"anadido",
	"agregado",
	"corregido",
	"lanzado",
	"notas",
	"registro",
	"cambios",
	"cuando",
	"novidades",
	"novidade",
	"novo",
	"nova",
	"adicionado",
	"corrigido",
	"lancamento",
	"nouveautes",
	"nouveaute",
	"nouveau",
	"nouvelle",
	"neuf",
	"ajoute",
	"corrige",
	"neuerungen",
	"neu",
	"neue",
	"hinzugefugt",
	"behoben",
	"versionshinweise",
	"novita",
	"nowego",
	"nowosci",
	"baru",
	"rilis",
	"catatan",
	"что",
	"нового",
	"новые",
	"функции",
	"список",
	"изменений",
	"журнал",
	"примечания",
	"выпуску",
	"що",
	"нові",
	"функції",
	"змін",
	"примітки",
	"випуску",
	"yenilikler",
	"yeni",
	"degisiklik",
	"gunlugu",
	"surum",
	"notlari",
	"eklendi",
	"duzeltildi",
	"gi",
	"moi",
	"ghi",
	"chu",
	"nhat",
	"ky",
	"thay",
	"doi",
	"phat",
	"hanh",
	"tinh",
	"nang",
	"nieuw",
	"nieuwe",
	"wijzigingslogboek",
	"releaseopmerkingen",
	"release-opmerkingen",
	"opmerkingen",
	"functies",
	"toegevoegd",
	"ar",
	"nytt",
	"nya",
	"andringslogg",
	"versionsanteckningar",
	"versionsinformation",
	"funktioner",
	"tillagd",
	"noveho",
	"nove",
	"prehled",
	"seznam",
	"zmen",
	"poznamky",
	"vydani",
	"funkce",
	"pridano",
	"nou",
	"noi",
	"noutati",
	"jurnal",
	"modificari",
	"lansare",
	"functii",
	"adaugat"
]);
/** Query words that scope releases to one product (`chunk.product`). */
const RELEASE_PRODUCT_WORDS = {
	cli: "cli",
	agy: "cli",
	app: "hub",
	hub: "hub",
	ide: "ide",
	sdk: "sdk",
	python: "sdk",
	vscode: "vscode",
	jetbrains: "jetbrains",
	eclipse: "eclipse",
	zed: "zed",
	xcode: "xcode"
};
/** Words preceding an `x.y` number that make it a model/runtime version, not a release. */
const NON_RELEASE_VERSION_PREFIX_RE = /(?:gemini|gemma|claude|opus|sonnet|haiku|gpt|o\d|llama|flash|pro|python|node|nodejs|java|go|ruby|php|swift|kotlin|ios|android|macos|windows|ubuntu|debian|fedora|glibc|musl|gcc|clang|openssl|electron|chrome|chromium|oauth|http|tls|mcp|json|yaml|nano|banana|veo|imagen)\s*$/;
/** Model name words whose following numeric version (e.g. `gemini 3.8`) should stay a release content word. */
const MODEL_NAME_WORDS = /* @__PURE__ */ new Set([
	"gemini",
	"gemma",
	"claude",
	"opus",
	"sonnet",
	"haiku",
	"gpt",
	"llama",
	"nano",
	"banana",
	"veo",
	"imagen"
]);
const VERSION_IN_QUERY_RE = /(^|[^\p{L}\p{N}.])(v)?(\d+(?:\.\d+){1,3})(?![\p{N}]|\.\d)/gu;
/**
* Parses version numbers in a query (`2.22`, `v1.0.16`, `cli 1.0.16`).
* Bare `x.y` numbers only count when they are not a model/runtime version and
* are not the `2.0` product name.
*
* @param {string} qLower
* @returns {string[]}
*/
function extractQueryVersions(qLower) {
	const out = [];
	VERSION_IN_QUERY_RE.lastIndex = 0;
	let m;
	while ((m = VERSION_IN_QUERY_RE.exec(qLower)) !== null) {
		const hasV = Boolean(m[2]);
		const ver = m[3];
		const parts = ver.split(".");
		const before = qLower.slice(0, m.index + m[1].length);
		if (!hasV && parts.length === 2) {
			if (ver === "2.0" && !/\bversion\s*$/.test(before)) continue;
			if (NON_RELEASE_VERSION_PREFIX_RE.test(before)) continue;
		}
		if (!out.includes(ver)) out.push(ver);
	}
	return out;
}
/**
* Detects release intent (version numbers, "what's new" style words, localized
* equivalents) in a query.
*
* @param {string} query
* @returns {{ versions: string[], hasIntentWords: boolean, wantsEarliest: boolean, fixOnly: boolean, products: string[] }}
*/
function detectReleaseIntent(query) {
	const qLower = String(query || "").normalize("NFKC").toLowerCase().replace(/[\u2018\u2019\u02bc\u2032\u00b4`]/g, "'");
	const qFolded = foldDiacritics(qLower);
	const versions = extractQueryVersions(qLower);
	const hasIntentWords = RELEASE_INTENT_PATTERNS.some((re) => re.test(qFolded)) || RELEASE_INTENT_SUBSTRINGS.some((s) => qLower.includes(s));
	const wantsEarliest = EARLIEST_INTENT_RE.test(qFolded);
	let fixOnly = false;
	if (hasIntentWords) {
		const noFix = qFolded.replace(/\b(?:fixed|fixes|fix|corregido|corrigido|corrige|behoben|duzeltildi)\b/g, " ").replace(/修正された|修正/g, " ");
		fixOnly = !RELEASE_INTENT_PATTERNS.some((re) => re.test(noFix)) && !RELEASE_INTENT_SUBSTRINGS.some((sub) => noFix.includes(sub));
	}
	const products = [];
	const words = qFolded.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
	for (const w of words) {
		const p = RELEASE_PRODUCT_WORDS[w];
		if (p && !products.includes(p)) products.push(p);
	}
	if (/\bvs\s*code\b|\bvisual\s+studio\s+code\b/.test(qFolded)) {
		if (!products.includes("vscode")) products.push("vscode");
	} else if (/\bvisual\s+studio\b/.test(qFolded)) products.push("visual-studio");
	if (/\bantigravity\s+2\.0\b|^2\.0$/.test(qFolded) && !products.includes("hub")) products.push("hub");
	return {
		versions,
		hasIntentWords,
		wantsEarliest,
		fixOnly,
		products
	};
}
/**
* Extracts topical content words for release matching: drops stop words,
* intent/generic words, product scope words, and version numbers.
*
* @param {string} query
* @returns {string[]}
*/
function extractReleaseContentWords(query) {
	let text = foldDiacritics(String(query || "").normalize("NFKC").toLowerCase().replace(/[\u2018\u2019\u02bc\u2032\u00b4`]/g, "'")).replace(/\bwhat'?s\b/g, " ").replace(/\bvs\s*code\b|\bvisual\s+studio(?:\s+code)?\b/g, " ").replace(/'s\b/g, " ").replace(/'/g, " ");
	for (const s of RELEASE_INTENT_STRIP_SUBSTRINGS) if (text.includes(s)) text = text.split(s).join(" ");
	const words = [];
	let prevRawWord = "";
	for (const raw of text.split(/[^\p{L}\p{M}\p{N}/_.-]+/u)) {
		const w = raw.replace(/^[.:/-]+(?=[^-])|[.:/]+$/g, "").replace(/^[.]+/, "");
		if (!w) continue;
		if (/^v?\d+(?:\.\d+)*$/.test(w)) {
			if (/^\d+\.\d+$/.test(w) && MODEL_NAME_WORDS.has(prevRawWord)) words.push(w);
			prevRawWord = w;
			continue;
		}
		prevRawWord = w;
		if (STOP_WORDS.has(w) || RELEASE_GENERIC_WORDS.has(w)) continue;
		if (Object.hasOwn(RELEASE_PRODUCT_WORDS, w)) continue;
		if (CJK_THAI_TEST_RE.test(w)) {
			const stripped = stripConversationalFraming(w);
			for (const part of stripped.split(/(?:について|に関する|の|を|に|は|が|で|と|や|へ|も|的|和|与|與|이란|란|은|는|이|가|을|를)/u)) if (part && part.length >= 2) words.push(part);
			continue;
		}
		if (w.length < 2) continue;
		words.push(w);
	}
	return [...new Set(words)];
}
/**
* Compares dotted version strings numerically.
* @param {string} a
* @param {string} b
* @returns {number}
*/
function compareVersions(a, b) {
	const pa = String(a || "").split(".").map(Number);
	const pb = String(b || "").split(".").map(Number);
	for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
		const d = (pa[i] || 0) - (pb[i] || 0);
		if (d !== 0) return d;
	}
	return 0;
}
function releaseDateMs(chunk) {
	const t = Date.parse(chunk.date || "");
	return Number.isFinite(t) ? t : 0;
}
/**
* Returns the per-index release lookup (`index._releaseInfo`), building it on
* the first query that needs it so release chunks add no up-front cost to
* `prepareSearchIndex()`. Can also be called during idle time to prewarm.
*
* @param {any} indexData
* @returns {{ chunks: any[], newestMs: number }}
*/
function getReleaseInfo(indexData) {
	if (indexData._releaseInfo) return indexData._releaseInfo;
	if (!indexData._releaseChunks) invalidateReleaseInfo(indexData);
	const chunks = indexData._releaseChunks;
	let newestMs = 0;
	for (let i = 0; i < chunks.length; i++) {
		const c = chunks[i];
		c._relIdx = i;
		const norm = c._norm = computeChunkNorm(c);
		const desc = String(c.description || "").normalize("NFKC").toLowerCase();
		const descFolded = foldDiacritics(desc);
		const enDesc = String(c._en?.description || "").normalize("NFKC").toLowerCase();
		const headText = [
			norm.titleSearchLower,
			desc,
			descFolded !== desc ? descFolded : "",
			enDesc
		].filter(Boolean).join(" ");
		const introRaw = (c.snippet ?? c.text ?? "").normalize("NFKC").toLowerCase();
		c._rel = {
			headText,
			introText: `${introRaw} ${foldDiacritics(introRaw)}`,
			allText: `${headText}\n${norm.snippetLower}\n${norm.symbolsStr}`,
			dateMs: releaseDateMs(c),
			dedupeTokens: null
		};
		if (c._rel.dateMs > newestMs) newestMs = c._rel.dateMs;
	}
	indexData._releaseInfo = {
		chunks,
		newestMs,
		variantWeightsCache: /* @__PURE__ */ new Map()
	};
	return indexData._releaseInfo;
}
function releaseDedupeTokens(chunk) {
	const rel = chunk._rel;
	if (!rel.dedupeTokens) rel.dedupeTokens = new Set(tokenize(`${chunk._en?.description || chunk.description || ""} ${chunk._en?.text || chunk.snippet || ""}`).filter((t) => t.length >= 3).map((t) => stemToken(t)));
	return rel.dedupeTokens;
}
/**
* Returns a cached Float32Array of per-release field weights (`0`, `1.0`, `1.4`, `2.0`)
* for a single variant token `v` across `info.chunks`, along with its document frequency
* (`df`). Cleared automatically whenever `invalidateReleaseInfo()` runs.
*
* @param {{ chunks: any[], variantWeightsCache: Map<string, { weights: Float32Array, df: number }> }} info
* @param {string} v
* @returns {{ weights: Float32Array, df: number }}
*/
function getReleaseVariantWeights(info, v) {
	let entry = info.variantWeightsCache.get(v);
	if (entry !== void 0) return entry;
	const chunks = info.chunks;
	const n = chunks.length;
	const weights = new Float32Array(n);
	const tokRe = CJK_THAI_TEST_RE.test(v) ? null : getTokenBoundaryRegex(v);
	let df = 0;
	for (let i = 0; i < n; i++) {
		const rel = chunks[i]._rel;
		if (!rel.allText.includes(v) || tokRe !== null && !tokRe.test(rel.allText)) continue;
		if (rel.headText.includes(v) && (tokRe === null || tokRe.test(rel.headText))) weights[i] = 2;
		else if (rel.introText.includes(v) && (tokRe === null || tokRe.test(rel.introText))) weights[i] = 1.4;
		else weights[i] = 1;
		df++;
	}
	entry = {
		weights,
		df
	};
	info.variantWeightsCache.set(v, entry);
	return entry;
}
function buildWordVariants(word, index) {
	const conceptBridge = index.localeConceptBridge || {};
	const folded = foldDiacritics(word) || word;
	const stem = stemToken(folded) || folded;
	const variants = [{
		v: word,
		weight: 1
	}];
	if (folded !== word) variants.push({
		v: folded,
		weight: 1
	});
	if (stem !== folded && stem.length >= 3) variants.push({
		v: stem,
		weight: 1
	});
	const bridged = getOwnString(conceptBridge, word) || getOwnString(conceptBridge, folded) || getOwnString(conceptBridge, stem);
	if (bridged) variants.push({
		v: bridged,
		weight: 1
	});
	return variants;
}
function phraseInText(text, words) {
	if (words.length < 2) return false;
	const phrase = words.join(" ");
	if (text.includes(phrase)) return true;
	const stemmed = words.map((w) => stemToken(w) || w).join(" ");
	return stemmed !== phrase && text.includes(stemmed);
}
function toReleaseResult(chunk, score, exactVersion, matchType) {
	return {
		kind: "release",
		id: chunk.id,
		url: chunk.url,
		pageUrl: chunk.pageUrl || "/docs/changelog/",
		title: chunk.title,
		rawTitle: chunk.rawTitle || chunk.title,
		heading: chunk.heading || chunk.rawTitle || chunk.title,
		headingLevel: chunk.headingLevel || 2,
		parentHeading: chunk.parentHeading || "",
		product: chunk.product,
		productLabel: chunk.productLabel || chunk.surfaceLabel,
		version: chunk.version,
		date: chunk.date,
		releaseKey: chunk.releaseKey || `${chunk.product}/${chunk.version}`,
		surface: chunk.surface || "app",
		surfaceLabel: chunk.surfaceLabel || SURFACE_LABELS[chunk.surface] || "Antigravity App",
		section: chunk.section || "Releases",
		sectionTitle: chunk.section || "Releases",
		description: chunk.description || "",
		snippet: chunk.snippet ?? chunk.text ?? "",
		text: chunk.text ?? chunk.snippet ?? "",
		score: Number(score.toFixed(4)),
		denseScore: 0,
		lexicalScore: Number(score.toFixed(4)),
		exactScore: exactVersion ? 100 : 0,
		matchType,
		exactVersion,
		matchedText: "",
		subResults: []
	};
}
/** Releases published within this window with ≥80% token overlap are near-duplicates. */
const RELEASE_DEDUPE_WINDOW_MS = 18144e5;
function dedupeReleases(items, maxKept = Infinity) {
	const kept = [];
	for (const item of items) {
		if (kept.length >= maxKept) break;
		const a = releaseDedupeTokens(item.chunk);
		const aDate = item.chunk._rel.dateMs;
		if (!kept.some((k) => {
			if (Math.abs(k.chunk._rel.dateMs - aDate) > RELEASE_DEDUPE_WINDOW_MS) return false;
			const b = releaseDedupeTokens(k.chunk);
			if (a.size === 0 || b.size === 0) return false;
			let inter = 0;
			for (const t of a) if (b.has(t)) inter++;
			return inter / (a.size + b.size - inter) >= .8;
		})) kept.push(item);
	}
	return kept;
}
/**
* Ranks release chunks for a query in a separate pass and decides how the UI
* should place them relative to doc results.
*
* @param {any} index - Prepared index (release structures are built lazily)
* @param {string} query
* @param {{ requestedSurface: string|null, excludedSet: Set<string>|null, releasesOnly: boolean,
*   limit: number, queryVec64: Float32Array|null, bestDoc: {chunk: any, exactScore: number}|null, docCount: number,
*   docSurfaces?: Set<string> }} ctx
* @returns {{ ranked: any[], releaseResults: any[], releaseTotal: number,
*   releasePlacement: 'top'|'inline'|'bottom'|null, releaseInsertIndex: number|null,
*   releaseIntent: 'version'|'intent'|'rare'|null }}
*/
function rankReleases(index, query, ctx) {
	if (!index._releaseChunks || index._releaseChunks.length === 0) return {
		...EMPTY_RELEASE_GROUP,
		ranked: []
	};
	if (ctx.excludedSet && ctx.excludedSet.has("releases")) return {
		...EMPTY_RELEASE_GROUP,
		ranked: []
	};
	const info = getReleaseInfo(index);
	if (info.chunks.length === 0) return {
		...EMPTY_RELEASE_GROUP,
		ranked: []
	};
	if (ctx.excludedSet && ctx.excludedSet.has("releases")) return {
		...EMPTY_RELEASE_GROUP,
		ranked: []
	};
	const intent = detectReleaseIntent(query);
	const contentWords = extractReleaseContentWords(query);
	const effectiveExcluded = expandExcludedSurfaces(ctx.excludedSet);
	let scoped = info.chunks.filter((c) => {
		if (ctx.requestedSurface && !ctx.releasesOnly) {
			if (ctx.requestedSurface === "ide") {
				if (c.surface !== "ide" && c.surface !== "antigravity-ide") return false;
			} else if (ctx.requestedSurface === "ide-extensions") {
				if (c.surface !== "ide") return false;
			} else if (c.surface !== ctx.requestedSurface) return false;
		}
		if (effectiveExcluded && effectiveExcluded.has(c.surface)) return false;
		return true;
	});
	if (intent.products.length > 0) {
		const byProduct = scoped.filter((c) => intent.products.includes(c.product));
		if (byProduct.length > 0) scoped = byProduct;
	}
	if (scoped.length === 0) return {
		...EMPTY_RELEASE_GROUP,
		ranked: []
	};
	const exact = [];
	for (const ver of intent.versions) for (const c of scoped) {
		const cv = String(c.version || "");
		if (cv === ver) exact.push({
			chunk: c,
			eq: true
		});
		else if (cv.startsWith(`${ver}.`)) exact.push({
			chunk: c,
			eq: false
		});
	}
	if (exact.length > 0) {
		exact.sort((a, b) => {
			if (a.eq !== b.eq) return a.eq ? -1 : 1;
			if (a.eq) return b.chunk._rel.dateMs - a.chunk._rel.dateMs;
			return compareVersions(a.chunk.version, b.chunk.version);
		});
		const seen = /* @__PURE__ */ new Set();
		const ranked = [];
		for (const { chunk } of exact) {
			if (seen.has(chunk.id)) continue;
			seen.add(chunk.id);
			ranked.push(toReleaseResult(chunk, 1e3 - ranked.length, true, "exact"));
		}
		return finalizeReleaseGroup(ranked, ctx, "version", "top");
	}
	if (contentWords.length === 0) {
		if (!intent.hasIntentWords && !ctx.releasesOnly) return {
			...EMPTY_RELEASE_GROUP,
			ranked: []
		};
		const byDate = [...scoped].sort((a, b) => b._rel.dateMs - a._rel.dateMs);
		const leadProducts = /* @__PURE__ */ new Set();
		const lead = [];
		const rest = [];
		for (const c of byDate) if (!leadProducts.has(c.product)) {
			leadProducts.add(c.product);
			lead.push(c);
		} else rest.push(c);
		return finalizeReleaseGroup(dedupeReleases([...lead, ...rest].map((chunk) => ({
			chunk,
			score: 0
		})), Math.max(ctx.limit, 12)).map(({ chunk }, i) => toReleaseResult(chunk, 100 - i, false, "recent")), ctx, intent.hasIntentWords ? "intent" : null, intent.hasIntentWords ? "inline" : "bottom", scoped.length);
	}
	const wordVariants = contentWords.map((w) => buildWordVariants(w, index));
	const required = contentWords.length <= 2 ? contentWords.length : Math.ceil(contentWords.length * .65);
	const total = info.chunks.length;
	const nWords = wordVariants.length;
	const wordWeightArrays = new Array(nWords);
	const wordIdf = new Array(nWords);
	for (let wIdx = 0; wIdx < nWords; wIdx++) {
		const variants = wordVariants[wIdx];
		let combined;
		let df = 0;
		if (variants.length === 1 && variants[0].v && variants[0].weight === 1) {
			const entry = getReleaseVariantWeights(info, variants[0].v);
			combined = entry.weights;
			df = entry.df;
		} else {
			combined = new Float32Array(total);
			for (let vIdx = 0; vIdx < variants.length; vIdx++) {
				const { v, weight } = variants[vIdx];
				if (!v) continue;
				const vWeights = getReleaseVariantWeights(info, v).weights;
				for (let rIdx = 0; rIdx < total; rIdx++) {
					const wv = vWeights[rIdx] * weight;
					if (wv > combined[rIdx]) combined[rIdx] = wv;
				}
			}
			for (let rIdx = 0; rIdx < total; rIdx++) if (combined[rIdx] > 0) df++;
		}
		wordWeightArrays[wIdx] = combined;
		wordIdf[wIdx] = Math.log(1 + (total - df + .5) / (df + .5));
	}
	let matched = [];
	for (let sIdx = 0; sIdx < scoped.length; sIdx++) {
		const c = scoped[sIdx];
		const rIdx = c._relIdx;
		let lex = 0;
		let hits = 0;
		let strong = true;
		for (let i = 0; i < nWords; i++) {
			const wv = wordWeightArrays[i][rIdx];
			if (wv > 0) {
				hits++;
				lex += wv * wordIdf[i];
				if (wv < 2) strong = false;
			}
		}
		if (hits < required) continue;
		const phrase = phraseInText(c._rel.allText, contentWords);
		if (phrase) lex *= 1.5;
		let dense = 0;
		if (ctx.queryVec64) {
			const v = c.vec64 instanceof Int8Array ? c.vec64 : c.vec64 ? c.vec64 = decodeVec64(c.vec64) : void 0;
			if (v) dense = Math.max(0, cosineSimilarityVec(ctx.queryVec64, v));
		}
		matched.push({
			chunk: c,
			lex,
			dense,
			phrase,
			hits,
			strong
		});
	}
	if (matched.length === 0) return {
		...EMPTY_RELEASE_GROUP,
		ranked: []
	};
	if (contentWords.length >= 2 && matched.some((m) => m.phrase)) matched = matched.filter((m) => m.phrase);
	const newest = info.newestMs || Date.now();
	for (const m of matched) {
		const ageDays = Math.max(0, (newest - m.chunk._rel.dateMs) / 864e5);
		const recency = Math.exp(-ageDays / 150);
		const timeFactor = intent.wantsEarliest ? 1 - recency : recency;
		const surfaceFactor = intent.products.length === 0 && !intent.wantsEarliest && ctx.docSurfaces && ctx.docSurfaces.has(m.chunk.surface) ? 1.25 : 1;
		m.score = (m.lex + 1.5 * m.dense) * (1 + .35 * timeFactor) * surfaceFactor;
	}
	matched.sort((a, b) => b.score - a.score || (intent.wantsEarliest ? a.chunk._rel.dateMs - b.chunk._rel.dateMs : b.chunk._rel.dateMs - a.chunk._rel.dateMs));
	const ranked = dedupeReleases(matched).map((m) => {
		const res = toReleaseResult(m.chunk, m.score, false, m.phrase || m.hits > 1 ? "exact" : "lexical");
		let matchedText;
		Object.defineProperty(res, "matchedText", {
			enumerable: true,
			configurable: true,
			get() {
				if (matchedText === void 0) matchedText = findReleaseMatchedText(m.chunk, wordVariants);
				return matchedText;
			},
			set(value) {
				matchedText = value;
			}
		});
		Object.defineProperty(res, "_strong", { value: m.strong });
		Object.defineProperty(res, "_full", { value: m.hits === contentWords.length });
		return res;
	});
	const relStrong = ranked[0]._strong !== false && ranked[0]._full === true;
	const docStrong = isStrongDocHit(ctx.bestDoc, contentWords, wordVariants);
	if (intent.hasIntentWords) {
		let placement = "bottom";
		if (relStrong && !docStrong) placement = "top";
		else if (relStrong || !docStrong) placement = "inline";
		if (placement === "top" && intent.fixOnly) placement = "inline";
		return finalizeReleaseGroup(ranked, ctx, "intent", placement);
	}
	const fullCoverage = matched.filter((m) => m.hits === contentWords.length).length;
	if (fullCoverage > 0 && fullCoverage <= 3 && !docStrong) return finalizeReleaseGroup(ranked, ctx, "rare", relStrong ? "top" : "inline");
	return finalizeReleaseGroup(ranked, ctx, null, "bottom");
}
/**
* Picks the release sentence (intro or [Improvement]/[Patch] bullet) that best
* explains why a release matched, for releases whose title/description does not
* mention the query. Returns '' when the description already matches.
*
* @param {any} chunk
* @param {{ v: string }[][]} wordVariants
* @returns {string}
*/
function findReleaseMatchedText(chunk, wordVariants) {
	const rel = chunk._rel;
	const hits = (text) => {
		let n = 0;
		for (const variants of wordVariants) if (variants.some(({ v }) => CJK_THAI_TEST_RE.test(v) ? text.includes(v) : matchesTokenInText(text, v))) n++;
		return n;
	};
	if (hits(rel.headText) === wordVariants.length) return "";
	const sentences = `${chunk.snippet ?? chunk.text ?? ""} ${chunk.rest || ""}`.split(/(?<=[.!?。！？])\s+|\n+/u).map((t) => t.replace(/^[\s.]+/, "").trim()).filter((t) => t.length >= 12);
	let best = "";
	let bestHits = 0;
	for (const sentence of sentences) {
		const lower = sentence.normalize("NFKC").toLowerCase();
		const n = hits(`${lower} ${foldDiacritics(lower)}`);
		if (n > bestHits) {
			best = sentence;
			bestHits = n;
			if (n === wordVariants.length) break;
		}
	}
	if (!best) return "";
	best = best.replace(/\s+([.,;:!?])/g, "$1").replace(/\s{2,}/g, " ");
	const lower = best.normalize("NFKC").toLowerCase();
	let at = -1;
	for (const variants of wordVariants) for (const { v } of variants) {
		const idx = lower.indexOf(v);
		if (idx >= 0 && (at < 0 || idx < at)) at = idx;
	}
	let out = best;
	if (at > 30) {
		const space = best.indexOf(" ", at - 30);
		const start = space >= 0 && space < at ? space + 1 : at;
		out = `…${best.slice(start)}`;
	}
	if (out.length > 160) {
		const cut = out.lastIndexOf(" ", 157);
		out = `${out.slice(0, cut > 100 ? cut : 157).trimEnd()}…`;
	}
	return out;
}
/**
* Whether the best doc hit is a strong answer on its own: an exact symbol /
* title match (`exactScore >= 12`), a title/heading/page slug naming every
* topical word, or a doc that contains the topical phrase.
*
* @param {{ chunk: any, exactScore: number } | null} bestDoc
* @param {string[]} words
* @param {{ v: string }[][]} wordVariants
* @returns {boolean}
*/
function isStrongDocHit(bestDoc, words, wordVariants) {
	if (!bestDoc || !bestDoc.chunk) return false;
	if ((bestDoc.exactScore || 0) >= 12) return true;
	const norm = bestDoc.chunk._norm || (bestDoc.chunk._norm = computeChunkNorm(bestDoc.chunk));
	const titleText = `${norm.titleSearchLower}\n${norm.headingSearchLower}\n${(bestDoc.chunk.pageUrl || "").toLowerCase()}`;
	return wordVariants.every((variants) => variants.some(({ v }) => CJK_THAI_TEST_RE.test(v) ? titleText.includes(v) : matchesTokenInText(titleText, v))) || docCoversWords(bestDoc.chunk, words, wordVariants);
}
function docCoversWords(docChunk, words, wordVariants) {
	if (!docChunk) return false;
	const norm = docChunk._norm || (docChunk._norm = computeChunkNorm(docChunk));
	const text = `${norm.titleSearchLower}\n${norm.headingSearchLower}\n${norm.snippetLower}`;
	if (words.length >= 2) return phraseInText(text, words);
	return wordVariants[0].some(({ v }) => matchesTokenInText(text, v));
}
function finalizeReleaseGroup(ranked, ctx, releaseIntent, placement, total = ranked.length) {
	let releasePlacement = placement;
	if (ctx.docCount === 0 && ranked.length > 0) releasePlacement = "top";
	const shown = ctx.releasesOnly ? ranked.slice(0, ctx.limit) : ranked.filter((r, i) => i === 0 || r._strong !== false).slice(0, ctx.limit);
	const releaseInsertIndex = releasePlacement === "top" ? 0 : releasePlacement === "inline" ? 1 : null;
	return {
		ranked,
		releaseResults: shown,
		releaseTotal: ranked.length > 0 ? total : 0,
		releasePlacement: ranked.length > 0 ? releasePlacement : null,
		releaseInsertIndex: ranked.length > 0 ? releaseInsertIndex : null,
		releaseIntent: ranked.length > 0 ? releaseIntent : null
	};
}
/**
* Attaches the non-enumerable `results` alias plus the release-group props
* (`releaseResults`, `releaseTotal`, `releasePlacement`, `releaseInsertIndex`,
* `releaseIntent`) to a result array so every return path has the same shape.
*
* @param {any[]} arr
* @param {Record<string, any>} [releaseGroup]
* @returns {any[] & { results: any[] }}
*/
function withResultsProp(arr, releaseGroup) {
	const group = releaseGroup || EMPTY_RELEASE_GROUP;
	const props = {
		results: arr,
		releaseResults: group.releaseResults || [],
		releaseTotal: group.releaseTotal || 0,
		releasePlacement: group.releasePlacement || null,
		releaseInsertIndex: group.releaseInsertIndex === void 0 ? null : group.releaseInsertIndex,
		releaseIntent: group.releaseIntent || null
	};
	for (const [key, value] of Object.entries(props)) Object.defineProperty(arr, key, {
		value,
		enumerable: false,
		configurable: true,
		writable: true
	});
	return arr;
}
// src/search/modules/surface-boosts.js
/**
* @fileoverview Query-invariant surface disambiguation context builder and per-chunk
* surface boost/penalty evaluator. Separated from `hybrid-ranking.js` so V8 compiles
* the core per-chunk lexical/exact scoring loop quickly without 1,200 lines of cold
* surface-disambiguation branches in the same function body.
*/
/**
* Computes all query-invariant surface disambiguation predicates, target URLs,
* and sets once per query so `computeChunkSurfaceBoost()` does zero regex or
* string-building work per chunk.
*
* @param {object} params
* @returns {object}
*/
function buildSurfaceBoostContext({ qLower, qFolded, intent, requestedSurface, primaryTokens, primaryTokenSet, bridgedEnglishStems, wantsChangelogOrVersion, hasSandboxTerm, hasPermissionTerm, preparedSymbols, isSingleTechnicalIdentifier, singlePrimarySynDocUrls, jaSettingTopic, jaSettingTopicBridge }) {
	const wantsMcpCanonical = !intent.wantsSdk && /\bmcp\b/i.test(qLower) && !qLower.includes("mcp_config") && !qLower.includes("import gemini") && !qLower.includes("build") && !qLower.includes("author") && !qLower.includes("mcp app") && !qLower.includes("oauth");
	const wantsSandboxCanonical = hasSandboxTerm && !qLower.includes("agent-settings") && !qLower.includes("agent settings") && !qLower.includes("strict") && !qLower.includes("troubleshoot");
	const wantsPurePermissionsBoost = hasPermissionTerm && !hasSandboxTerm && requestedSurface !== "business" && !/\b(?:business|company|org|organization|team)\b/.test(qFolded) && !intent.wantsSdk && !qLower.includes("/permissions") && !qFolded.includes("browser") && !qFolded.includes("admin") && !qFolded.includes("enterprise") && !qFolded.includes("workspace") && !qFolded.includes("trust") && !qFolded.includes("hook") && !qFolded.includes("remote") && !qFolded.includes("unattended") && !qFolded.includes("guardrail") && !qFolded.includes("audit");
	const wantsSubagentsCanonical = !intent.wantsSdk && (qLower.includes("子代理") || qLower.includes("子智能体") || qLower.includes("子代理程式") || qLower.includes("サブエージェント") || qLower.includes("서브에이전트") || qLower.includes("ซับเอเจนต์") || qLower.includes("सब-एजेंट") || qLower.includes("सबएजेंट") || qFolded.includes("subagent") || qFolded.includes("sub-agent") || qFolded.includes("sous-agent") || qFolded.includes("podagen") || qFolded.includes("subagen"));
	const wantsApprovalMode = qLower.includes("approval-mode");
	const wantsLocalizedBrowserAuto = (qLower.includes("ブラウザ") || qLower.includes("浏览器") || qLower.includes("瀏覽器") || qLower.includes("브라우저") || qLower.includes("เบราว์เซอร์") || qLower.includes("ब्राउज़र") || qLower.includes("browser")) && (qLower.includes("自動化") || qLower.includes("自动化") || qLower.includes("자동화") || qLower.includes("อัตโนมัติ") || qLower.includes("ऑटोमेशन") || qLower.includes("otomatisasi"));
	const wantsLocalizedShortcuts = qLower.includes("ショートカット") || qLower.includes("단축키") || qLower.includes("คีย์ลัด") || qLower.includes("शॉर्टकट") || qLower.includes("pintasan") || qLower.includes("快捷键") || qLower.includes("快速鍵");
	const wantsLocalizedAutocomplete = qLower.includes("补全") || qLower.includes("コード補完") || qLower.includes("코드 완성");
	const wantsLocalizedInstallAuth = (qLower.includes("安装") || qLower.includes("安裝") || qLower.includes("설치") || qLower.includes("การติดตั้ง") || qLower.includes("इंस्टॉलेशन") || qLower.includes("instalasi")) && (qLower.includes("验证") || qLower.includes("认证") || qLower.includes("驗證") || qLower.includes("인증") || qLower.includes("การยืนยันตัวตน") || qLower.includes("ऑथेंटिकेशन") || qLower.includes("प्रमाणीकरण") || qLower.includes("autentikasi"));
	const wantsNamedModel = (qLower.includes("claude 5.5") || qLower.includes("opus 5.5") || qLower.includes("sonnet 5.5") || qLower.includes("gemini neon") || qLower.includes("gemini carbon") || qLower.includes("gemini helium") || qLower.includes("gemini hydrogen") || qLower.includes("gemini argon") || qLower.includes("gemini 4 neon") || qLower.includes("gemini 4 carbon") || qLower.includes("gemini 4 hydrogen") || qLower.includes("gemini 4 argon")) && !qLower.includes("enterprise") && !intent.wantsBlog && requestedSurface !== "blog";
	const wantsOrchestrator = /\borchestrator\b/.test(qLower) && !qLower.includes("enterprise") && !intent.wantsBlog && requestedSurface !== "blog";
	const wantsKnowledgeWork = qLower.includes("knowledge work") && !intent.wantsBlog && requestedSurface !== "blog";
	const wantsPaygo = (qLower.includes("pay as you go") || qLower.includes("pay-as-you-go") || qLower.includes("paygo")) && !qLower.includes("workspace") && !qLower.includes("enterprise") && !qLower.includes("team") && !qLower.includes("admin");
	const wantsWorkspacePaygo = qLower.includes("workspace") && (qLower.includes("pay as you go") || qLower.includes("pay-as-you-go") || qLower.includes("paygo") || qLower.includes("prepaid"));
	const wantsApiKey = (/\bapi\s+keys?\b/.test(qLower) || qLower === "byok") && !qLower.includes("plugin") && !qLower.includes("marketplace") && !qLower.includes("oauth") && !qLower.includes("mcp") && !intent.wantsSdk;
	const wantsBusinessApiKey = wantsApiKey && (requestedSurface === "business" || /\b(?:enterprise|business|company|org|admin)\b/.test(qLower));
	const hasTroubleshootCue = /\b(?:troubleshoot(?:ing)?|fix|broken|fail(?:ed|ing|s)?|error|issue|issues|problem|stuck|cant|cannot|unable)\b/.test(qLower);
	const hasLoginCue = /\b(?:log\s*in|login|sign[\s-]?in|signin)\b/.test(qLower);
	const wantsLoginTroubleshoot = hasTroubleshootCue && hasLoginCue && !intent.wantsCli && !intent.wantsSdk && !intent.wantsIdeExtensions && !intent.wantsAntigravityIde && !qLower.includes("acp");
	const wantsBusinessTroubleshoot = wantsLoginTroubleshoot && (requestedSurface === "business" || /\b(?:business|enterprise|workspace|team|license|sso|byoid|wif|admin|org)\b/.test(qLower));
	const wantsVpc = /\bvpc(?:\s*[- ]?sc|\s+service\s+controls?)?\b/.test(qLower);
	const wantsVpcNetworking = wantsVpc && /\b(?:psc|private\s+service\s+connect|network(?:ing)?|endpoint|endpoints|dns|firewall|proxy|mtls|region(?:al)?)\b/.test(qLower);
	const hasSkillsPrimaryOrBridge = primaryTokens.includes("skills") || primaryTokens.includes("skill") || bridgedEnglishStems.has("skills") || bridgedEnglishStems.has("skill");
	const hasRulesPrimaryOrBridge = primaryTokens.includes("rules") || primaryTokens.includes("rule") || bridgedEnglishStems.has("rules") || bridgedEnglishStems.has("rule");
	const isRulesVsSkillsComparison = /\b(?:vs\.?|versus|compare|comparison|difference|differences|or)\b/.test(qLower) && hasSkillsPrimaryOrBridge && hasRulesPrimaryOrBridge;
	const wantsFeatureWord = qLower.includes("feature");
	const mentionsExternalMigrationTool = /\b(?:migrat[a-z]*|cursor|claude|codex|jules|firebase|gemini\s+cli|copilot|windsurf|revert)\b/.test(qLower);
	const wantsAgentsMd = /\bagents\.md\b/.test(qLower) && !mentionsExternalMigrationTool && !qLower.includes("plugin");
	const wantsGoogleAiPlan = (/\bgoogle\s+ai\s+(?:pro|ultra)\b/.test(qLower) || /\b(?:pro|ultra)\s+plan\b/.test(qLower)) && !intent.wantsBlog && requestedSurface !== "blog";
	const wantsBrowserAutomation = /\bbrowser\s+automation\b/.test(qLower);
	const wantsSwarmCanonical = /\bswarm\b/.test(qLower) && !qLower.includes("teamwork") && !qLower.includes("subagent") && !/\b(?:vs|versus|compare|difference)\b/.test(qLower);
	const wantsParallelAgents = (/\b(?:parallel|concurrent|simultaneous)\s+(?:ai\s+)?agents?\b/.test(qLower) || /\bagents?\s+in\s+parallel\b/.test(qLower) || /\bmultiple\s+(?:ai\s+)?agents?\b/.test(qLower) && /\b(?:parallel|concurrent|simultaneous|different\s+parts|separate\s+parts)\b/.test(qLower)) && !qLower.includes("project") && !qLower.includes("workspace") && !qLower.includes("worktree") && !/\b(?:teamwork|critique|propose|proof|research|debate)\b/.test(qLower);
	const isComplianceQuery = /\b(?:soc\s*2|hipaa|zero\s+data\s+retention|data\s+retention)\b/.test(qLower);
	const isPrivacyOrTrainingQuery = !isComplianceQuery && qLower !== "privacy" && !/^privacy\s+policy$/.test(qLower) && /\b(?:train(?:ing|ed)?|collect(?:ion|ed|ing)?|sent|send|share(?:d|ing)?|retain(?:ed)?|retention|privacy|telemetry|opt[\s-]?out)\b/.test(qLower) && /\b(?:code|prompts?|data|google|servers?|training|privacy|telemetry)\b/.test(qLower) && !qLower.includes("mcp") && !qLower.includes("proxy");
	const wantsLogsLocation = /\blog(?:s|file|files)?\b/.test(qLower) && /\b(?:where|find|locat(?:e|ion)|stor(?:e|ed)|path|dir(?:ectory)?|folder|debug|troubleshoot)\b/.test(qLower) && !qLower.includes("sidecar") && !qLower.includes("audit") && !qLower.includes("changelog");
	const wantsUpdateCli = /\b(?:update|upgrade)\s+(?:the\s+)?(?:antigravity\s+)?cli\b/.test(qLower) || /\bagy\s+update\b/.test(qLower);
	const wantsUninstall = /\buninstall\b/.test(qLower) && !/\b(?:migrat[a-z]*|cursor|claude|codex|jules)\b/.test(qLower);
	const wantsMarketplaceTool = /^(?:slack|figma|linear|jira|notion)$/i.test(qLower) && !intent.wantsBlog && requestedSurface !== "blog";
	const wantsAdcAuth = /\bagy_adc_auth\b/.test(qLower);
	const isRemoteComparisonQuery = qLower.includes("remote agent") && qLower.includes("remote control") || /\b(?:vs|versus|difference|differences|compare|comparison|or)\b/.test(qLower) && (qLower.includes("remote agent") || qLower.includes("remote control"));
	const hasLocalRemoteControlCue = /\b(?:control|ssh|qr|pair(?:ing)?|local|workstation|desktop|phone|host|webrtc|tunnel|daemon)\b/.test(qLower);
	const isGenericRemoteQuery = !isRemoteComparisonQuery && !hasLocalRemoteControlCue && !qLower.includes("jules") && !qLower.includes("cursor") && !qLower.includes("admin") && !qLower.includes("enterprise") && !qLower.includes("mcp") && !qLower.includes("debug") && !qLower.includes("repo") && !qLower.includes("git") && /^(?:remote(?:\s+(?:sessions?|coding|work|mobile|app|cli|tasks?|runs?))?|远程|遠端|リモート|원격)$/i.test(qLower);
	const isExactRemotePairQuery = !isRemoteComparisonQuery && !requestedSurface && (qLower === "remote agents" || qLower === "remote agent" || qLower === "remote control");
	const wantsCloudRemoteAgents = !intent.isCursorMigrationQuery && !isRemoteComparisonQuery && !hasLocalRemoteControlCue && !qLower.includes("cursor") && !qLower.includes("jules") && (/\bbackground agents?\b/.test(qLower) || /\bcloud agents?\b/.test(qLower) || /\bhosted\s+remote\s+agents?\b/.test(qLower) || /\blaptop\s+(?:is\s+)?closed\b/.test(qLower) || /\btasks?\s+in\s+the\s+cloud\b/.test(qLower) || /\brun\s+(?:autonomous\s+)?tasks?\s+remotely\b/.test(qLower) || qLower.includes("antigravity web") && !qLower.includes("main street"));
	const wantsQrRemoteControl = !isRemoteComparisonQuery && !intent.wantsMobile && requestedSurface !== "mobile" && (/\bqr\s+code\b/.test(qLower) || /\bpair(?:ing)?\s+(?:a\s+)?(?:device|computer|workstation|desktop)\b/.test(qLower));
	const wantsAgentView = qLower.includes("agentview");
	const wantsAntigravityLive = qLower.includes("antigravity live") || qLower.includes("live chat");
	const strippedCmdUnfiltered = qLower.replace(/^\/|\.(json|md)$/g, "");
	const hyphenCmdUnfiltered = strippedCmdUnfiltered.replace(/_/g, "-");
	const isExplicitSlashQuery = qLower.startsWith("/") && !qLower.startsWith("//");
	const unfilteredDocUrl = `/docs/${hyphenCmdUnfiltered}/`;
	const unfilteredDocUrlPlural = `/docs/${hyphenCmdUnfiltered}s/`;
	const unfilteredCmdUrl = `/docs/commands/${hyphenCmdUnfiltered}/`;
	const unfilteredCmdUrlPlural = `/docs/commands/${hyphenCmdUnfiltered}s/`;
	const unfilteredCliCmdUrl = `/docs/cli/commands/${hyphenCmdUnfiltered}/`;
	const unfilteredCliCmdUrlPlural = `/docs/cli/commands/${hyphenCmdUnfiltered}s/`;
	const slashSymbolsUnfiltered = preparedSymbols.filter((s) => s.hasCmdSlug);
	const noExplicitSurfaceIntent = !intent.wantsCli && !intent.wantsMobile && !intent.wantsAntigravityIde && !intent.wantsSdk && !intent.wantsIdeExtensions;
	const wantsFileAccess = qLower.includes("file access") || qLower.includes("secret files") || qLower.includes("dotenv");
	const wantsBlockCommand = qLower.includes("block") && (qLower.includes("command") || qLower.includes("terminal"));
	const wantsAllowlist = qLower.includes("allowlis") || qLower.includes("denylis") || qLower.includes("blocklist");
	const wantsStatusLine = qLower.includes("status line");
	const wantsTabAutocomplete = qLower.includes("tab autocomplete");
	const wantsClearOrContext = qLower.includes("clear conversation") || qLower.includes("context window");
	const wantsContextUsage = qLower.includes("context usage") || qLower.includes("context") && (qLower.includes("panel") || qLower.includes("breakdown") || qLower.includes("capacity") || qLower.includes("grid"));
	const wantsCliChangelog = wantsChangelogOrVersion && (qLower.includes("terminal") || qLower.includes("tui") || qLower.includes("viewer") || qLower.includes("scrollable") || qLower.includes("command") || qLower.includes("/changelog") || qLower.includes("agy changelog"));
	const wantsReasoningEffort = qLower.includes("thinks") || qLower.includes("reasoning depth") || qLower.includes("thinking budget") || qLower.includes("thoroughness");
	const wantsReusableSkills = qLower.includes("reusable") || qLower.includes("playbook") || qLower.includes("instruction folder");
	const wantsBareSkillsBoost = !intent.wantsAntigravityIde && !intent.wantsCli && !intent.wantsSdk && primaryTokens.length <= 2 && hasSkillsPrimaryOrBridge && !qLower.includes("migrat") && !qLower.includes("переход") && !qLower.includes("перехід") && !qLower.includes("workflow") && !qLower.includes("discover") && !qLower.includes("plugin") && !qLower.includes("slash") && !qLower.includes("command");
	const wantsSkillsAndRulesBoost = !isRulesVsSkillsComparison && !intent.wantsAntigravityIde && !intent.wantsCli && !intent.wantsSdk && hasSkillsPrimaryOrBridge && hasRulesPrimaryOrBridge;
	const wantsSummarizeHistory = qLower.includes("summarize") && qLower.includes("history");
	const wantsDiagnosticLogs = qLower.includes("diagnostic") || qLower.includes("cli.log");
	const wantsCiHeadless = qLower.includes("github actions") || /(?:^|[^\p{L}\p{M}\p{N}_-])ci(?:$|[^\p{L}\p{M}\p{N}_-])/u.test(qLower);
	const wantsNanoBanana = qLower.includes("nano banana");
	const wantsDangerSkip = (!requestedSurface || requestedSurface === "cli") && (qLower.startsWith("danger") || qLower.includes("skip-permissions") || qLower.includes("skip permissions"));
	const hasSpecificEditorIntent = intent.wantsJetbrains || intent.wantsZed || intent.wantsXcode || intent.wantsVscode || intent.wantsVisualStudio || intent.wantsEclipse;
	return {
		qLower,
		intent,
		requestedSurface,
		primaryTokenSet,
		wantsChangelogOrVersion,
		hasSandboxTerm,
		hasPermissionTerm,
		isSingleTechnicalIdentifier,
		singlePrimarySynDocUrls,
		wantsMcpCanonical,
		wantsSandboxCanonical,
		wantsPurePermissionsBoost,
		wantsSubagentsCanonical,
		wantsApprovalMode,
		wantsLocalizedBrowserAuto,
		wantsLocalizedShortcuts,
		wantsLocalizedAutocomplete,
		wantsLocalizedInstallAuth,
		wantsNamedModel,
		wantsOrchestrator,
		wantsKnowledgeWork,
		wantsPaygo,
		wantsWorkspacePaygo,
		wantsApiKey,
		wantsBusinessApiKey,
		wantsLoginTroubleshoot,
		wantsBusinessTroubleshoot,
		wantsVpc,
		wantsVpcNetworking,
		isRulesVsSkillsComparison,
		wantsFeatureWord,
		mentionsExternalMigrationTool,
		wantsAgentsMd,
		wantsGoogleAiPlan,
		wantsBrowserAutomation,
		wantsSwarmCanonical,
		wantsParallelAgents,
		isComplianceQuery,
		isPrivacyOrTrainingQuery,
		wantsLogsLocation,
		wantsUpdateCli,
		wantsUninstall,
		wantsMarketplaceTool,
		wantsAdcAuth,
		isRemoteComparisonQuery,
		isGenericRemoteQuery,
		isExactRemotePairQuery,
		wantsCloudRemoteAgents,
		wantsQrRemoteControl,
		wantsAgentView,
		wantsAntigravityLive,
		strippedCmdUnfiltered,
		hyphenCmdUnfiltered,
		isExplicitSlashQuery,
		unfilteredDocUrl,
		unfilteredDocUrlPlural,
		unfilteredCmdUrl,
		unfilteredCmdUrlPlural,
		unfilteredCliCmdUrl,
		unfilteredCliCmdUrlPlural,
		slashSymbolsUnfiltered,
		noExplicitSurfaceIntent,
		wantsFileAccess,
		wantsBlockCommand,
		wantsAllowlist,
		wantsStatusLine,
		wantsTabAutocomplete,
		wantsClearOrContext,
		wantsContextUsage,
		wantsCliChangelog,
		wantsReasoningEffort,
		wantsReusableSkills,
		wantsBareSkillsBoost,
		wantsSkillsAndRulesBoost,
		wantsSummarizeHistory,
		wantsDiagnosticLogs,
		wantsCiHeadless,
		wantsNanoBanana,
		wantsDangerSkip,
		hasSpecificEditorIntent,
		allowIdeExtensionBoosts: !requestedSurface || requestedSurface === "ide" || requestedSurface === "ide-extensions",
		wantsDownloadPage: !hasSpecificEditorIntent && !intent.wantsCli && !intent.wantsSdk && !intent.wantsAntigravityIde && !qLower.includes("release") && !qLower.includes("press") && !qLower.includes("logo") && /\bdownload\b/.test(qLower),
		wantsProductWord: qLower.includes("product"),
		jaSettingTopic,
		jaSettingTopicBridge
	};
}
/**
* Evaluates surface disambiguation boosts/penalties and applies any blog exact-score
* cap in place on `scoredItem`.
*
* @param {any} scoredItem
* @param {any} norm
* @param {any} sb - Context returned by `buildSurfaceBoostContext()`
*/
function applyChunkSurfaceBoost(scoredItem, norm, sb) {
	const chunk = scoredItem.chunk;
	let exactScore = scoredItem.exactScore;
	const { rawTitleLower, enRawTitleLower, topLevelDocsSlug, topLevelSlugSingular, symbolsLower, hasSymbols, chunkIdStr, isRootChunk } = norm;
	const { qLower, intent, requestedSurface, primaryTokenSet, wantsChangelogOrVersion, hasSandboxTerm, hasPermissionTerm, isSingleTechnicalIdentifier, singlePrimarySynDocUrls, wantsMcpCanonical, wantsSandboxCanonical, wantsPurePermissionsBoost, wantsSubagentsCanonical, wantsApprovalMode, wantsLocalizedBrowserAuto, wantsLocalizedShortcuts, wantsLocalizedAutocomplete, wantsLocalizedInstallAuth, wantsNamedModel, wantsOrchestrator, wantsKnowledgeWork, wantsPaygo, wantsWorkspacePaygo, wantsApiKey, wantsBusinessApiKey, wantsLoginTroubleshoot, wantsBusinessTroubleshoot, wantsVpc, wantsVpcNetworking, isRulesVsSkillsComparison, wantsFeatureWord, mentionsExternalMigrationTool, wantsAgentsMd, wantsGoogleAiPlan, wantsBrowserAutomation, wantsSwarmCanonical, wantsParallelAgents, isComplianceQuery, isPrivacyOrTrainingQuery, wantsLogsLocation, wantsUpdateCli, wantsUninstall, wantsMarketplaceTool, wantsAdcAuth, isRemoteComparisonQuery, isGenericRemoteQuery, isExactRemotePairQuery, wantsCloudRemoteAgents, wantsQrRemoteControl, wantsAgentView, wantsAntigravityLive, strippedCmdUnfiltered, hyphenCmdUnfiltered, isExplicitSlashQuery, unfilteredDocUrl, unfilteredDocUrlPlural, unfilteredCmdUrl, unfilteredCmdUrlPlural, unfilteredCliCmdUrl, unfilteredCliCmdUrlPlural, slashSymbolsUnfiltered, noExplicitSurfaceIntent, wantsFileAccess, wantsBlockCommand, wantsAllowlist, wantsStatusLine, wantsTabAutocomplete, wantsClearOrContext, wantsContextUsage, wantsCliChangelog, wantsReasoningEffort, wantsReusableSkills, wantsBareSkillsBoost, wantsSkillsAndRulesBoost, wantsSummarizeHistory, wantsDiagnosticLogs, wantsCiHeadless, wantsNanoBanana, wantsDangerSkip, hasSpecificEditorIntent, allowIdeExtensionBoosts, wantsDownloadPage, wantsProductWord, jaSettingTopic, jaSettingTopicBridge } = sb;
	let surfaceBoost = 0;
	if (wantsMcpCanonical && chunk.pageUrl === "/docs/mcp/") surfaceBoost += isRootChunk ? 16 : 6;
	if (wantsSandboxCanonical && chunk.pageUrl === "/docs/sandbox/") surfaceBoost += isRootChunk ? hasPermissionTerm ? 18 : 34 : 8;
	if (hasSandboxTerm && hasPermissionTerm && chunk.pageUrl === "/docs/permissions/") surfaceBoost += isRootChunk ? 34 : 8;
	if (wantsPurePermissionsBoost && chunk.pageUrl === "/docs/permissions/") surfaceBoost += isRootChunk ? 12 : 4;
	if (wantsSubagentsCanonical && chunk.pageUrl === "/docs/subagents/") surfaceBoost += isRootChunk ? 18 : 8;
	if (wantsApprovalMode && chunk.pageUrl === "/docs/permissions/") surfaceBoost += isRootChunk ? 18 : 10;
	if (wantsLocalizedBrowserAuto && (chunk.pageUrl === "/docs/browser/" || chunk.pageUrl === "/docs/subagents/")) surfaceBoost += isRootChunk ? 18 : 10;
	if (wantsLocalizedShortcuts && (chunk.pageUrl === "/docs/cli/using/" || chunk.pageUrl === "/docs/settings/")) surfaceBoost += isRootChunk ? 16 : 10;
	if (wantsLocalizedAutocomplete && chunk.pageUrl === "/docs/ide/tab/") surfaceBoost += isRootChunk ? 18 : 10;
	if (wantsLocalizedInstallAuth && (chunk.pageUrl === "/docs/install/" || chunk.pageUrl === "/docs/getting-started/")) surfaceBoost += isRootChunk ? 18 : 10;
	if (wantsChangelogOrVersion && chunk.pageUrl === "/docs/changelog/") {
		surfaceBoost += isRootChunk ? 16 : 8;
		if (chunkIdStr.startsWith("/docs/changelog/::releases-") && hasSymbols && symbolsLower.some((s) => /\d+\.\d+\.\d+/.test(s) && primaryTokenSet.has(s))) surfaceBoost += 16;
		if (intent.wantsVscode && chunkIdStr.endsWith("releases-vscode")) surfaceBoost += 32;
		else if (intent.wantsVisualStudio && chunkIdStr.endsWith("releases-visual-studio")) surfaceBoost += 32;
		else if (intent.wantsCli && chunkIdStr.endsWith("releases-cli")) surfaceBoost += 22;
		else if (intent.wantsSdk && chunkIdStr.endsWith("releases-sdk")) surfaceBoost += 22;
		else if (intent.explicitAntigravityIde && chunkIdStr.endsWith("releases-ide")) surfaceBoost += 22;
		else if ((intent.wants20 || qLower.includes("antigravity")) && chunkIdStr.endsWith("releases-hub")) surfaceBoost += 20;
	}
	if (wantsNamedModel && chunk.pageUrl === "/docs/models/") surfaceBoost += isRootChunk ? 16 : 10;
	if (wantsOrchestrator && chunk.pageUrl === "/docs/models/") surfaceBoost += chunk.url === "/docs/models/#orchestrator" ? 20 : isRootChunk ? 14 : 8;
	if (wantsKnowledgeWork && chunk.pageUrl === "/docs/learn/knowledge-work/") surfaceBoost += isRootChunk ? 24 : 12;
	if (wantsPaygo && chunk.pageUrl === "/docs/gemini-api/") surfaceBoost += isRootChunk ? 20 : 10;
	if (wantsWorkspacePaygo && chunk.pageUrl === "/docs/workspace/") surfaceBoost += isRootChunk ? 22 : 12;
	if (wantsApiKey) {
		if (wantsBusinessApiKey) {
			if (chunk.pageUrl === "/docs/business/authentication/") surfaceBoost += chunk.url === "/docs/business/authentication/#authenticate-with-an-api-key-python-sdk-and-cli" ? 26 : isRootChunk ? 16 : 8;
		} else if (!intent.wantsCli) {
			if (chunk.pageUrl === "/docs/gemini-api/") {
				const isCanonicalRoot = chunk.url === chunk.pageUrl;
				surfaceBoost += isCanonicalRoot ? 34 : isRootChunk ? 24 : 14;
			} else if (chunk.pageUrl === "/docs/marketplace/" && chunk.url.includes("configure-plugin-credentials")) surfaceBoost -= 10;
		}
	}
	if (wantsLoginTroubleshoot) {
		if (chunk.pageUrl === "/docs/troubleshooting/") {
			const isSignInSection = chunk.parentHeading?.toLowerCase().includes("sign-in") || chunk.url === "/docs/troubleshooting/#symptom-3" || chunk.url === "/docs/troubleshooting/#resolution-3";
			surfaceBoost += wantsBusinessTroubleshoot ? isRootChunk ? 8 : 4 : isRootChunk ? 24 : isSignInSection ? 16 : 8;
		} else if (chunk.pageUrl === "/docs/business/troubleshooting/") {
			const isSignInSection = chunk.url === "/docs/business/troubleshooting/#sign-in-and-plan-selection";
			surfaceBoost += wantsBusinessTroubleshoot ? isSignInSection ? 26 : isRootChunk ? 24 : 10 : isRootChunk ? 15 : isSignInSection ? 14 : 6;
		}
	}
	if (wantsVpc) {
		if (chunk.pageUrl === "/docs/business/security/") {
			const isVpcSection = chunk.url === "/docs/business/security/#cloud-audit-logs-and-vpc-service-controls";
			surfaceBoost += wantsVpcNetworking ? isVpcSection ? 12 : 6 : isVpcSection ? 28 : isRootChunk ? 22 : 10;
		} else if (chunk.pageUrl === "/docs/business/networking/") {
			const isPscSection = chunk.url === "/docs/business/networking/#private-service-connect-psc-for-regional-endpoints";
			surfaceBoost += wantsVpcNetworking ? isPscSection ? 28 : isRootChunk ? 22 : 10 : isPscSection ? 16 : isRootChunk ? 12 : 6;
		}
	}
	if (isRulesVsSkillsComparison && (!requestedSurface || requestedSurface === "learn") && chunk.pageUrl === "/docs/learn/extending-antigravity/") surfaceBoost += isRootChunk ? 28 : 14;
	if (chunk.pageUrl === "/docs/features/" && !isRootChunk && !wantsFeatureWord) surfaceBoost -= 4.5;
	if (!mentionsExternalMigrationTool && chunk.pageUrl.startsWith("/docs/migration/") && chunk.pageUrl !== "/docs/migration/workflows-to-skills/") surfaceBoost -= 24;
	if (wantsAgentsMd) {
		if (chunk.pageUrl === "/docs/rules/") surfaceBoost += isRootChunk ? 24 : 18;
		else if (chunk.pageUrl === "/docs/customization-discovery/") surfaceBoost += isRootChunk ? 12 : 8;
	}
	if (intent.isCursorMigrationQuery && chunk.pageUrl === "/docs/migration/cursor/") surfaceBoost += isRootChunk ? 16 : 8;
	if (wantsGoogleAiPlan && (chunk.pageUrl === "/docs/plans/" || chunk.pageUrl === "/pricing/")) surfaceBoost += isRootChunk ? 22 : 12;
	if (wantsBrowserAutomation && chunk.pageUrl === "/docs/browser/") {
		const isCanonicalRoot = chunk.url === chunk.pageUrl;
		surfaceBoost += isCanonicalRoot ? 30 : isRootChunk ? 18 : 10;
	}
	if (wantsSwarmCanonical && chunk.pageUrl === "/docs/swarm/") surfaceBoost += isRootChunk ? 22 : 10;
	if (wantsParallelAgents) {
		if (chunk.pageUrl === "/docs/swarm/") surfaceBoost += isRootChunk ? 18 : 10;
		else if (chunk.pageUrl === "/docs/learn/choosing-an-agent-pattern/") surfaceBoost += 14;
	}
	if (isComplianceQuery) {
		if (chunk.pageUrl === "/docs/business/security/") surfaceBoost += isRootChunk ? 24 : 14;
		else if (chunk.url === "/docs/faq/#what-is-google-antigravitys-stance-on-data-collection" || chunk.pageUrl === "/privacy/") surfaceBoost += 16;
	} else if (isPrivacyOrTrainingQuery) {
		if (chunk.url === "/docs/faq/#what-is-google-antigravitys-stance-on-data-collection") surfaceBoost += 26;
		else if (chunk.pageUrl === "/docs/business/security/") surfaceBoost += isRootChunk ? 24 : 14;
		else if (chunk.pageUrl === "/privacy/") surfaceBoost += 18;
	}
	if (wantsLogsLocation && (chunk.pageUrl === "/docs/cli/troubleshooting/" || chunk.pageUrl === "/docs/troubleshooting/")) surfaceBoost += isRootChunk ? 16 : 10;
	if (wantsUpdateCli && (chunk.pageUrl === "/docs/cli/reference/" || chunk.pageUrl === "/docs/getting-started/" && chunk.surface === "cli")) surfaceBoost += isRootChunk ? 22 : 12;
	if (wantsUninstall && (chunk.pageUrl === "/docs/marketplace/" || chunk.pageUrl === "/docs/plugins/")) surfaceBoost += chunk.url === "/docs/marketplace/?tab=app#manage-installed-plugins" ? 20 : isRootChunk ? 14 : 10;
	if (wantsMarketplaceTool && chunk.pageUrl === "/docs/marketplace/") surfaceBoost += isRootChunk ? 24 : 12;
	if (wantsAdcAuth && chunk.pageUrl === "/docs/business/authentication/") surfaceBoost += chunk.url === "/docs/business/authentication/#authenticate-with-application-default-credentials-adc" ? 16 : isRootChunk ? 12 : 6;
	if (isRemoteComparisonQuery) {
		if (chunk.url === "/docs/remote-agents/#remote-agents-vs-remote-control") surfaceBoost += 28;
		else if (chunk.pageUrl === "/docs/learn/working-remotely/") surfaceBoost += isRootChunk ? 18 : 8;
	}
	if (isGenericRemoteQuery) {
		if (chunk.pageUrl === "/docs/remote-agents/") {
			const isCanonicalRoot = chunk.url === chunk.pageUrl;
			const isVsSection = chunk.url === "/docs/remote-agents/#remote-agents-vs-remote-control";
			const preferDefaultUnfiltered = !requestedSurface && !intent.wantsMobile && !intent.wantsCli && Boolean(chunk.tab);
			const mobileScopedBonus = requestedSurface === "mobile" ? 24 : 16;
			surfaceBoost += isCanonicalRoot ? mobileScopedBonus + 6 : isVsSection ? 20 : isRootChunk ? preferDefaultUnfiltered ? 8 : mobileScopedBonus : 6;
		} else if (chunk.pageUrl === "/docs/remote-control/") {
			const isCanonicalRoot = chunk.url === chunk.pageUrl;
			surfaceBoost += isCanonicalRoot ? 10 : isRootChunk ? 4 : 2;
		}
	}
	if (isExactRemotePairQuery && chunk.url === chunk.pageUrl && (chunk.pageUrl === "/docs/remote-agents/" || chunk.pageUrl === "/docs/remote-control/")) surfaceBoost += 6;
	if (wantsCloudRemoteAgents && chunk.pageUrl === "/docs/remote-agents/") {
		const isCanonicalRoot = chunk.url === chunk.pageUrl;
		const isNonDefaultUnfiltered = !requestedSurface && !intent.wantsMobile && !intent.wantsCli && Boolean(chunk.tab);
		surfaceBoost += isCanonicalRoot ? 28 : isRootChunk ? isNonDefaultUnfiltered ? 12 : 22 : 8;
	}
	if (wantsQrRemoteControl && chunk.pageUrl === "/docs/remote-control/") surfaceBoost += isRootChunk ? 16 : 10;
	if (wantsAgentView && chunk.pageUrl === "/docs/cli/agent-view/") surfaceBoost += isRootChunk ? 12 : 8;
	if (wantsAntigravityLive && chunk.pageUrl === "/docs/voice-mode/") surfaceBoost += isRootChunk ? 18 : 10;
	if (!requestedSurface) {
		let matchingSlashCmdPage = false;
		for (let sIdx = 0; sIdx < slashSymbolsUnfiltered.length; sIdx++) {
			const sym = slashSymbolsUnfiltered[sIdx];
			if (rawTitleLower === sym.strippedSymCmd || enRawTitleLower === sym.strippedSymCmd || enRawTitleLower === sym.hyphenSymCmd || chunk.pageUrl === sym.docUrl || chunk.pageUrl === sym.docUrlPlural || chunk.pageUrl === sym.cmdUrl || chunk.pageUrl === sym.cmdUrlPlural || chunk.pageUrl === sym.cliCmdUrl || chunk.pageUrl === sym.cliCmdUrlPlural) {
				matchingSlashCmdPage = true;
				break;
			}
		}
		if (strippedCmdUnfiltered !== qLower && strippedCmdUnfiltered.length >= 3 && (rawTitleLower === strippedCmdUnfiltered || enRawTitleLower === strippedCmdUnfiltered || enRawTitleLower === hyphenCmdUnfiltered || chunk.pageUrl === unfilteredDocUrl || chunk.pageUrl === unfilteredDocUrlPlural || chunk.pageUrl === unfilteredCmdUrl || chunk.pageUrl === unfilteredCmdUrlPlural || chunk.pageUrl === unfilteredCliCmdUrl || chunk.pageUrl === unfilteredCliCmdUrlPlural) || matchingSlashCmdPage) {
			surfaceBoost += 18;
			if (chunk.pageUrl === unfilteredCmdUrl || chunk.pageUrl === unfilteredCmdUrlPlural || chunk.pageUrl === unfilteredCliCmdUrl || chunk.pageUrl === unfilteredCliCmdUrlPlural) surfaceBoost += isRootChunk ? isExplicitSlashQuery ? 20 : 16 : 8;
		} else if (strippedCmdUnfiltered.length >= 3) {
			if (chunk.pageUrl === unfilteredDocUrl || chunk.pageUrl === unfilteredDocUrlPlural) {
				const isUnrequestedNonDefaultTab = Boolean(chunk.tab) && chunk.tab !== "app" && noExplicitSurfaceIntent;
				surfaceBoost += isRootChunk ? isUnrequestedNonDefaultTab ? 26 : 30 : 10;
			} else if (chunk.pageUrl === unfilteredCmdUrl || chunk.pageUrl === unfilteredCmdUrlPlural || chunk.pageUrl === unfilteredCliCmdUrl || chunk.pageUrl === unfilteredCliCmdUrlPlural) surfaceBoost += isRootChunk ? 14 : 6;
			else if (singlePrimarySynDocUrls !== null && isRootChunk && chunk.surface !== "blog" && singlePrimarySynDocUrls.has(chunk.pageUrl)) surfaceBoost += 6;
		}
		if (intent.wantsSdk) {
			if (chunk.surface === "sdk") surfaceBoost += 14;
			else surfaceBoost -= 4;
		} else if (chunk.surface === "sdk") surfaceBoost -= isSingleTechnicalIdentifier && exactScore >= 20 ? 2.5 : 10;
		if (intent.wantsCli && !intent.wantsSdk) {
			if (chunk.surface === "cli") surfaceBoost += 11;
			else if (chunk.surface === "sdk") surfaceBoost -= 3;
		}
		if (intent.wantsMobile && !intent.wantsSdk && !intent.wantsCli) {
			if (chunk.surface === "mobile") surfaceBoost += 12;
			else if (Array.isArray(chunk.surfaces) && chunk.surfaces.includes("mobile")) surfaceBoost += 4;
			else if (chunk.surface === "sdk" || chunk.surface === "cli") surfaceBoost -= 3;
		}
		if (intent.wants20 && !intent.wantsCli && !intent.wantsMobile && !intent.wantsAntigravityIde && !intent.wantsSdk) {
			if (chunk.surface === "app") surfaceBoost += 12;
			else surfaceBoost -= 4;
		} else if (Boolean(chunk.tab) && chunk.tab !== "app" && chunk.tab !== "web" && !isSingleTechnicalIdentifier && noExplicitSurfaceIntent) surfaceBoost -= 3;
		if (wantsFileAccess && chunk.pageUrl === "/docs/permissions/") surfaceBoost += isRootChunk ? 12 : 6;
		if (intent.wantsAntigravityIde) {
			if (chunk.surface === "antigravity-ide") {
				surfaceBoost += 12;
				if (intent.explicitAntigravityIde && chunk.tab === "ide" && !intent.isSurfaceOverview) surfaceBoost += 4.5;
				else if (!intent.explicitAntigravityIde && (chunk.pageUrl || "").startsWith("/docs/ide/")) surfaceBoost += 5.5;
			} else if (chunk.surface === "sdk" || chunk.surface === "cli") surfaceBoost -= 3;
		}
		if (wantsBlockCommand && (chunk.pageUrl === "/docs/hooks/" || chunk.pageUrl === "/docs/permissions/")) surfaceBoost += 8;
		if (wantsAllowlist && chunk.pageUrl === "/docs/browser/") surfaceBoost += chunk.url === "/docs/browser/#allowlist-and-denylist" ? 22 : 14;
		if (wantsStatusLine && chunk.pageUrl === "/docs/cli/statusline/") surfaceBoost += 8;
		if (wantsTabAutocomplete && chunk.pageUrl === "/docs/ide/tab/") surfaceBoost += 6;
		if (wantsClearOrContext && (chunk.pageUrl === "/docs/slash-commands/" || chunk.pageUrl === "/docs/cli/using/")) surfaceBoost += 5;
		if (wantsContextUsage && chunk.pageUrl === "/docs/cli/commands/context/") surfaceBoost += isRootChunk ? 14 : 8;
		if (wantsCliChangelog && chunk.pageUrl === "/docs/cli/commands/changelog/") surfaceBoost += isRootChunk ? 30 : 24;
		if (wantsReasoningEffort && chunk.pageUrl === "/docs/cli/commands/effort/") surfaceBoost += isRootChunk ? 16 : 10;
		if (wantsReusableSkills && chunk.pageUrl === "/docs/skills/") surfaceBoost += isRootChunk ? 10 : 6;
		if (wantsBareSkillsBoost && chunk.pageUrl === "/docs/skills/" && isRootChunk) surfaceBoost += 10;
		if (wantsSkillsAndRulesBoost && chunk.pageUrl === "/docs/skills/" && chunk.surface === "app") surfaceBoost += isRootChunk ? 16 : 6;
		if (wantsSummarizeHistory && chunk.pageUrl === "/docs/slash-commands/") surfaceBoost += isRootChunk ? 8 : 4;
		if (wantsDiagnosticLogs && chunk.pageUrl === "/docs/cli/troubleshooting/") surfaceBoost += 12;
		if (wantsCiHeadless && (chunk.pageUrl === "/docs/cli/headless/" || chunk.pageUrl === "/docs/cli/prompting/")) surfaceBoost += 10;
		if (intent.wantsBlog && chunk.surface === "blog") surfaceBoost += 8;
		if (!intent.wantsBlog && chunk.surface === "blog") {
			if (!wantsNanoBanana) exactScore = Math.min(exactScore, 8);
			surfaceBoost -= 4.5;
		}
		if (chunk.pageUrl === "/docs/changelog/" && !wantsChangelogOrVersion) surfaceBoost -= 5;
	}
	if (wantsDangerSkip && (chunk.pageUrl === "/docs/permissions/" || chunk.pageUrl === "/docs/cli/reference/")) surfaceBoost += 8;
	if (allowIdeExtensionBoosts) {
		if (intent.wantsJetbrains && chunk.pageUrl === "/docs/ide/extensions/jetbrains/") surfaceBoost += 26;
		if (intent.wantsZed && chunk.pageUrl === "/docs/ide/extensions/zed/") surfaceBoost += 26;
		if (intent.wantsXcode && chunk.pageUrl === "/docs/ide/extensions/xcode/") surfaceBoost += 26;
		if (intent.wantsVscode && chunk.pageUrl === "/docs/ide/extensions/vscode/") surfaceBoost += 26;
		if (intent.wantsVisualStudio && chunk.pageUrl === "/docs/ide/extensions/visual-studio/") surfaceBoost += 26;
		if (intent.wantsEclipse && chunk.pageUrl === "/docs/ide/extensions/eclipse/") surfaceBoost += 26;
		if (intent.wantsIdeExtensions && chunk.surface === "ide") surfaceBoost += 8;
	}
	if (intent.wantsGettingStarted) {
		if (intent.wantsCli || requestedSurface === "cli") {
			if ((chunk.pageUrl === "/docs/overview/" || chunk.pageUrl === "/docs/install/" || chunk.pageUrl === "/docs/getting-started/") && chunk.surface === "cli") surfaceBoost += isRootChunk ? 16 : 8;
		} else if (intent.wantsSdk || requestedSurface === "sdk") {
			if (chunk.pageUrl === "/docs/sdk/overview/" || chunk.pageUrl === "/docs/sdk/quickstart/") surfaceBoost += isRootChunk ? 18 : 10;
		} else if (intent.wantsMobile || requestedSurface === "mobile") {
			if (chunk.pageUrl === "/docs/mobile/getting-started/") surfaceBoost += isRootChunk ? 24 : 12;
			else if (chunk.pageUrl === "/docs/getting-started/" && (chunk.surface === "mobile" || Array.isArray(chunk.surfaces) && chunk.surfaces.includes("mobile"))) surfaceBoost += isRootChunk ? 10 : 5;
		} else if (intent.wantsAntigravityIde || requestedSurface === "antigravity-ide") {
			if ((chunk.pageUrl === "/docs/getting-started/" || chunk.pageUrl === "/docs/install/") && chunk.surface === "antigravity-ide") surfaceBoost += isRootChunk ? 20 : 10;
		} else if (!hasSpecificEditorIntent && (chunk.pageUrl === "/docs/getting-started/" || chunk.pageUrl === "/docs/install/")) surfaceBoost += chunk.surface === "app" && isRootChunk ? 20 : isRootChunk ? 14 : 6;
	}
	if (wantsDownloadPage && chunk.pageUrl === "/download/") surfaceBoost += 20;
	if (jaSettingTopic) {
		if (rawTitleLower === jaSettingTopic || topLevelDocsSlug !== "" && (rawTitleLower.endsWith(jaSettingTopic) || jaSettingTopicBridge !== "" && (topLevelDocsSlug === jaSettingTopicBridge || topLevelSlugSingular === jaSettingTopicBridge))) surfaceBoost += isRootChunk ? 12 : 6;
		else if (chunk.pageUrl === "/docs/settings/") surfaceBoost -= 6;
	}
	if (intent.isSurfaceOverview) {
		if (intent.wantsIdeExtensions || requestedSurface === "ide" || requestedSurface === "ide-extensions") {
			if (chunk.pageUrl === "/docs/ide/extensions/") surfaceBoost += isRootChunk ? 26 : 14;
		} else if (intent.wantsMobile || requestedSurface === "mobile") {
			if (chunk.pageUrl === "/docs/mobile/overview/") surfaceBoost += isRootChunk ? 26 : 14;
		} else if (intent.wantsAntigravityIde || requestedSurface === "antigravity-ide") {
			if (chunk.pageUrl === "/docs/overview/" && chunk.surface === "antigravity-ide") surfaceBoost += chunk.url === "/docs/overview/?tab=ide" ? 26 : 14;
			else if (chunk.pageUrl === "/docs/getting-started/" && chunk.surface === "antigravity-ide") surfaceBoost += 6;
		} else if (intent.wantsCli && !intent.wantsSdk || requestedSurface === "cli") {
			if (chunk.pageUrl === "/docs/overview/" && chunk.surface === "cli") surfaceBoost += isRootChunk ? 24 : 14;
		} else if (intent.wantsSdk || requestedSurface === "sdk") {
			if (chunk.pageUrl === "/docs/sdk/overview/") surfaceBoost += isRootChunk ? 24 : 14;
		} else if (chunk.pageUrl === "/docs/overview/") surfaceBoost += isRootChunk ? 27 : 12;
		if (!wantsProductWord && chunk.pageUrl.startsWith("/product/")) surfaceBoost -= 8;
	}
	scoredItem.surfaceBoost = surfaceBoost;
	scoredItem.exactScore = exactScore;
}
// src/search/modules/hybrid-ranking.js
/**
* @fileoverview 4-signal hybrid search (dense neural + BM25 lexical + exact symbol/phrase
* + surface disambiguation) with Reciprocal Rank Fusion (RRF) and page grouping.
*/
/**
* Executes hybrid semantic + field-weighted BM25 + exact symbol/flag + surface-disambiguated
* Reciprocal Rank Fusion (RRF) search over the loaded `semantic-index.json`.
*
* @param {any} index - Parsed `semantic-index.json` object
* @param {string} query - Raw user search query
* @param {Record<string, any> | string} [options]
* @returns {any[] & { results: any[] }} Ranked `SearchResult` items
*/
function searchHybridIndex(index, query, options = {}) {
	if (!index || !Array.isArray(index.chunks)) return withResultsProp([]);
	if (!index._prepared) prepareSearchIndex(index);
	const normalizedOptions = typeof options === "string" ? { surface: options } : options || {};
	const trimmedQuery = String(query || "").normalize("NFKC").trim();
	const requestedSurface = normalizedOptions.surface && normalizedOptions.surface !== "all" ? normalizedOptions.surface : null;
	const excludedSet = normalizedOptions.excludedSurfaces && normalizedOptions.excludedSurfaces.length > 0 ? new Set(normalizedOptions.excludedSurfaces) : null;
	const topK = normalizedOptions.topK || normalizedOptions.limit || 10;
	const releasesOnly = requestedSurface === "releases";
	const includeReleases = normalizedOptions.includeReleases !== false;
	const releaseLimit = normalizedOptions.releaseLimit ?? 2;
	const candidateChunks = releasesOnly ? [] : !requestedSurface && !excludedSet && index._docChunks ? index._docChunks : (index._docChunks || index.chunks).filter((c) => {
		if (c.kind === "release") return false;
		return chunkMatchesSurfaceFilter(c, requestedSurface, excludedSet);
	});
	if (!trimmedQuery) return withResultsProp([]);
	const encodeReleaseQueryVec = () => encodeQueryVec64(trimmedQuery, index.vocab64 || index.queryVocab, index.idf || {}, index._mergedSynonyms || SYNONYM_MAP, index.localeConceptBridge || {});
	if (releasesOnly) {
		if (!includeReleases) return withResultsProp([]);
		const group = rankReleases(index, trimmedQuery, {
			requestedSurface,
			excludedSet,
			releasesOnly: true,
			limit: topK,
			queryVec64: encodeReleaseQueryVec(),
			bestDoc: null,
			docCount: 0
		});
		return withResultsProp((group.releaseIntent === "version" ? group.ranked : [...group.ranked].sort((a, b) => (Date.parse(b.date || "") || 0) - (Date.parse(a.date || "") || 0))).slice(0, topK), {
			...EMPTY_RELEASE_GROUP,
			releaseTotal: group.releaseTotal,
			releaseIntent: group.releaseIntent
		});
	}
	if (candidateChunks.length === 0) {
		if (!includeReleases) return withResultsProp([]);
		return withResultsProp([], rankReleases(index, trimmedQuery, {
			requestedSurface,
			excludedSet,
			releasesOnly: false,
			limit: releaseLimit,
			queryVec64: encodeReleaseQueryVec(),
			bestDoc: null,
			docCount: 0
		}));
	}
	const qLower = trimmedQuery.toLowerCase();
	const rawSymbols = extractRawSymbols(trimmedQuery);
	const queryTokens = tokenize(trimmedQuery, false);
	const allQueryTokens = queryTokens.length > 0 ? queryTokens : trimmedQuery.length === 1 && STOP_WORDS.has(qLower) ? [] : tokenize(trimmedQuery, true);
	if (allQueryTokens.length === 0 && rawSymbols.length === 0) return withResultsProp([]);
	const synonymsDict = index._mergedSynonyms || (index.synonyms ? {
		...SYNONYM_MAP,
		...index.synonyms
	} : SYNONYM_MAP);
	const idfMap = index.idf || {};
	const distinctQueryWords = qLower.replace(/[^\p{L}\p{M}\p{N}/_.-]+/gu, " ").split(/\s+/).map((w) => w.replace(/^[.:/-]+|[.:/-]+$/g, "")).filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
	const isSingleTechnicalIdentifier = !/\s/.test(trimmedQuery) && (rawSymbols.length > 0 || /^(\/|--)[a-z0-9][^\s]*$/i.test(qLower) || /^[A-Z][a-z0-9]+(?:[A-Z][a-zA-Z0-9]*)+$/.test(trimmedQuery) || /^[a-z]{2,}[A-Z][a-zA-Z0-9]*$/.test(trimmedQuery) || qLower.includes("_") || qLower.includes(".")) || /^agy\s+[a-z0-9_-]+$/i.test(trimmedQuery);
	let requireExactForCompound = false;
	if (!/\s/.test(qLower) && qLower.includes("_")) {
		const uParts = qLower.split("_").filter(Boolean);
		if (uParts.length >= 2) {
			if (uParts.filter((p) => Boolean(getOwnNumber(idfMap, p) || getOwnNumber(idfMap, stemToken(p)) || getOwnArray(synonymsDict, p))).length / uParts.length < .5) requireExactForCompound = true;
		}
	}
	const qStrippedFraming = stripConversationalFraming(trimmedQuery).toLowerCase().trim();
	const rawWordsForFraming = qLower.replace(/['\u2018\u2019\u02bc\u2032\u00b4`]+/gu, " ").replace(/[^\p{L}\p{M}\p{N}/_.:-]+/gu, " ").split(/\s+/).filter(Boolean);
	const hasConversationalFraming = qStrippedFraming !== qLower.replace(/[?？।]+/gu, " ").replace(/\s+/g, " ").trim() || rawWordsForFraming.some((w) => isStopWordOrCompound(w.replace(/^[.:/-]+|[.:/-]+$/g, "")));
	const vocabSource = index.vocab64 || index.queryVocab;
	const conceptBridge = index.localeConceptBridge || {};
	const { primary: rawPrimaryTokens, expanded: rawExpandedTokens } = expandQueryTokens(allQueryTokens, synonymsDict);
	const cjkFilteredPrimary = rawPrimaryTokens.filter((t) => {
		if (!CJK_THAI_TEST_RE.test(t)) return true;
		return !rawPrimaryTokens.some((p) => p.length > t.length && p.includes(t) && Boolean(getOwnArray(synonymsDict, p) || vocabSource && Object.hasOwn(vocabSource, p) || Object.hasOwn(conceptBridge, p)));
	});
	const basePrimaryList = cjkFilteredPrimary.length > 0 ? cjkFilteredPrimary : rawPrimaryTokens;
	const seenFoldedPrimary = /* @__PURE__ */ new Set();
	const dedupedRawPrimary = [];
	for (const t of basePrimaryList) {
		const tf = foldDiacritics(t) || t;
		const dedupKey = hasConversationalFraming ? stemToken(tf) || tf : tf;
		if (!seenFoldedPrimary.has(dedupKey) && !seenFoldedPrimary.has(tf)) {
			seenFoldedPrimary.add(dedupKey);
			seenFoldedPrimary.add(tf);
			dedupedRawPrimary.push(t);
		}
	}
	const multiCharPrimary = dedupedRawPrimary.filter((t) => t.length >= 2);
	const singleCharPrimary = dedupedRawPrimary.filter((t) => t.length === 1);
	const primaryTokens = multiCharPrimary.length > 0 ? [...multiCharPrimary, ...singleCharPrimary].slice(0, 24) : dedupedRawPrimary.slice(0, 24);
	const effectivePrimaryLen = multiCharPrimary.length > 0 ? Math.min(24, multiCharPrimary.length) : primaryTokens.length;
	const bridgedEnglishStems = /* @__PURE__ */ new Set();
	const isNonEnLocale = Boolean(index.activeLocale && index.activeLocale !== "en-US");
	if (isNonEnLocale) for (const rawTok of primaryTokens) {
		const tok = foldDiacritics(rawTok) || rawTok;
		const bTok = getOwnString(conceptBridge, rawTok) || getOwnString(conceptBridge, tok) || getOwnString(conceptBridge, stemToken(rawTok)) || getOwnString(conceptBridge, stemToken(tok));
		if (bTok) {
			bridgedEnglishStems.add(bTok);
			bridgedEnglishStems.add(stemToken(bTok));
		} else if (getOwnNumber(idfMap, rawTok) || getOwnNumber(idfMap, tok) || getOwnNumber(idfMap, stemToken(tok))) {
			bridgedEnglishStems.add(tok);
			bridgedEnglishStems.add(stemToken(tok));
		}
	}
	const seenSynStems = /* @__PURE__ */ new Set([...primaryTokens.map((t) => stemToken(foldDiacritics(t) || t)), ...bridgedEnglishStems]);
	const expandedTokens = [];
	const sortedRawExpanded = [...rawExpandedTokens].sort((a, b) => a.token.length - b.token.length);
	for (const item of sortedRawExpanded) {
		const sTok = item.token;
		const sFolded = foldDiacritics(sTok) || sTok;
		const sStem = stemToken(sFolded) || sFolded;
		const sBridge = getOwnString(conceptBridge, sTok) || getOwnString(conceptBridge, sFolded) || getOwnString(conceptBridge, sStem);
		const sBridgeStem = sBridge ? stemToken(sBridge) || sBridge : void 0;
		if (seenSynStems.has(sStem) || seenSynStems.has(sFolded) || sBridge && seenSynStems.has(sBridge) || sBridgeStem && seenSynStems.has(sBridgeStem)) continue;
		if (bridgedEnglishStems.size > 0 && sTok.includes("-") && sTok.split("-").some((part) => bridgedEnglishStems.has(stemToken(part) || part))) continue;
		seenSynStems.add(sStem);
		if (sBridgeStem) seenSynStems.add(sBridgeStem);
		expandedTokens.push(item);
	}
	const has384 = normalizedOptions.queryVector384 && normalizedOptions.queryVector384.length === 384;
	const queryVec64 = encodeQueryVec64(trimmedQuery, vocabSource, idfMap, synonymsDict, conceptBridge);
	/**
	* Attaches the separately ranked release-note group to the doc results.
	* @param {any[]} docs
	* @param {{ chunk: any, exactScore: number } | null} bestDocItem
	*/
	const finishWithReleases = (docs, bestDocItem) => {
		if (!includeReleases) return withResultsProp(docs);
		return withResultsProp(docs, rankReleases(index, trimmedQuery, {
			requestedSurface,
			excludedSet,
			releasesOnly: false,
			limit: releaseLimit,
			queryVec64,
			bestDoc: bestDocItem || null,
			docCount: docs.length,
			docSurfaces: new Set(docs.slice(0, 1).map((d) => d.surface))
		}));
	};
	const versionReleaseProducts = /* @__PURE__ */ new Set();
	if (index._releaseChunks && index._releaseChunks.length > 0) {
		const relIntent = detectReleaseIntent(trimmedQuery);
		for (const ver of relIntent.versions) for (const c of index._releaseChunks) {
			const cv = String(c.version || "");
			if ((cv === ver || cv.startsWith(`${ver}.`)) && (relIntent.products.length === 0 || relIntent.products.includes(c.product))) versionReleaseProducts.add(c.product);
		}
	}
	const intent = detectQuerySurfaceIntent(trimmedQuery);
	const qFolded = foldDiacritics(qLower);
	const coreTopicFolded = foldDiacritics(multiCharPrimary.join(" ") || qStrippedFraming || qLower);
	const qCompact = (hasConversationalFraming ? qStrippedFraming : qLower).replace(/\s+/g, "");
	const qNoParticle = qCompact.replace(/の/g, "");
	const qExactPhrase = hasConversationalFraming ? coreTopicFolded : qLower;
	const qExactFolded = hasConversationalFraming ? coreTopicFolded : qFolded;
	const strippedCmdOrFile = qExactPhrase.replace(/^\/|\.(json|md)$/g, "");
	const wantsChangelogOrVersion = qLower.includes("changelog") || qLower.includes("release") || qLower.includes("what's new") || qLower.includes("whats new") || qLower.includes("what is new") || qFolded.includes("notas de la version") || qFolded.includes("novedades") || qFolded.includes("novidades") || qFolded.includes("nouveautes") || qFolded.includes("neuerungen") || qFolded.includes("quoi de neuf") || qFolded.includes("was ist neu") || qLower.includes("新機能") || qLower.includes("что нового") || qLower.includes("журнал изменений") || qLower.includes("що нового") || qLower.includes("журнал змін") || qFolded.includes("yenilikler") || qFolded.includes("degisiklik gunlugu") || qFolded.includes("co gi moi") || qFolded.includes("nhat ky thay doi") || qFolded.includes("wat is er nieuw") || qFolded.includes("wijzigingslogboek") || qFolded.includes("vad ar nytt") || qFolded.includes("andringslogg") || qFolded.includes("co je noveho") || qFolded.includes("prehled zmen") || qFolded.includes("ce este nou") || qFolded.includes("jurnal de modificari") || qFolded.includes("registro de cambios") || qFolded.includes("historico de alteracoes") || qFolded.includes("journal des modifications") || qFolded.includes("registro delle modifiche") || qFolded.includes("historia zmian") || qFolded.includes("anderungsprotokoll") || qLower.includes("変更履歴") || qLower.includes("リリースノート") || qLower.includes("更新日志") || qLower.includes("變更記錄") || qLower.includes("변경 로그") || qLower.includes("릴리스 노트") || qLower.includes("บันทึกการเปลี่ยนแปลง") || qLower.includes("चेंजलॉग") || qLower.includes("log perubahan") || /\bv?\d+\.\d+\.\d+(?:\.\d+)?\b/.test(qLower);
	const hasSandboxTerm = qLower.includes("sandbox") || qLower.includes("サンドボックス") || qLower.includes("沙盒") || qLower.includes("沙箱") || qLower.includes("샌드박스") || qLower.includes("แซนด์บ็อกซ์") || qLower.includes("सैंडबॉक्स") || qFolded.includes("piaskown") || qFolded.includes("bac a sable") || qFolded.includes("entorno aislado") || qLower.includes("песочниц") || qLower.includes("пісочниц") || qFolded.includes("korumali alan") || qFolded.includes("sandlad") || qFolded.includes("izolare terminal");
	const hasPermissionTerm = qFolded.includes("permission") || qFolded.includes("permiso") || qFolded.includes("permiss") || qFolded.includes("berechtigung") || qFolded.includes("autorisation") || qFolded.includes("autorizzazion") || qFolded.includes("uprawnien") || /(?:\b|per)izin(?!g)/.test(qFolded) || qLower.includes("разрешен") || qLower.includes("дозвол") || qFolded.includes("machtig") || qFolded.includes("behorig") || qFolded.includes("opravnen") || qFolded.includes("permisiun") || qFolded.includes("quyen") || qLower.includes("अनुमति") || qLower.includes("สิทธิ์") || qLower.includes("権限") || qLower.includes("권한") || qLower.includes("权限") || qLower.includes("權限");
	const scoredChunks = [];
	const qExactDiff = qExactFolded !== qExactPhrase;
	const existingMasks = index._tokenFieldMasks;
	const warmCandidates = [];
	const warmSeen = /* @__PURE__ */ new Set();
	const enqueueWarm = (t) => {
		if (!t || warmSeen.has(t)) return;
		warmSeen.add(t);
		if (!existingMasks || !existingMasks.has(t)) warmCandidates.push(t);
	};
	const primaryPreppedMeta = [];
	for (const rawTok of primaryTokens) {
		if (!rawTok) continue;
		const tok = foldDiacritics(rawTok) || rawTok;
		const isSingleCharSubToken = multiCharPrimary.length > 0 && rawTok.length === 1;
		const bTok = isNonEnLocale ? getOwnString(conceptBridge, rawTok) || getOwnString(conceptBridge, tok) || getOwnString(conceptBridge, stemToken(rawTok)) || getOwnString(conceptBridge, stemToken(tok)) : void 0;
		const directSyns = !isSingleCharSubToken ? getOwnArray(synonymsDict, rawTok) || getOwnArray(synonymsDict, tok) : null;
		enqueueWarm(rawTok);
		if (tok !== rawTok) enqueueWarm(tok);
		if (bTok) enqueueWarm(bTok);
		if (Array.isArray(directSyns)) for (let i = 0; i < directSyns.length; i++) enqueueWarm(directSyns[i]);
		primaryPreppedMeta.push({
			rawTok,
			tok,
			isSingleCharSubToken,
			bTok,
			directSyns
		});
	}
	for (let i = 0; i < expandedTokens.length; i++) enqueueWarm(expandedTokens[i].token);
	let multiCharPrimaryMeta = null;
	if (effectivePrimaryLen >= 2) {
		const primarySetForExact = new Set(multiCharPrimary.flatMap((t) => [t, foldDiacritics(t) || t]));
		multiCharPrimaryMeta = multiCharPrimary.map((t) => {
			const tf = foldDiacritics(t) || t;
			const syns = getOwnArray(synonymsDict, t) || getOwnArray(synonymsDict, tf);
			const topSyns = Array.isArray(syns) ? syns.slice(0, 2).filter((s) => !primarySetForExact.has(s)) : [];
			enqueueWarm(t);
			if (tf !== t) enqueueWarm(tf);
			for (let i = 0; i < topSyns.length; i++) enqueueWarm(topSyns[i]);
			return {
				t,
				tf,
				topSyns
			};
		});
	}
	if (warmCandidates.length > 1) warmCandidates.sort((a, b) => a.length - b.length);
	for (let i = 0; i < warmCandidates.length; i++) getTokenFieldMask(index, warmCandidates[i]);
	let maxPrimaryIdf = 0;
	const preparedPrimary = [];
	for (let i = 0; i < primaryPreppedMeta.length; i++) {
		const { rawTok, tok, isSingleCharSubToken, bTok, directSyns } = primaryPreppedMeta[i];
		const rawMask = getTokenFieldMask(index, rawTok);
		const tokMask = tok !== rawTok ? getTokenFieldMask(index, tok) : rawMask;
		const bMask = bTok ? getTokenFieldMask(index, bTok) : null;
		const rawIsPlain = getTokenBoundaryRegex(rawTok) === null;
		const tokIsPlain = tok === rawTok ? rawIsPlain : getTokenBoundaryRegex(tok) === null;
		const bIsPlain = bTok ? getTokenBoundaryRegex(bTok) === null : false;
		const idf = (bTok ? getOwnNumber(idfMap, bTok) : void 0) || getTokenIdf(index, rawTok) || getTokenIdf(index, tok) || (tok.length >= 6 ? 2.8 : 1.8);
		if (!isSingleCharSubToken && idf > maxPrimaryIdf) maxPrimaryIdf = idf;
		const directSynMasks = Array.isArray(directSyns) ? directSyns.map((s) => getTokenFieldMask(index, s)).filter(Boolean) : null;
		preparedPrimary.push({
			rawTok,
			tok,
			isSingleCharSubToken,
			bTok,
			idf,
			rawMask,
			tokMask,
			bMask,
			rawIsPlain,
			tokIsPlain,
			bIsPlain,
			directSynMasks
		});
	}
	const multiCharPrimaryFolded = multiCharPrimaryMeta ? multiCharPrimaryMeta.map(({ t, tf, topSyns }) => ({
		t,
		tf,
		exactMasks: [
			getTokenFieldMask(index, t),
			...tf !== t ? [getTokenFieldMask(index, tf)] : [],
			...topSyns.map((s) => getTokenFieldMask(index, s))
		].filter(Boolean)
	})) : null;
	const preparedExpanded = expandedTokens.map(({ token: synTok, weight: synWeight }) => {
		return {
			synTok,
			synMask: getTokenFieldMask(index, synTok),
			idfWeightMult: (getTokenIdf(index, synTok) || 2) * synWeight * 2
		};
	});
	let canonicalRawSet = null;
	let canonicalTokSet = null;
	let canonicalSlugSet = null;
	if (effectivePrimaryLen >= 2 || hasConversationalFraming && effectivePrimaryLen === 1) {
		canonicalRawSet = /* @__PURE__ */ new Set();
		canonicalTokSet = /* @__PURE__ */ new Set();
		canonicalSlugSet = /* @__PURE__ */ new Set();
		for (let pIdx = 0; pIdx < preparedPrimary.length; pIdx++) {
			const { rawTok, tok, bTok, isSingleCharSubToken } = preparedPrimary[pIdx];
			if (isSingleCharSubToken || tok.length < 2) continue;
			canonicalRawSet.add(rawTok);
			canonicalTokSet.add(tok);
			canonicalSlugSet.add(tok);
			const tStem = stemToken(tok);
			if (tStem) canonicalSlugSet.add(tStem);
			if (bTok) {
				canonicalTokSet.add(bTok);
				canonicalSlugSet.add(bTok);
				const bStem = stemToken(bTok);
				if (bStem) canonicalSlugSet.add(bStem);
			}
			if (isNonEnLocale || !/^[a-z0-9_-]+$/.test(rawTok)) {
				const synHead = getOwnArray(synonymsDict, rawTok)?.[0] || getOwnArray(synonymsDict, tok)?.[0];
				if (synHead) {
					canonicalSlugSet.add(synHead);
					const sStem = stemToken(synHead);
					if (sStem) canonicalSlugSet.add(sStem);
				}
			}
		}
	}
	const hasExplicitCommandCue = /\b(?:command|commands|comando|comandos|befehl|befehle)\b/i.test(qLower) || qLower.includes("команд") || qLower.includes("コマンド") || qLower.includes("명령") || qLower.includes("命令");
	const canApplyCanonicalTitleBonus = !requestedSurface && !intent.wantsCli && !intent.wantsSdk && !intent.wantsAntigravityIde && !intent.wantsBlog && !hasExplicitCommandCue;
	const isJaSettingHowTo = qLower.includes("設定方法") && !qLower.startsWith("設定");
	const wantsNextStepOrSeeAlso = qLower.includes("next step") || qLower.includes("see also");
	const checkExactPhrase = !hasConversationalFraming && qExactPhrase.length >= 2;
	const checkNoParticle = checkExactPhrase && qNoParticle.length >= 4 && qNoParticle !== qCompact;
	const hyphenCmdExact = strippedCmdOrFile.replace(/_/g, "-");
	const exactDocUrl = `/docs/${hyphenCmdExact}/`;
	const exactDocUrlPlural = `/docs/${hyphenCmdExact}s/`;
	const exactCmdUrl = `/docs/commands/${hyphenCmdExact}/`;
	const exactCmdUrlPlural = `/docs/commands/${hyphenCmdExact}s/`;
	const exactCliCmdUrl = `/docs/cli/commands/${hyphenCmdExact}/`;
	const exactCliCmdUrlPlural = `/docs/cli/commands/${hyphenCmdExact}s/`;
	const exactStripUrlSet = checkExactPhrase && strippedCmdOrFile !== qExactPhrase && strippedCmdOrFile.length >= 3 ? /* @__PURE__ */ new Set([
		exactDocUrl,
		exactDocUrlPlural,
		exactCmdUrl,
		exactCmdUrlPlural,
		exactCliCmdUrl,
		exactCliCmdUrlPlural
	]) : null;
	const exactCmdUrlSet = checkExactPhrase && strippedCmdOrFile.length >= 3 && strippedCmdOrFile !== "changelog" ? /* @__PURE__ */ new Set([
		exactCmdUrl,
		exactCmdUrlPlural,
		exactCliCmdUrl,
		exactCliCmdUrlPlural
	]) : null;
	const altSlashPhrase = checkExactPhrase && qExactPhrase.startsWith("/") && /[-_]/.test(qExactPhrase) ? qExactPhrase.includes("-") ? qExactPhrase.replace(/-/g, "_") : qExactPhrase.replace(/_/g, "-") : "";
	const qExactHasPolicyDot = checkExactPhrase && qExactPhrase.includes("policy.");
	const qExactNoSpaceLong = checkExactPhrase && !qExactPhrase.includes(" ") && qExactPhrase.length >= 5;
	const findPhraseHintMask = (ph) => {
		let bestMask = null;
		let bestDf = Infinity;
		for (let i = 0; i < preparedPrimary.length; i++) {
			const p = preparedPrimary[i];
			if (!p.rawMask || p.rawTok.length >= ph.length) continue;
			const pos = ph.indexOf(p.rawTok);
			if (pos === -1) continue;
			let valid = p.rawIsPlain;
			if (!valid && !p.rawTok.startsWith("-")) {
				const leftOk = pos > 0 && !/[a-z0-9]/.test(ph[pos - 1]);
				const rightOk = pos + p.rawTok.length < ph.length && !/[a-z0-9]/.test(ph[pos + p.rawTok.length]);
				valid = p.rawTok.length >= 5 ? leftOk : leftOk && rightOk;
			}
			if (valid) {
				const df = index._tokenDocFreq?.get(p.rawTok) ?? Infinity;
				if (df < bestDf) {
					bestDf = df;
					bestMask = p.rawMask;
				}
			}
		}
		return bestMask;
	};
	const qExactPrimaryMask = checkExactPhrase && !qExactDiff && !altSlashPhrase && qExactPhrase.length <= 5 && /^[a-z0-9]+$/.test(qExactPhrase) ? preparedPrimary.find((p) => p.rawTok === qExactPhrase)?.rawMask || null : null;
	const qExactUsesBoundary = qExactPhrase.length <= 5 && /^[a-z0-9]+$/.test(qExactPhrase);
	const qExactMask = checkExactPhrase ? getTokenBoundaryRegex(qExactPhrase) === null ? getTokenFieldMask(index, qExactPhrase, findPhraseHintMask(qExactPhrase)) : !qExactUsesBoundary ? getPlainPhraseMask(index, qExactPhrase) : null : null;
	const qExactFoldedUsesBoundary = qExactFolded.length <= 5 && /^[a-z0-9]+$/.test(qExactFolded);
	const qExactFoldedMask = checkExactPhrase && qExactDiff ? getTokenBoundaryRegex(qExactFolded) === null ? getTokenFieldMask(index, qExactFolded, findPhraseHintMask(qExactFolded)) : !qExactFoldedUsesBoundary ? getPlainPhraseMask(index, qExactFolded) : null : null;
	const altSlashMask = altSlashPhrase ? getTokenFieldMask(index, altSlashPhrase) : null;
	const checkCoreTopicExact = Boolean(intent.coreTopicQuery && intent.coreTopicQuery !== qLower && !intent.isSurfaceOverview && !hasConversationalFraming && intent.coreTopicQuery.length >= 3);
	const checkSinglePrimarySynExact = effectivePrimaryLen === 1 && multiCharPrimary.length === 1 && !hasConversationalFraming;
	let singlePrimarySynSet = null;
	let singlePrimarySynDocUrls = null;
	if (effectivePrimaryLen === 1 && multiCharPrimary.length === 1) {
		const t0 = multiCharPrimary[0];
		const tf0 = foldDiacritics(t0) || t0;
		const syns0 = getOwnArray(synonymsDict, t0) || getOwnArray(synonymsDict, tf0);
		if (Array.isArray(syns0) && syns0.length > 0) {
			singlePrimarySynSet = new Set(syns0);
			if (hasConversationalFraming) {
				singlePrimarySynDocUrls = /* @__PURE__ */ new Set();
				for (const s of syns0) if (typeof s === "string" && s.length >= 3) singlePrimarySynDocUrls.add(`/docs/${s}/`);
			}
		}
	}
	const preparedSymbols = rawSymbols.map((sym) => {
		const symLow = sym.toLowerCase();
		const strippedSymCmd = symLow.startsWith("/") && !symLow.startsWith("//") ? symLow.slice(1) : "";
		const hyphenSymCmd = strippedSymCmd.replace(/_/g, "-");
		const altSymLow = strippedSymCmd && /[-_]/.test(strippedSymCmd) ? `/${strippedSymCmd.includes("-") ? strippedSymCmd.replace(/-/g, "_") : strippedSymCmd.replace(/_/g, "-")}` : "";
		const isShortFlag = symLow.startsWith("-") && symLow.length <= 3;
		return {
			symLow,
			strippedSymCmd,
			hyphenSymCmd,
			altSymLow,
			isShortFlag,
			symMask: isShortFlag || getTokenBoundaryRegex(symLow) === null ? getTokenFieldMask(index, symLow) : null,
			altSymMask: altSymLow ? getTokenFieldMask(index, altSymLow) : null,
			hasCmdSlug: strippedSymCmd.length >= 3,
			docUrl: `/docs/${hyphenSymCmd}/`,
			docUrlPlural: `/docs/${hyphenSymCmd}s/`,
			cmdUrl: `/docs/commands/${hyphenSymCmd}/`,
			cmdUrlPlural: `/docs/commands/${hyphenSymCmd}s/`,
			cliCmdUrl: `/docs/cli/commands/${hyphenSymCmd}/`,
			cliCmdUrlPlural: `/docs/cli/commands/${hyphenSymCmd}s/`
		};
	});
	const isMultiWordCliCmdQuery = qLower.length >= 3 && /^(?:\/[a-z0-9]|--[a-z0-9]|@[a-z0-9]|agy\s+[a-z0-9])/i.test(qLower);
	const multiWordCliMask = isMultiWordCliCmdQuery && getTokenBoundaryRegex(qLower) === null ? qExactMask && qExactPhrase === qLower ? qExactMask : getTokenFieldMask(index, qLower, findPhraseHintMask(qLower)) : null;
	const isTabToJumpOrImport = qLower === "tab to jump" || qLower === "tab to import";
	const tabToHyphenated = isTabToJumpOrImport ? qLower.replace(/\s+/g, "-") : "";
	const distinctQueryWordsPrepared = requestedSurface && distinctQueryWords.length >= 2 ? distinctQueryWords.map((dw) => {
		const dwStem = stemToken(dw);
		return {
			dwMask: getTokenFieldMask(index, dw),
			dwStemMask: dwStem !== dw ? getTokenFieldMask(index, dwStem) : null
		};
	}) : null;
	const requiredDistinctWords = distinctQueryWordsPrepared ? distinctQueryWords.length === 2 ? 2 : Math.ceil(distinctQueryWords.length * .65) : 0;
	const primaryTokenSet = new Set(primaryTokens);
	const jaSettingTopicMatch = qLower.match(/^(.+?)の設定方法$/);
	const jaSettingTopic = jaSettingTopicMatch && jaSettingTopicMatch[1] !== "設定" ? jaSettingTopicMatch[1] : "";
	const jaSettingTopicBridge = jaSettingTopic ? getOwnString(conceptBridge, jaSettingTopic) || "" : "";
	const surfaceBoostCtx = buildSurfaceBoostContext({
		qLower,
		qFolded,
		intent,
		requestedSurface,
		primaryTokens,
		primaryTokenSet,
		bridgedEnglishStems,
		wantsChangelogOrVersion,
		hasSandboxTerm,
		hasPermissionTerm,
		preparedSymbols,
		isSingleTechnicalIdentifier,
		singlePrimarySynDocUrls,
		jaSettingTopic,
		jaSettingTopicBridge
	});
	const hasCoreTopicToken = Boolean(intent.coreTopicQuery && !hasConversationalFraming && intent.coreTopicQuery.length >= 3);
	const coreTopicMask = hasCoreTopicToken ? getTokenFieldMask(index, intent.coreTopicQuery) : null;
	const coreTopicIsPlain = hasCoreTopicToken && getTokenBoundaryRegex(intent.coreTopicQuery) === null;
	scoreCandidateChunks(candidateChunks, scoredChunks, {
		altSlashMask,
		altSlashPhrase,
		canApplyCanonicalTitleBonus,
		canonicalRawSet,
		canonicalSlugSet,
		canonicalTokSet,
		checkCoreTopicExact,
		checkExactPhrase,
		checkNoParticle,
		checkSinglePrimarySynExact,
		coreTopicFolded,
		coreTopicIsPlain,
		coreTopicMask,
		distinctQueryWords,
		distinctQueryWordsPrepared,
		effectivePrimaryLen,
		exactCmdUrlSet,
		exactStripUrlSet,
		has384,
		hasConversationalFraming,
		intent,
		isJaSettingHowTo,
		isMultiWordCliCmdQuery,
		isSingleTechnicalIdentifier,
		isTabToJumpOrImport,
		maxPrimaryIdf,
		multiCharPrimaryFolded,
		multiWordCliMask,
		normalizedOptions,
		preparedExpanded,
		preparedPrimary,
		preparedSymbols,
		qExactDiff,
		qExactFolded,
		qExactFoldedMask,
		qExactHasPolicyDot,
		qExactMask,
		qExactNoSpaceLong,
		qExactPhrase,
		qExactPrimaryMask,
		qFolded,
		qLower,
		qNoParticle,
		queryVec64,
		requestedSurface,
		requireExactForCompound,
		requiredDistinctWords,
		singlePrimarySynSet,
		strippedCmdOrFile,
		surfaceBoostCtx,
		tabToHyphenated,
		versionReleaseProducts,
		wantsNextStepOrSeeAlso
	});
	const isSinglePrefixCandidate = !requestedSurface && !normalizedOptions._isTypoRetry && !requireExactForCompound && !/\s/.test(qLower) && qLower.length >= 2 && qLower.length <= 7 && /^\/?[a-z\p{L}][a-z0-9\p{L}_-]*$/iu.test(qLower);
	const hasStrongExactMatch = scoredChunks.some((item) => item.exactScore >= 11);
	if (isSinglePrefixCandidate && (scoredChunks.length === 0 || qLower.length <= 4 && !hasStrongExactMatch)) applyPrefixFallback(candidateChunks, scoredChunks, qLower, versionReleaseProducts, intent, requestedSurface);
	if (scoredChunks.length === 0) {
		if (!normalizedOptions._isTypoRetry && !requireExactForCompound) {
			const corrected = suggestTypoCorrectedQuery(index, trimmedQuery);
			if (corrected && corrected.toLowerCase() !== qLower) return searchHybridIndex(index, corrected, {
				...normalizedOptions,
				_isTypoRetry: true
			});
		}
		return finishWithReleases([], null);
	}
	const byDense = [...scoredChunks].sort((a, b) => b.denseScore - a.denseScore);
	const byLexical = [...scoredChunks].sort((a, b) => b._lexExact - a._lexExact);
	for (let i = 0; i < byDense.length; i++) {
		byDense[i]._denseRank = i + 1;
		byLexical[i]._lexRank = i + 1;
	}
	let maxLex = 1;
	let maxDense = .001;
	for (let i = 0; i < scoredChunks.length; i++) {
		const s = scoredChunks[i];
		if (s.lexicalScore > maxLex) maxLex = s.lexicalScore;
		if (s.denseScore > maxDense) maxDense = s.denseScore;
	}
	const K_RRF = 30;
	for (let i = 0; i < scoredChunks.length; i++) {
		const item = scoredChunks[i];
		const rDense = item._denseRank || 999;
		const rLex = item._lexRank || 999;
		const rrfScore = 18 * (1 / (K_RRF + rDense)) + 22 * (1 / (K_RRF + rLex));
		const normDense = item.denseScore / maxDense;
		const normLex = item.lexicalScore / maxLex;
		item.totalScore = rrfScore + 8.5 * normDense + 11.5 * normLex + item.exactScore + item.surfaceBoost;
		const directLexical = item.lexicalScore - item.synonymScore;
		if (item.exactScore >= 12) item.matchType = "exact";
		else if (item.matchedPrimaryCount === 0 && (item.synonymScore > 0 || item.denseScore >= .85)) item.matchType = "semantic";
		else if (item.denseScore >= .88 && directLexical >= 2.5) item.matchType = "hybrid";
		else item.matchType = "lexical";
	}
	scoredChunks.sort((a, b) => b.totalScore - a.totalScore);
	const pageGroups = /* @__PURE__ */ new Map();
	let fullTopGroups = 0;
	for (let i = 0; i < scoredChunks.length; i++) {
		const item = scoredChunks[i];
		const key = item.chunk.pageUrl || (item.chunk.url ? normalizePageUrl(item.chunk.url) : item.chunk.id);
		const group = pageGroups.get(key);
		if (!group) {
			if (pageGroups.size >= topK) continue;
			pageGroups.set(key, {
				best: item,
				subResults: [],
				bestHeadingClean: null,
				bestTitleClean: null,
				bestRawTitleClean: null
			});
		} else if (group.subResults.length < 3 && item.chunk.surface === group.best.chunk.surface) {
			if (group.bestHeadingClean === null) {
				group.bestHeadingClean = stripSurfaceSuffix(group.best.chunk.heading || group.best.chunk.section || "").toLowerCase();
				group.bestTitleClean = stripSurfaceSuffix(group.best.chunk.title || "").toLowerCase();
				group.bestRawTitleClean = stripSurfaceSuffix(group.best.chunk.rawTitle || group.best.chunk.title || "").toLowerCase();
			}
			const cleanSubTitle = stripSurfaceSuffix(item.chunk.heading || item.chunk.section || "");
			const subLower = cleanSubTitle.toLowerCase();
			if (cleanSubTitle && subLower !== group.bestHeadingClean && subLower !== group.bestTitleClean && subLower !== group.bestRawTitleClean && !group.subResults.some((sr) => sr.title.toLowerCase() === subLower)) {
				group.subResults.push({
					title: cleanSubTitle,
					url: item.chunk.url,
					snippet: item.chunk.snippet ?? item.chunk.text ?? "",
					headingLevel: item.chunk.headingLevel || 2
				});
				if (group.subResults.length === 3) {
					fullTopGroups++;
					if (fullTopGroups >= topK) break;
				}
			}
		}
	}
	const finalResults = [];
	for (const { best, subResults } of pageGroups.values()) {
		const c = best.chunk;
		const outSnippet = c.snippet ?? c.text ?? "";
		const badgeTargetSurface = requestedSurface === "ide-extensions" ? "ide" : requestedSurface;
		const resolvedSurface = badgeTargetSurface && DOCS_PRODUCT_SURFACES.has(badgeTargetSurface) && !(requestedSurface === "ide" && c.surface === "antigravity-ide") && Array.isArray(c.surfaces) && c.surfaces.includes(badgeTargetSurface) ? badgeTargetSurface : c.surface || "app";
		const resolvedSurfaceLabel = resolvedSurface !== c.surface ? SURFACE_LABELS[resolvedSurface] || c.surfaceLabel || "Antigravity App" : c.surfaceLabel || SURFACE_LABELS[resolvedSurface] || "Antigravity App";
		finalResults.push({
			id: c.id,
			url: c.url,
			pageUrl: c.pageUrl,
			title: c.title,
			heading: c.heading || c.section || "",
			headingLevel: c.headingLevel || 1,
			parentHeading: c.parentHeading || "",
			surface: resolvedSurface,
			surfaceLabel: resolvedSurfaceLabel,
			...Array.isArray(c.surfaces) && c.surfaces.length > 0 ? { surfaces: c.surfaces } : {},
			section: c.section || c.heading || "Documentation",
			sectionTitle: c.sectionTitle || c.section || c.heading || "Documentation",
			snippet: outSnippet,
			text: c.text ?? outSnippet,
			score: Number(best.totalScore.toFixed(4)),
			denseScore: Number(best.denseScore.toFixed(4)),
			lexicalScore: Number(best.lexicalScore.toFixed(4)),
			exactScore: Number(best.exactScore.toFixed(4)),
			matchType: best.matchType,
			kind: c.kind || "doc",
			...c.introducedIn ? { introducedIn: c.introducedIn } : {},
			subResults
		});
		if (finalResults.length >= topK) break;
	}
	return finishWithReleases(finalResults, scoredChunks[0] || null);
}
/**
* Evaluates lexical, synonym, exact, dense, and surface-disambiguation scores
* across `candidateChunks` into `scoredChunks`. Keeping this inner loop in a
* focused helper lets V8 TurboFan compile it quickly on the first query instead
* of compiling the entire `searchHybridIndex()` orchestration body.
*/
function scoreCandidateChunks(candidateChunks, scoredChunks, ctx) {
	const { altSlashMask, altSlashPhrase, canApplyCanonicalTitleBonus, canonicalRawSet, canonicalSlugSet, canonicalTokSet, checkCoreTopicExact, checkExactPhrase, checkNoParticle, checkSinglePrimarySynExact, coreTopicFolded, coreTopicIsPlain, coreTopicMask, distinctQueryWords, distinctQueryWordsPrepared, effectivePrimaryLen, exactCmdUrlSet, exactStripUrlSet, has384, hasConversationalFraming, intent, isJaSettingHowTo, isMultiWordCliCmdQuery, isSingleTechnicalIdentifier, isTabToJumpOrImport, maxPrimaryIdf, multiCharPrimaryFolded, multiWordCliMask, normalizedOptions, preparedExpanded, preparedPrimary, preparedSymbols, qExactDiff, qExactFolded, qExactFoldedMask, qExactHasPolicyDot, qExactMask, qExactNoSpaceLong, qExactPhrase, qExactPrimaryMask, qFolded, qLower, qNoParticle, queryVec64, requestedSurface, requireExactForCompound, requiredDistinctWords, singlePrimarySynSet, strippedCmdOrFile, surfaceBoostCtx, tabToHyphenated, versionReleaseProducts, wantsNextStepOrSeeAlso } = ctx;
	const hasVersionReleaseProducts = versionReleaseProducts.size > 0;
	for (let idx = 0; idx < candidateChunks.length; idx++) {
		const chunk = candidateChunks[idx];
		const cIdx = chunk._idx ?? idx;
		if (hasVersionReleaseProducts && chunk.kind === "release-overview") continue;
		const norm = chunk._norm || (chunk._norm = computeChunkNorm(chunk));
		const { titleLower, rawTitleLower, cleanRawTitleLower, rawTitleCompact, titleFolded, rawTitleFolded, enTitleLower, enRawTitleLower, cleanEnRawTitleLower, titleContainsRaw, isGenericMetaTitle, topLevelDocsSlug, topLevelSlugSingular, titleSearchLower, headingLower, headingCleanLower, headingCleanCompact, headingFolded, headingCleanFolded, enHeadingLower, headingSearchLower, snippetLower, keywordsStr, symbolsLower, symbolsLowerSet, symbolsStrippedLower, symbolsStr, hasSymbols, isRootChunk, isBoilerplateHeading } = norm;
		let lexicalScore = 0;
		let matchedPrimaryCount = 0;
		let maxMatchedPrimaryIdf = 0;
		for (let pIdx = 0; pIdx < preparedPrimary.length; pIdx++) {
			const { rawTok, tok, isSingleCharSubToken, bTok, idf, rawMask, tokMask, bMask, directSynMasks } = preparedPrimary[pIdx];
			const rb = rawMask[cIdx];
			const tb = tokMask[cIdx];
			const bb = bMask ? bMask[cIdx] : 0;
			const anyBits = rb | tb | bb;
			if (anyBits === 0 && titleContainsRaw) {
				if (directSynMasks) {
					for (let sIdx = 0; sIdx < directSynMasks.length; sIdx++) if (directSynMasks[sIdx][cIdx] & 35) {
						matchedPrimaryCount++;
						break;
					}
				}
				continue;
			}
			const tbOrBb = tb | bb;
			let fieldWeight = 0;
			if ((anyBits & 1) !== 0 || !titleContainsRaw) {
				if (enRawTitleLower === tok || enTitleLower === tok || bTok && (enRawTitleLower === bTok || enTitleLower === bTok) || !hasConversationalFraming && (rawTitleLower === rawTok || rawTitleFolded === tok || titleLower === rawTok || titleFolded === tok)) fieldWeight += 7.5;
				else if (anyBits & 1) fieldWeight += 4.5;
			}
			if (anyBits & 66) {
				if (enHeadingLower === tok || bTok && enHeadingLower === bTok || !hasConversationalFraming && (headingLower === rawTok || headingFolded === tok || headingCleanLower === rawTok || headingCleanFolded === tok)) fieldWeight += 6.5;
				else if (anyBits & 2) fieldWeight += 4;
			}
			if (anyBits & 8) {
				if (symbolsLowerSet.has(rawTok) || symbolsLowerSet.has(tok) || bTok && symbolsLowerSet.has(bTok)) fieldWeight += 7;
				else if (tok.length >= 5 && (symbolsLower.some((s) => s.startsWith(tok)) || symbolsStrippedLower.some((s) => s.startsWith(tok))) || bTok && bTok.length >= 5 && (symbolsLower.some((s) => s.startsWith(bTok)) || symbolsStrippedLower.some((s) => s.startsWith(bTok)))) fieldWeight += 5.4;
				else if (tbOrBb & 8) fieldWeight += 3.8;
			}
			if (tbOrBb & 4) fieldWeight += 4.2;
			if (tbOrBb & 16) fieldWeight += 3.2;
			if (anyBits & 32) fieldWeight += 1.6;
			if (fieldWeight > 0) {
				if (isSingleCharSubToken) {
					const tfNorm = fieldWeight * .25 / (fieldWeight * .25 + 2.2);
					lexicalScore += idf * tfNorm * .6;
				} else {
					matchedPrimaryCount++;
					if (idf > maxMatchedPrimaryIdf) maxMatchedPrimaryIdf = idf;
					const tfNorm = fieldWeight / (fieldWeight + 2.2);
					lexicalScore += idf * tfNorm * 2.5;
				}
			} else if (directSynMasks) {
				for (let sIdx = 0; sIdx < directSynMasks.length; sIdx++) if (directSynMasks[sIdx][cIdx] & 35) {
					matchedPrimaryCount++;
					break;
				}
			}
		}
		if (effectivePrimaryLen > 1 && matchedPrimaryCount > 0) {
			const coverage = Math.min(1, matchedPrimaryCount / effectivePrimaryLen);
			lexicalScore *= 1 + .65 * coverage;
		}
		let isCanonicalDocTitleMatchComputed = false;
		let isCanonicalDocTitleMatch = false;
		if (matchedPrimaryCount >= 1 && canApplyCanonicalTitleBonus && (isRootChunk || matchedPrimaryCount >= 2) && !isGenericMetaTitle && canonicalSlugSet !== null) {
			isCanonicalDocTitleMatchComputed = true;
			isCanonicalDocTitleMatch = canonicalRawSet.has(rawTitleLower) || canonicalRawSet.has(cleanRawTitleLower) || canonicalTokSet.has(rawTitleFolded) || canonicalTokSet.has(enRawTitleLower) || canonicalTokSet.has(cleanEnRawTitleLower) || topLevelDocsSlug !== "" && (canonicalSlugSet.has(topLevelDocsSlug) || canonicalSlugSet.has(topLevelSlugSingular));
			if (isCanonicalDocTitleMatch) lexicalScore += isRootChunk ? topLevelDocsSlug ? 12 : 8 : 4.5;
		}
		if (isJaSettingHowTo && chunk.pageUrl === "/docs/settings/") lexicalScore = Math.max(0, lexicalScore - 8);
		if (matchedPrimaryCount > 0 && isRootChunk) {
			lexicalScore += 5.5;
			if (rawTitleLower === qLower || cleanRawTitleLower === qLower || rawTitleFolded === qFolded || enRawTitleLower === qLower || cleanEnRawTitleLower === qLower || rawTitleLower === intent.coreTopicQuery || cleanRawTitleLower === intent.coreTopicQuery || enRawTitleLower === intent.coreTopicQuery || cleanEnRawTitleLower === intent.coreTopicQuery || !hasConversationalFraming && (rawTitleLower === coreTopicFolded || cleanRawTitleLower === coreTopicFolded || rawTitleFolded === coreTopicFolded || enRawTitleLower === coreTopicFolded || cleanEnRawTitleLower === coreTopicFolded) || coreTopicMask !== null && (coreTopicMask[cIdx] & 1) !== 0) lexicalScore += 6.5;
		}
		if (isBoilerplateHeading && !wantsNextStepOrSeeAlso) lexicalScore = Math.max(0, lexicalScore - 4.5);
		let synonymScore = 0;
		for (let eIdx = 0; eIdx < preparedExpanded.length; eIdx++) {
			const expItem = preparedExpanded[eIdx];
			const sb = expItem.synMask[cIdx];
			if (sb === 0) continue;
			let synField = 0;
			if (sb & 128) synField += 8.5;
			else {
				if (sb & 1) synField += 4.5;
				if (sb & 2) synField += 4.5;
			}
			if (sb & 4) synField += 3.8;
			if (sb & 8) synField += 3.8;
			if (sb & 16) synField += 3;
			if (sb & 32) synField += 1.4;
			if (synField > 0) synonymScore += expItem.idfWeightMult * (synField / (synField + 2.5));
		}
		lexicalScore += synonymScore;
		let exactScore = 0;
		if (checkExactPhrase) {
			const qExactMaskBits = qExactPrimaryMask ? qExactPrimaryMask[cIdx] : 255;
			const qExactCurBits = qExactMask ? qExactMask[cIdx] : 255;
			const canMatchExactTitleHeading = !qExactMask || qExactDiff || checkNoParticle || !titleContainsRaw || (qExactCurBits & 3) !== 0;
			const matchesNoParticleTitle = checkNoParticle && rawTitleCompact === qNoParticle;
			const matchesNoParticleHeading = checkNoParticle && headingCleanCompact === qNoParticle;
			if (canMatchExactTitleHeading && (rawTitleLower === qExactPhrase || cleanRawTitleLower === qExactPhrase || rawTitleFolded === qExactFolded || titleLower === qExactPhrase || titleFolded === qExactFolded || enRawTitleLower === qExactPhrase || cleanEnRawTitleLower === qExactPhrase || enTitleLower === qExactPhrase || matchesNoParticleTitle) && (headingLower === qExactPhrase || headingFolded === qExactFolded || headingCleanLower === qExactPhrase || headingCleanFolded === qExactFolded || enHeadingLower === qExactPhrase || matchesNoParticleHeading)) exactScore += 21;
			else if (canMatchExactTitleHeading && (rawTitleLower === qExactPhrase || cleanRawTitleLower === qExactPhrase || rawTitleFolded === qExactFolded || titleLower === qExactPhrase || titleFolded === qExactFolded || enRawTitleLower === qExactPhrase || cleanEnRawTitleLower === qExactPhrase || enTitleLower === qExactPhrase || headingLower === qExactPhrase || headingFolded === qExactFolded || headingCleanLower === qExactPhrase || headingCleanFolded === qExactFolded || enHeadingLower === qExactPhrase || matchesNoParticleTitle || matchesNoParticleHeading)) exactScore += 18;
			else if (exactStripUrlSet !== null && (rawTitleLower === strippedCmdOrFile || enRawTitleLower === strippedCmdOrFile || exactStripUrlSet.has(chunk.pageUrl))) exactScore += isRootChunk ? 24 : 12;
			else if (exactCmdUrlSet !== null && exactCmdUrlSet.has(chunk.pageUrl)) exactScore += isRootChunk ? 15 : 9;
			else if (qExactMask ? (qExactCurBits & 3) !== 0 || qExactDiff && (qExactFoldedMask ? (qExactFoldedMask[cIdx] & 3) !== 0 : matchesExactPhrase(titleSearchLower, qExactFolded) || matchesExactPhrase(headingSearchLower, qExactFolded)) || altSlashMask !== null && (altSlashMask[cIdx] & 3) !== 0 : (qExactMaskBits & 3) !== 0 && (matchesExactPhrase(titleSearchLower, qExactPhrase) || qExactDiff && (qExactFoldedMask ? (qExactFoldedMask[cIdx] & 3) !== 0 : matchesExactPhrase(titleSearchLower, qExactFolded) || matchesExactPhrase(headingSearchLower, qExactFolded)) || matchesExactPhrase(headingSearchLower, qExactPhrase) || altSlashMask !== null && (altSlashMask[cIdx] & 3) !== 0)) exactScore += 11;
			if (hasSymbols && ((qExactMask ? (qExactCurBits & 8) !== 0 : symbolsStr.includes(qExactPhrase)) || altSlashMask !== null && (altSlashMask[cIdx] & 8) !== 0)) {
				if ((symbolsLowerSet.has(qExactPhrase) || altSlashPhrase && symbolsLowerSet.has(altSlashPhrase)) && (isSingleTechnicalIdentifier || chunk.surface !== "sdk" || intent.wantsSdk)) exactScore += 22;
				else if (qExactNoSpaceLong && (symbolsLower.some((s) => s.startsWith(qExactPhrase)) || symbolsStrippedLower.some((s) => s.startsWith(qExactPhrase)))) exactScore += 16;
			}
			if (!isBoilerplateHeading && (qExactMask ? (qExactCurBits & 32) !== 0 || qExactDiff && (qExactFoldedMask ? (qExactFoldedMask[cIdx] & 32) !== 0 : matchesExactPhrase(snippetLower, qExactFolded)) || altSlashMask !== null && (altSlashMask[cIdx] & 32) !== 0 : (qExactMaskBits & 32) !== 0 && (matchesExactPhrase(snippetLower, qExactPhrase) || qExactDiff && (qExactFoldedMask ? (qExactFoldedMask[cIdx] & 32) !== 0 : matchesExactPhrase(snippetLower, qExactFolded)) || altSlashMask !== null && (altSlashMask[cIdx] & 32) !== 0))) exactScore += 6.5;
			if (qExactHasPolicyDot && chunk.pageUrl === "/docs/sdk/policies/") exactScore += isRootChunk ? 40 : 20;
		}
		if (checkCoreTopicExact) {
			const explicitSurfaces = Array.isArray(chunk.surfaces) && chunk.surfaces.length > 0 ? chunk.surfaces : [chunk.surface];
			const surfaceMult = intent.wants20 && explicitSurfaces.includes("app") || intent.wantsMobile && explicitSurfaces.includes("mobile") || intent.wantsCli && explicitSurfaces.includes("cli") || intent.wantsSdk && explicitSurfaces.includes("sdk") || intent.wantsAntigravityIde && explicitSurfaces.includes("antigravity-ide") || intent.wantsIdeExtensions && explicitSurfaces.includes("ide") ? 1 : .35;
			if (rawTitleLower === intent.coreTopicQuery || cleanRawTitleLower === intent.coreTopicQuery || enRawTitleLower === intent.coreTopicQuery || cleanEnRawTitleLower === intent.coreTopicQuery || intent.coreTopicQuery === "features" && chunk.pageUrl === "/docs/features/") exactScore += (isRootChunk ? 26 : 14) * surfaceMult;
			else if (headingCleanLower === intent.coreTopicQuery || enHeadingLower === intent.coreTopicQuery) exactScore += (isRootChunk ? 14 : 6) * surfaceMult;
			else if (coreTopicIsPlain && coreTopicMask ? (coreTopicMask[cIdx] & 3) !== 0 : titleSearchLower.includes(intent.coreTopicQuery) || headingSearchLower.includes(intent.coreTopicQuery)) exactScore += (isRootChunk ? 10 : 5) * surfaceMult;
		}
		if (effectivePrimaryLen >= 2 && matchedPrimaryCount >= effectivePrimaryLen && (chunk.surface !== "blog" || intent.wantsBlog) && (isRootChunk && multiCharPrimaryFolded.every(({ exactMasks }) => exactMasks.some((m) => (m[cIdx] & 65) !== 0)) || multiCharPrimaryFolded.every(({ exactMasks }) => exactMasks.some((m) => (m[cIdx] & 64) !== 0)))) exactScore += 12;
		else if (checkSinglePrimarySynExact && singlePrimarySynSet !== null && (chunk.surface !== "blog" || intent.wantsBlog) && (singlePrimarySynSet.has(headingCleanLower) || singlePrimarySynSet.has(enHeadingLower) || singlePrimarySynSet.has(rawTitleLower) || singlePrimarySynSet.has(enRawTitleLower))) exactScore += 12;
		for (let sIdx = 0; sIdx < preparedSymbols.length; sIdx++) {
			const sym = preparedSymbols[sIdx];
			if (sym.hasCmdSlug && (chunk.pageUrl === sym.docUrl || chunk.pageUrl === sym.docUrlPlural || chunk.pageUrl === sym.cmdUrl || chunk.pageUrl === sym.cmdUrlPlural || chunk.pageUrl === sym.cliCmdUrl || chunk.pageUrl === sym.cliCmdUrlPlural || enRawTitleLower === sym.strippedSymCmd || enRawTitleLower === sym.hyphenSymCmd)) {
				exactScore += isRootChunk ? 24 : 18;
				if ((chunk.pageUrl === sym.cmdUrl || chunk.pageUrl === sym.cmdUrlPlural || chunk.pageUrl === sym.cliCmdUrl || chunk.pageUrl === sym.cliCmdUrlPlural) && hasSymbols && (symbolsLowerSet.has(sym.symLow) || sym.altSymLow && symbolsLowerSet.has(sym.altSymLow))) exactScore += isRootChunk ? 12 : 6;
			} else if (hasSymbols && (symbolsLowerSet.has(sym.symLow) || sym.altSymLow && symbolsLowerSet.has(sym.altSymLow))) exactScore += 20;
			else if (sym.isShortFlag ? (sym.symMask[cIdx] & 34) !== 0 : (sym.symMask ? (sym.symMask[cIdx] & 35) !== 0 : headingSearchLower.includes(sym.symLow) || titleSearchLower.includes(sym.symLow) || snippetLower.includes(sym.symLow)) || sym.altSymMask !== null && (sym.altSymMask[cIdx] & 35) !== 0) exactScore += 12;
		}
		if (isMultiWordCliCmdQuery && (hasSymbols && symbolsLowerSet.has(qLower) || (multiWordCliMask ? (multiWordCliMask[cIdx] & 32) !== 0 : snippetLower.includes(qLower)))) exactScore += 18;
		if (requireExactForCompound && exactScore === 0) continue;
		if (!has384 && lexicalScore === 0 && exactScore === 0) continue;
		let denseScore = 0;
		const cVec64 = chunk.vec64 instanceof Int8Array ? chunk.vec64 : chunk.vec64 ? chunk.vec64 = decodeVec64(chunk.vec64) : void 0;
		if (has384 && chunk.vec384) denseScore = Math.max(0, cosineSimilarityVec(normalizedOptions.queryVector384, chunk.vec384));
		else if (queryVec64 && cVec64) denseScore = Math.max(0, cosineSimilarityVec(queryVec64, cVec64));
		if (has384 && queryVec64 && cVec64) {
			const svdSim = Math.max(0, cosineSimilarityVec(queryVec64, cVec64));
			denseScore = .72 * denseScore + .28 * svdSim;
		}
		if (lexicalScore <= 0 && exactScore <= 0 && !(has384 && denseScore >= .72)) continue;
		if (requestedSurface && exactScore === 0) {
			if (isTabToJumpOrImport) {
				if (!snippetLower.includes(qLower) && !snippetLower.includes(tabToHyphenated) && (!hasSymbols || !symbolsStr.includes(tabToHyphenated))) continue;
			}
			if (isSingleTechnicalIdentifier) {
				if (!(hasSymbols && symbolsStr.includes(qLower) || titleSearchLower.includes(qLower) || headingSearchLower.includes(qLower) || keywordsStr.includes(qLower) || snippetLower.includes(qLower))) continue;
			}
			if (matchedPrimaryCount === 0 && synonymScore < 5.5) continue;
			if (distinctQueryWordsPrepared) {
				let matchedDistinctWords = 0;
				for (let dIdx = 0; dIdx < distinctQueryWordsPrepared.length; dIdx++) {
					const { dwMask, dwStemMask } = distinctQueryWordsPrepared[dIdx];
					if ((dwMask[cIdx] & 63) !== 0 || dwStemMask !== null && (dwStemMask[cIdx] & 39) !== 0) matchedDistinctWords++;
				}
				if (matchedDistinctWords < requiredDistinctWords) continue;
				if (distinctQueryWords.length >= 3 && matchedDistinctWords < distinctQueryWords.length && maxPrimaryIdf >= 3.2 && maxMatchedPrimaryIdf < maxPrimaryIdf - 1 && synonymScore < 4.5) continue;
			}
		}
		if (effectivePrimaryLen >= 2 && exactScore === 0 && matchedPrimaryCount <= 1 && synonymScore === 0 && (maxPrimaryIdf >= 3.4 && maxMatchedPrimaryIdf < maxPrimaryIdf - 1 || matchedPrimaryCount === 1 && maxPrimaryIdf >= 2.4 && maxMatchedPrimaryIdf < 2.2)) {
			if (!isCanonicalDocTitleMatchComputed && !isGenericMetaTitle && canonicalSlugSet !== null) isCanonicalDocTitleMatch = canonicalRawSet.has(rawTitleLower) || canonicalRawSet.has(cleanRawTitleLower) || canonicalTokSet.has(rawTitleFolded) || canonicalTokSet.has(enRawTitleLower) || canonicalTokSet.has(cleanEnRawTitleLower) || topLevelDocsSlug !== "" && (canonicalSlugSet.has(topLevelDocsSlug) || canonicalSlugSet.has(topLevelSlugSingular));
			if (!isCanonicalDocTitleMatch) continue;
		}
		const scoredItem = {
			chunk,
			denseScore,
			lexicalScore,
			exactScore,
			surfaceBoost: 0,
			synonymScore,
			matchedPrimaryCount,
			_denseRank: 0,
			_lexRank: 0,
			_lexExact: 0,
			totalScore: 0,
			matchType: ""
		};
		applyChunkSurfaceBoost(scoredItem, norm, surfaceBoostCtx);
		scoredItem._lexExact = scoredItem.lexicalScore + scoredItem.exactScore;
		scoredChunks.push(scoredItem);
	}
}
/**
* Word-start prefix matching helper for live type-ahead (`>= 2` chars).
*/
function applyPrefixFallback(candidateChunks, scoredChunks, qLower, versionReleaseProducts, intent, requestedSurface) {
	const escapedPref = qLower.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	const wordStartRe = /^\/?[a-z0-9_-]+$/.test(qLower) ? new RegExp(`(?<![a-z0-9])${escapedPref}`) : new RegExp(`(?:^|[\\s/("'-])${escapedPref}`);
	const existingById = new Map(scoredChunks.map((item) => [item.chunk.id, item]));
	const hadPreexistingHits = scoredChunks.length > 0;
	for (let idx = 0; idx < candidateChunks.length; idx++) {
		const chunk = candidateChunks[idx];
		if (versionReleaseProducts.size > 0 && chunk.kind === "release-overview") continue;
		const { rawTitleLower, enRawTitleLower, leafSlug, pathDepth, titleSearchLower, headingSearchLower, keywordsStr, symbolsStr, hasSymbols, isRootChunk } = chunk._norm || (chunk._norm = computeChunkNorm(chunk));
		let prefixLex = 0;
		let prefixBoost = 0;
		const startsTitle = rawTitleLower.startsWith(qLower) || enRawTitleLower.startsWith(qLower);
		const startsSlug = leafSlug.startsWith(qLower);
		const matchesTitleWord = wordStartRe.test(titleSearchLower);
		if (hadPreexistingHits) {
			if (!isRootChunk || !startsTitle && !startsSlug && !matchesTitleWord) continue;
		}
		const matchesHeadingWord = wordStartRe.test(headingSearchLower);
		const matchesSymbol = hasSymbols && wordStartRe.test(symbolsStr);
		const matchesKeyword = wordStartRe.test(keywordsStr);
		if (startsTitle) {
			prefixLex += 14;
			prefixBoost += isRootChunk ? 16 : 6;
		} else if (matchesTitleWord) {
			prefixLex += 11;
			prefixBoost += isRootChunk ? 12 : 4;
		}
		if (startsSlug) {
			prefixLex += 10;
			prefixBoost += isRootChunk ? 10 : 3;
		}
		if (matchesHeadingWord) {
			prefixLex += 8;
			prefixBoost += isRootChunk ? 6 : 2;
		}
		if (matchesSymbol) prefixLex += 7;
		if (matchesKeyword) prefixLex += 5;
		if (prefixLex === 0) continue;
		if (chunk.surface === "blog" && !intent.wantsBlog) prefixBoost -= 8;
		if (chunk.surface === "sdk" && !intent.wantsSdk && !requestedSurface) prefixBoost -= 10;
		if (chunk.pageUrl.startsWith("/docs/migration/")) prefixBoost -= 8;
		if (chunk.pageUrl.startsWith("/use-cases/")) prefixBoost -= 6;
		if (chunk.pageUrl.startsWith("/docs/") && pathDepth === 2 || chunk.pageUrl === "/pricing/" || chunk.pageUrl === "/download/") prefixBoost += 7;
		if (chunk.url === chunk.pageUrl) prefixBoost += 4;
		if (startsSlug && leafSlug.length > 0) prefixBoost += Math.max(0, 2.5 - leafSlug.length * .12);
		if (qLower.startsWith("rem") && chunk.pageUrl === "/docs/remote-agents/" && chunk.url === chunk.pageUrl) prefixBoost += 8;
		const prev = existingById.get(chunk.id);
		if (prev) {
			prev.lexicalScore += prefixLex;
			prev._lexExact = prev.lexicalScore + prev.exactScore;
			prev.surfaceBoost += prefixBoost;
		} else {
			const added = {
				chunk,
				denseScore: 0,
				lexicalScore: prefixLex,
				exactScore: 0,
				surfaceBoost: prefixBoost,
				synonymScore: 0,
				matchedPrimaryCount: 0,
				_denseRank: 0,
				_lexRank: 0,
				_lexExact: prefixLex,
				totalScore: 0,
				matchType: ""
			};
			scoredChunks.push(added);
			existingById.set(chunk.id, added);
		}
	}
}
// src/search/modules/pagefind-fusion.js
/**
* @fileoverview Reciprocal Rank Fusion (RRF) merger for combining hybrid semantic results
* with Pagefind lexical results.
*/
/**
* Fuses results from `searchHybridIndex` with Pagefind lexical results via Reciprocal Rank Fusion (RRF),
* preserving surface filtering, deep-links, and badges.
*
* @param {any[]} [hybridResults]
* @param {any[]} [pagefindResults]
* @param {Record<string, any>} [options]
* @returns {any[]}
*/
function fuseWithPagefindResults(hybridResults = [], pagefindResults = [], options = {}) {
	const requestedSurface = options.surface && options.surface !== "all" ? options.surface : null;
	const excludedSet = options.excludedSurfaces && options.excludedSurfaces.length > 0 ? new Set(options.excludedSurfaces) : null;
	const topK = options.topK || 10;
	const releasesOnly = requestedSurface === "releases";
	const releaseGroup = hybridResults ? {
		releaseResults: hybridResults.releaseResults,
		releaseTotal: hybridResults.releaseTotal,
		releasePlacement: hybridResults.releasePlacement,
		releaseInsertIndex: hybridResults.releaseInsertIndex,
		releaseIntent: hybridResults.releaseIntent
	} : void 0;
	const matchesRequestedSurface = (item) => !requestedSurface || (releasesOnly ? item.kind === "release" : chunkMatchesSurfaceFilter(item, requestedSurface, null));
	const effectiveExcludedSet = expandExcludedSurfaces(excludedSet);
	const isExcludedSurface = (item) => isChunkExcludedBySurfaces(item, getChunkSurfaces(item), effectiveExcludedSet);
	if (!pagefindResults || pagefindResults.length === 0 || releasesOnly) return withResultsProp((hybridResults || []).filter((r) => {
		if (!matchesRequestedSurface(r)) return false;
		if (isExcludedSurface(r)) return false;
		return true;
	}).slice(0, topK), releaseGroup);
	const mergedByPage = /* @__PURE__ */ new Map();
	const K_RRF = 20;
	(hybridResults || []).forEach((res, idx) => {
		if (!matchesRequestedSurface(res)) return;
		if (isExcludedSurface(res)) return;
		const pageUrl = normalizePageUrl(res.pageUrl || res.url);
		mergedByPage.set(pageUrl, {
			...res,
			pageUrl,
			rrfScore: 2.2 * (1 / (K_RRF + idx + 1)) + (res.score || 0) * .05
		});
	});
	(pagefindResults || []).forEach((pf, idx) => {
		const pageUrl = normalizePageUrl(pf.url || pf.pageUrl || "");
		const pfSurface = pf.meta?.surface || pf.surface || "app";
		const rawPfSurfaces = Array.isArray(pf.surfaces) && pf.surfaces.length > 0 ? pf.surfaces : Array.isArray(pf.filters?.surface) && pf.filters.surface.length > 0 ? pf.filters.surface : void 0;
		const filteredPfSurfaces = rawPfSurfaces ? rawPfSurfaces.filter((s) => s && s !== "all") : void 0;
		const pfSurfaces = filteredPfSurfaces && filteredPfSurfaces.length > 0 ? filteredPfSurfaces : void 0;
		const pfItem = {
			pageUrl,
			surface: pfSurface,
			surfaces: pfSurfaces
		};
		if (!matchesRequestedSurface(pfItem)) return;
		if (isExcludedSurface(pfItem)) return;
		const pfRrf = 1 * (1 / (K_RRF + idx + 1));
		if (mergedByPage.has(pageUrl)) {
			const existing = mergedByPage.get(pageUrl);
			existing.rrfScore += pfRrf;
			if (existing.matchType === "semantic") existing.matchType = "hybrid";
			if ((!existing.subResults || existing.subResults.length === 0) && Array.isArray(pf.sub_results)) existing.subResults = pf.sub_results.slice(0, 3).map((sr) => ({
				title: sr.title || "",
				url: sr.url || pageUrl,
				snippet: (sr.excerpt || "").replace(/<\/?mark>/g, "")
			}));
		} else {
			const pfBadgeTarget = requestedSurface === "ide-extensions" ? "ide" : requestedSurface;
			const resolvedPfSurface = pfSurface !== "all" && pfBadgeTarget && DOCS_PRODUCT_SURFACES.has(pfBadgeTarget) && !(requestedSurface === "ide" && pfSurface === "antigravity-ide") && pfSurfaces && pfSurfaces.includes(pfBadgeTarget) ? pfBadgeTarget : pfSurface;
			const surfaceLabel = resolvedPfSurface !== pfSurface ? SURFACE_LABELS[resolvedPfSurface] || pf.meta?.surfaceLabel || "Antigravity App" : pf.meta?.surfaceLabel || SURFACE_LABELS[resolvedPfSurface] || "Antigravity App";
			const cleanExcerpt = (pf.excerpt || pf.snippet || "").replace(/<\/?mark>/g, "");
			mergedByPage.set(pageUrl, {
				id: `pf-${idx}`,
				url: pf.url || pageUrl,
				pageUrl,
				title: pf.meta?.title || pf.title || pageUrl,
				heading: pf.meta?.title || pf.title || "",
				surface: resolvedPfSurface,
				surfaceLabel,
				...pfSurface !== "all" && pfSurfaces ? { surfaces: pfSurfaces } : {},
				section: pf.meta?.section || "Documentation",
				snippet: cleanExcerpt,
				score: Number(pfRrf.toFixed(4)),
				denseScore: 0,
				lexicalScore: Number(pfRrf.toFixed(4)),
				exactScore: 0,
				matchType: "lexical",
				subResults: Array.isArray(pf.sub_results) ? pf.sub_results.slice(0, 3).map((sr) => ({
					title: sr.title || "",
					url: sr.url || pageUrl,
					snippet: (sr.excerpt || "").replace(/<\/?mark>/g, "")
				})) : [],
				rrfScore: pfRrf
			});
		}
	});
	return withResultsProp(Array.from(mergedByPage.values()).sort((a, b) => b.rrfScore - a.rrfScore).slice(0, topK).map(({ rrfScore: _rrf, ...rest }) => rest), releaseGroup);
}
// src/search/search-worker.ts
/**
* Dedicated Web Worker for Hybrid Semantic Search computations.
* Offloads vector unpacking, cosine similarity, lexical tokenization, and result fusion from the main thread.
*/
let cachedIndex = null;
let enChunkMetaById = /* @__PURE__ */ new Map();
let enChunkMetaByUrl = /* @__PURE__ */ new Map();
let enPageTitles = {};
let enPageSections = /* @__PURE__ */ new Map();
function extractPageTitles(index) {
	const titles = {};
	for (const chunk of index.chunks || []) {
		const rawPage = chunk.pageUrl || chunk.url;
		if (!rawPage || !chunk.title) continue;
		const pageUrl = normalizePageUrl(rawPage);
		if (!Object.hasOwn(titles, pageUrl)) titles[pageUrl] = chunk.title;
	}
	return titles;
}
function captureEnglishMeta(index) {
	enChunkMetaById = /* @__PURE__ */ new Map();
	enChunkMetaByUrl = /* @__PURE__ */ new Map();
	enPageTitles = {};
	enPageSections = /* @__PURE__ */ new Map();
	for (const rawChunk of index.chunks || []) {
		const chunk = rawChunk;
		const rawPage = chunk.pageUrl || chunk.url || "";
		const pageUrl = rawPage ? normalizePageUrl(rawPage) : "";
		const title = chunk._en?.title || chunk.title || "";
		const heading = chunk._en?.heading || chunk.heading || "";
		const section = chunk._en?.section || chunk.section || "";
		const meta = {
			title,
			heading,
			section,
			pageUrl
		};
		if (chunk.id && !enChunkMetaById.has(chunk.id)) enChunkMetaById.set(chunk.id, meta);
		if (chunk.url && !enChunkMetaByUrl.has(chunk.url)) enChunkMetaByUrl.set(chunk.url, meta);
		if (pageUrl && title && !Object.hasOwn(enPageTitles, pageUrl)) enPageTitles[pageUrl] = title;
		if (pageUrl) {
			const secKey = `${pageUrl}\0${chunk.surface || ""}`;
			const fallbackSection = section || heading;
			if (fallbackSection && !enPageSections.has(secKey)) enPageSections.set(secKey, fallbackSection);
		}
	}
}
function enrichResult(res) {
	const meta = (res.id ? enChunkMetaById.get(res.id) : void 0) || (res.url ? enChunkMetaByUrl.get(res.url) : void 0);
	const rawPage = res.pageUrl || res.url || "";
	const pageUrl = rawPage ? normalizePageUrl(rawPage) : "";
	const enTitle = res.enTitle || meta?.title || (pageUrl && Object.hasOwn(enPageTitles, pageUrl) ? enPageTitles[pageUrl] : "") || res.title || "";
	const enHeading = res.enHeading || meta?.heading || res.heading || "";
	const enSection = res.enSection || meta?.section || (pageUrl ? enPageSections.get(`${pageUrl}\0${res.surface || ""}`) : "") || meta?.heading || res.section || "";
	const subResults = Array.isArray(res.subResults) ? res.subResults.map((sub) => {
		const subMeta = sub.url ? enChunkMetaByUrl.get(sub.url) : void 0;
		return {
			...sub,
			enHeading: sub.enHeading || subMeta?.heading || sub.title,
			enTitle: sub.enTitle || subMeta?.title || enTitle
		};
	}) : res.subResults;
	return {
		...res,
		enTitle,
		enHeading,
		enSection,
		...subResults !== void 0 ? { subResults } : {}
	};
}
function enrichResults(results) {
	return Array.isArray(results) ? results.map(enrichResult) : results;
}
function extractReleaseGroup(arr) {
	if (!arr || typeof arr !== "object") return void 0;
	return {
		releaseResults: Array.isArray(arr.releaseResults) ? enrichResults(arr.releaseResults) : [],
		releaseTotal: Number(arr.releaseTotal) || 0,
		releasePlacement: arr.releasePlacement || null,
		releaseInsertIndex: arr.releaseInsertIndex === void 0 ? null : arr.releaseInsertIndex,
		releaseIntent: arr.releaseIntent || null
	};
}
self.addEventListener("message", async (e) => {
	const msg = e.data;
	if (!msg || !msg.type) return;
	try {
		switch (msg.type) {
			case "init": {
				let nextIndex;
				if (typeof msg.json === "string") nextIndex = JSON.parse(msg.json);
				else if (msg.index) nextIndex = msg.index;
				else if (msg.url) {
					const res = await fetch(msg.url);
					if (!res.ok) throw new Error(`Search index request failed (${res.status})`);
					nextIndex = await res.json();
				} else throw new Error("init needs json, index, or url");
				if (!nextIndex || !Array.isArray(nextIndex.chunks)) throw new Error("Invalid search index payload");
				prepareSearchIndex(nextIndex);
				cachedIndex = nextIndex;
				captureEnglishMeta(cachedIndex);
				const initData = {
					protocol: 3,
					indexFormat: typeof cachedIndex.format === "number" ? cachedIndex.format : null,
					pageTitles: enPageTitles,
					baseVocabulary: {
						localeHighlightMap: cachedIndex.localeHighlightMap ?? {},
						synonyms: cachedIndex.synonyms ?? {}
					}
				};
				self.postMessage({
					id: msg.id,
					success: true,
					data: initData
				});
				break;
			}
			case "search": {
				if (!cachedIndex) {
					self.postMessage({
						id: msg.id,
						success: false,
						error: "Index not initialized"
					});
					return;
				}
				const results = searchHybridIndex(cachedIndex, msg.query, msg.options || {});
				self.postMessage({
					id: msg.id,
					success: true,
					data: enrichResults(results),
					releaseGroup: extractReleaseGroup(results)
				});
				break;
			}
			case "fuse": {
				const fused = fuseWithPagefindResults(msg.hybridResults || [], msg.pagefindResults || [], msg.options);
				self.postMessage({
					id: msg.id,
					success: true,
					data: cachedIndex ? enrichResults(fused) : fused,
					releaseGroup: extractReleaseGroup(fused)
				});
				break;
			}
			case "overlay": {
				if (cachedIndex) applyLocaleOverlay(cachedIndex, msg.overlay);
				const vocabulary = cachedIndex ? {
					localeHighlightMap: cachedIndex.localeHighlightMap ?? {},
					synonyms: cachedIndex.synonyms ?? {},
					localizedPageTitles: extractPageTitles(cachedIndex)
				} : null;
				self.postMessage({
					id: msg.id,
					success: true,
					data: vocabulary
				});
				break;
			}
			default: self.postMessage({
				id: msg.id,
				success: false,
				error: "Unknown message type"
			});
		}
	} catch (err) {
		self.postMessage({
			id: msg.id,
			success: false,
			error: err?.message || String(err)
		});
	}
});
