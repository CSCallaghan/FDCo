import { i as __toESM } from "./_runtime.mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { r as cn, t as Eyebrow } from "./_ssr/site-frame-FTopwCTY.mjs";
import { t as Button } from "./_ssr/button-J9ssBjCq.mjs";
import { l as services, o as processSteps, u as studies } from "./_ssr/router-ZBveI_F_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app-CMqsw7sw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "wrap grid items-end gap-12 py-16 lg:grid-cols-12 lg:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "Graphic design studio" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 max-w-xl text-5xl sm:text-6xl lg:text-7xl",
						children: "We design the first impression."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-md text-lg text-muted",
						children: "Branding, websites, and print for businesses that need to look as clear as they are. Based in Norristown. Open for new work."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/services",
								children: "See the services"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "line",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								children: "Start a project"
							})
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "lg:col-span-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/studio-desk.jpg",
					alt: "A studio desk with cream paper, a closed black notebook, a red color chip, and a ruler.",
					width: 1600,
					height: 1067,
					className: "frame-wide w-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
					className: "mt-3 flex justify-between text-xs tracking-wide text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Studio desk" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Norristown, PA" })]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceIndex, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-line py-16 lg:py-24",
			"aria-labelledby": "process-title",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "How a project moves" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "process-title",
						className: "mt-3 max-w-lg text-4xl sm:text-5xl",
						children: "Four steps. No mystery deck."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4",
						children: processSteps.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "bg-cream p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-signal tabular-nums",
									children: step.index
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-8 text-2xl",
									children: step.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm text-muted",
									children: step.body
								})
							]
						}, step.index))
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-line py-16 lg:py-24",
			"aria-labelledby": "work-title",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "Selected studies" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "work-title",
							className: "mt-3 text-4xl sm:text-5xl",
							children: "Directions, not stock templates."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/work",
							className: "text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-signal",
							children: "All studies"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-xl text-muted",
						children: "Original studio directions, shown so you can see how a mark, a page, or a package gets decided. These are not claimed client jobs."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 grid gap-10 md:grid-cols-2",
						children: studies.slice(0, 2).map((study) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/work",
							hash: study.slug,
							className: "group block",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: study.image,
									alt: study.alt,
									width: 1600,
									height: 1200,
									className: "frame-study w-full object-cover"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex items-baseline justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-2xl group-hover:text-signal",
										children: study.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs tracking-widest text-muted uppercase",
										children: study.discipline
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted",
									children: study.summary
								})
							]
						}, study.slug))
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap grid gap-8 py-16 lg:grid-cols-12 lg:py-24",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "New work" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 max-w-xl text-4xl sm:text-5xl",
							children: "Tell us what the business needs to look like."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-md text-muted",
							children: "A short brief is enough. Name the service, the deadline you actually have, and what a new customer should understand in the first ten seconds."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-end lg:col-span-5 lg:justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "signal",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							children: "Write a brief"
						})
					})
				})]
			})
		})
	] });
}
function ServiceIndex() {
	const [active, setActive] = (0, import_react.useState)(services[0].slug);
	const current = services.find((service) => service.slug === active) ?? services[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-t border-line bg-cream py-16 lg:py-24",
		"aria-labelledby": "services-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "Services" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "services-title",
					className: "mt-3 max-w-xl text-4xl sm:text-5xl",
					children: "What the studio actually does."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 grid gap-10 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-6",
						role: "tablist",
						"aria-label": "Services",
						children: services.map((service) => {
							const selected = service.slug === current.slug;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "tab",
								id: `tab-${service.slug}`,
								"aria-selected": selected,
								"aria-controls": "service-panel",
								onClick: () => setActive(service.slug),
								className: cn("flex w-full min-h-16 items-baseline justify-between gap-4 border-t border-line py-4 text-left", selected ? "text-ink" : "text-muted hover:text-ink"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-3xl sm:text-4xl",
									children: service.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs tabular-nums",
									children: service.index
								})]
							}, service.slug);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						id: "service-panel",
						role: "tabpanel",
						"aria-labelledby": `tab-${current.slug}`,
						className: "lg:col-span-5 lg:col-start-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-3xl",
								children: current.summary
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-muted",
								children: current.audience
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-sm text-muted",
								children: current.timeline
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "ink",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/services",
										search: { focus: current.slug },
										children: "What’s included"
									})
								})
							})
						]
					})]
				})
			]
		})
	});
}
//#endregion
export { Home as component };
