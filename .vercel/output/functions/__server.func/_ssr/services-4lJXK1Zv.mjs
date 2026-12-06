import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as cn, t as Eyebrow } from "./site-frame-FTopwCTY.mjs";
import { t as Button } from "./button-J9ssBjCq.mjs";
import { c as serviceBySlug, l as services, n as Route$1 } from "./router-ZBveI_F_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/services-4lJXK1Zv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ServicesPage() {
	const { focus } = Route$1.useSearch();
	const [slug, setSlug] = (0, import_react.useState)(focus ?? "branding");
	(0, import_react.useEffect)(() => {
		if (focus) setSlug(focus);
	}, [focus]);
	const current = serviceBySlug(slug);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "wrap py-14 lg:py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "Services" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 max-w-3xl text-5xl sm:text-6xl",
				children: "Choose the work. See what you get."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 max-w-xl text-lg text-muted",
				children: "Four practices. Most projects use one or two. Open a service for the deliverables, the timing, and who it is for."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 grid gap-12 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5",
					role: "tablist",
					"aria-label": "Service list",
					children: [services.map((service) => {
						const selected = service.slug === current.slug;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							id: `service-tab-${service.slug}`,
							"aria-selected": selected,
							"aria-controls": "service-detail",
							onClick: () => setSlug(service.slug),
							className: cn("flex w-full min-h-16 items-center justify-between gap-4 border-t border-line text-left", selected ? "text-ink" : "text-muted hover:text-ink"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mr-3 text-xs tabular-nums text-signal",
								children: service.index
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-2xl sm:text-3xl",
								children: service.name
							})] })
						}, service.slug);
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-line" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					id: "service-detail",
					role: "tabpanel",
					"aria-labelledby": `service-tab-${current.slug}`,
					className: "border border-line bg-cream p-6 sm:p-8 lg:col-span-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-widest text-signal uppercase",
							children: current.index
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 text-4xl",
							children: current.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-lg",
							children: current.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-8 grid gap-6 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs tracking-widest text-muted uppercase",
								children: "Good fit"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-2 text-sm",
								children: current.audience
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs tracking-widest text-muted uppercase",
								children: "Timing"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-2 text-sm",
								children: current.timeline
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-8 text-xl",
							children: "What’s included"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-3",
							children: current.includes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-2 size-1.5 shrink-0 bg-signal",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
							}, item))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-8 text-sm text-muted",
							children: current.handoff
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/contact",
									search: { service: current.slug },
									children: ["Start with ", current.name.toLowerCase()]
								})
							})
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { ServicesPage as component };
