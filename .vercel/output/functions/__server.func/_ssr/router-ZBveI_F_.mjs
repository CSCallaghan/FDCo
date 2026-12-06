import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, _ as lazyRouteComponent, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, v as createFileRoute, x as useRouter, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/studio-BXASnHkq.js
var serviceSlugs = [
	"branding",
	"web",
	"print",
	"systems"
];
var services = [
	{
		slug: "branding",
		index: "01",
		name: "Branding & identity",
		summary: "A mark, a type pairing, and a short set of rules so the business looks like itself everywhere it shows up.",
		audience: "New companies, rebrands, and anyone whose logo no longer matches the work they actually do.",
		timeline: "Usually two to four weeks, after a single working session.",
		handoff: "You leave with files a printer or a developer can use, plus a one-page guide so the next person does not invent a second logo.",
		includes: [
			"A conversation about what you sell and who it is for",
			"A wordmark or symbol, and one simple lockup",
			"Color and type, chosen to work in print and on screen",
			"Profile, social, and favicon crops",
			"A one-page usage guide"
		]
	},
	{
		slug: "web",
		index: "02",
		name: "Web & digital design",
		summary: "Sites that explain the offer quickly — structure, type, and a build that holds up on a phone.",
		audience: "Studios, shops, and service businesses that need a site a new customer can understand without a tour.",
		timeline: "A focused one-page site is often three to five weeks. Larger sites are scoped before design starts.",
		handoff: "A responsive site you can publish, with the type, color, and layout already decided — not a pile of mockups nobody can ship.",
		includes: [
			"Page structure written around the services you actually sell",
			"Desktop and phone layouts",
			"A clear path to inquire or book",
			"A build of the pages we design",
			"Basic guidance on how to change copy later"
		]
	},
	{
		slug: "print",
		index: "03",
		name: "Print & packaging",
		summary: "Cards, brochures, menus, labels, and boxes that feel like the same company as the website.",
		audience: "Businesses that still hand something to a person — at a counter, a market, a meeting, or on a shelf.",
		timeline: "A card suite is often one to two weeks. Packaging depends on the dieline and the printer.",
		handoff: "Press-ready files, with bleeds and the printer’s specs. We do not run the press — we prepare work a shop can print.",
		includes: [
			"Business cards, letterhead, and envelopes",
			"Brochures, menus, flyers, and posters",
			"Labels and simple packaging",
			"Print-ready PDFs matched to a shop’s specs",
			"A short note on paper and color so the proof is not a surprise"
		]
	},
	{
		slug: "systems",
		index: "04",
		name: "Visual systems",
		summary: "The repeatable pieces after the logo: social templates, decks, campaign layouts, and the small graphics that show up every week.",
		audience: "Teams that already have a name and now need the brand to survive more than one designer’s inbox.",
		timeline: "A starter kit is about two weeks. Ongoing work is scoped as a monthly block, not an open tab.",
		handoff: "Templates you can reuse, named and organized, so a post on Tuesday does not contradict the site on Wednesday.",
		includes: [
			"Social and story templates",
			"A simple presentation deck",
			"Campaign layouts for a launch or a season",
			"Graphic devices that belong to the brand, not a stock kit",
			"A folder structure someone else can follow"
		]
	}
];
function isServiceSlug(value) {
	return typeof value === "string" && serviceSlugs.includes(value);
}
function serviceBySlug(slug) {
	const found = services.find((service) => service.slug === slug);
	if (!found) return services[0];
	return found;
}
var processSteps = [
	{
		index: "01",
		title: "Listen",
		body: "What you sell, who it is for, and where the current look is getting in the way."
	},
	{
		index: "02",
		title: "Direct",
		body: "One visual route, not a stack of options. You should be able to recognize it in a sentence."
	},
	{
		index: "03",
		title: "Make",
		body: "Identity, pages, or print — drawn and built to that route, revised once it is real."
	},
	{
		index: "04",
		title: "Hand off",
		body: "Files, a short guide, and a clear note on what to do next time something needs designing."
	}
];
var studies = [
	{
		slug: "field-mark",
		title: "Field mark",
		discipline: "Identity",
		service: "branding",
		image: "/images/study-identity.jpg",
		alt: "A cream brand board with a black square, a red circle, and blank color swatches.",
		summary: "An identity study for a small food business: one symbol, two colors, type that still works stamped on a bag.",
		approach: "The mark is a square and a circle — nothing that needs a special font to survive. Color stays at ink, paper, and one red, so a menu and a website cannot drift apart."
	},
	{
		slug: "counter-site",
		title: "Counter site",
		discipline: "Web",
		service: "web",
		image: "/images/study-web.jpg",
		alt: "A laptop on a wood desk showing a cream layout with a black bar and a red block.",
		summary: "A one-page site study: the offer is the headline, the next step is one red action, and the phone layout is not an afterthought.",
		approach: "Most visitors decide before they scroll. The page leads with what the business does, then the proof, then a way to start. Decoration does not sit above the offer."
	},
	{
		slug: "shelf-box",
		title: "Shelf box",
		discipline: "Packaging",
		service: "print",
		image: "/images/study-pack.jpg",
		alt: "A matte black box with a red stripe beside cream cards and a folded brochure.",
		summary: "A packaging study where the color is doing the work on the shelf before anyone reads a word.",
		approach: "Black board, one red band, cream cards. The system is strict on purpose — a shop can reprint it without inventing a new palette every season."
	},
	{
		slug: "desk-set",
		title: "Desk set",
		discipline: "Print",
		service: "print",
		image: "/images/study-print.jpg",
		alt: "Cream stationery, a black envelope, a red seal, and a stack of cards on warm paper.",
		summary: "Cards, a letter sheet, and an envelope arranged as one company — not three templates from three years.",
		approach: "The suite shares margins, one mark, and the same paper color. Nothing on the card has to be explained by the letter."
	}
];
var disciplines = [
	"All",
	"Identity",
	"Web",
	"Print",
	"Packaging"
];
var projectShapes = [
	"A single piece — a logo, a card suite, or a one-page site",
	"A full identity",
	"Identity and a website",
	"Print or packaging",
	"Not sure yet"
];
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-ZBveI_F_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-CrqxO1re.css";
var APP_NAME = "First Design & Co.";
var Route$5 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "First Design & Co. is a graphic design studio in Norristown. Branding, websites, print, and visual systems — see the services before you hire."
			},
			{
				name: "theme-color",
				content: "#0c0b0a"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Outfit:wght@300;400;500;600&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$4 = () => import("../_app-C-HEWeUs.mjs");
var Route$4 = createFileRoute("/_app")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("../_app-CMqsw7sw.mjs");
var Route$3 = createFileRoute("/_app/")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./contact-SiWH80Yg.mjs");
var Route$2 = createFileRoute("/_app/contact")({
	validateSearch: (search) => {
		return isServiceSlug(search.service) ? { service: search.service } : {};
	},
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./services-4lJXK1Zv.mjs");
var Route$1 = createFileRoute("/_app/services")({
	validateSearch: (search) => {
		return isServiceSlug(search.focus) ? { focus: search.focus } : {};
	},
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./work-DNR_LlcO.mjs");
var Route = createFileRoute("/_app/work")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var AppRoute = Route$4.update({
	id: "/_app",
	getParentRoute: () => Route$5
});
var AppIndexRoute = Route$3.update({
	id: "/",
	path: "/",
	getParentRoute: () => AppRoute
});
var AppRouteChildren = {
	AppContactRoute: Route$2.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => AppRoute
	}),
	AppServicesRoute: Route$1.update({
		id: "/services",
		path: "/services",
		getParentRoute: () => AppRoute
	}),
	AppWorkRoute: Route.update({
		id: "/work",
		path: "/work",
		getParentRoute: () => AppRoute
	}),
	AppIndexRoute
};
var rootRouteChildren = { AppRoute: AppRoute._addFileChildren(AppRouteChildren) };
var routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { isServiceSlug as a, serviceBySlug as c, disciplines as i, services as l, Route$1 as n, processSteps as o, Route$2 as r, projectShapes as s, router_exports as t, studies as u };
