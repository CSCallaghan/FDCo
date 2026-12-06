import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as cn, t as Eyebrow } from "./site-frame-FTopwCTY.mjs";
import { c as serviceBySlug, i as disciplines, u as studies } from "./router-ZBveI_F_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/work-DNR_LlcO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function WorkPage() {
	const [filter, setFilter] = (0, import_react.useState)("All");
	const visible = (0, import_react.useMemo)(() => filter === "All" ? studies : studies.filter((study) => study.discipline === filter), [filter]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "wrap py-14 lg:py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "Work" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 max-w-3xl text-5xl sm:text-6xl",
				children: "Studies in identity, sites, and print."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 max-w-xl text-lg text-muted",
				children: "These are original directions from the studio, made to show range and judgment. They are not presented as client work."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex flex-wrap gap-2",
				role: "group",
				"aria-label": "Filter studies",
				children: disciplines.map((item) => {
					const selected = item === filter;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": selected,
						onClick: () => setFilter(item),
						className: cn("min-h-11 px-4 text-sm", selected ? "bg-ink text-paper" : "text-muted ring-1 ring-line hover:text-ink"),
						children: item
					}, item);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-14",
				children: visible.map((study) => {
					const service = serviceBySlug(study.service);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						id: study.slug,
						className: "grid items-center gap-8 lg:grid-cols-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: study.image,
							alt: study.alt,
							width: 1600,
							height: 1200,
							className: "frame-study w-full object-cover lg:col-span-7"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs tracking-widest text-signal uppercase",
									children: study.discipline
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 text-4xl",
									children: study.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-muted",
									children: study.summary
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-sm",
									children: study.approach
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/services",
									search: { focus: service.slug },
									className: "mt-6 inline-flex min-h-11 items-center text-sm underline decoration-line underline-offset-4 hover:decoration-signal",
									children: ["Related service: ", service.name]
								})
							]
						})]
					}, study.slug);
				})
			})
		]
	});
}
//#endregion
export { WorkPage as component };
