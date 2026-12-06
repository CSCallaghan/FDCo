import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Eyebrow } from "./site-frame-FTopwCTY.mjs";
import { t as Button } from "./button-J9ssBjCq.mjs";
import { a as isServiceSlug, l as services, r as Route$2, s as projectShapes } from "./router-ZBveI_F_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-SiWH80Yg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var empty = {
	name: "",
	email: "",
	company: "",
	service: "",
	shape: projectShapes[4],
	timing: "",
	message: ""
};
function ContactPage() {
	const { service } = Route$2.useSearch();
	const [fields, setFields] = (0, import_react.useState)({
		...empty,
		service: service ?? ""
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	const [brief, setBrief] = (0, import_react.useState)(null);
	const [copied, setCopied] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!service) return;
		setFields((current) => ({
			...current,
			service
		}));
	}, [service]);
	function update(key, value) {
		setFields((current) => ({
			...current,
			[key]: value
		}));
	}
	function onSubmit(event) {
		event.preventDefault();
		const next = {};
		if (fields.name.trim().length < 2) next.name = "Add your name.";
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = "Use an email you actually check.";
		if (!fields.service) next.service = "Pick the service that is closest.";
		if (fields.message.trim().length < 12) next.message = "A sentence or two is enough — what should a customer understand?";
		setErrors(next);
		if (Object.keys(next).length > 0) return;
		const serviceName = services.find((item) => item.slug === fields.service)?.name ?? fields.service;
		const lines = [
			"Project brief — First Design & Co.",
			`Name: ${fields.name.trim()}`,
			`Email: ${fields.email.trim()}`,
			fields.company.trim() ? `Company: ${fields.company.trim()}` : null,
			`Service: ${serviceName}`,
			`Shape: ${fields.shape}`,
			fields.timing.trim() ? `Timing: ${fields.timing.trim()}` : null,
			"",
			fields.message.trim()
		].filter((line) => line !== null);
		setBrief(lines.join("\n"));
		setCopied(false);
	}
	async function copyBrief() {
		if (!brief) return;
		try {
			await navigator.clipboard.writeText(brief);
			setCopied(true);
		} catch {
			setCopied(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "wrap grid gap-12 py-14 lg:grid-cols-12 lg:py-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lg:col-span-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "Start a project" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-5xl sm:text-6xl",
					children: "Write the brief."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-lg text-muted",
					children: "This stays on your device. Nothing is sent to a server. When it looks right, copy it and send it the way you already reach the studio."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
					className: "mt-8 space-y-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-signal tabular-nums",
								children: "01"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Name the service and the rough shape of the job." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-signal tabular-nums",
								children: "02"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Say what a new customer should understand immediately." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-signal tabular-nums",
								children: "03"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy the brief. A reply can cover timing and the next step." })]
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "lg:col-span-7",
			children: brief ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border border-line bg-cream p-6 sm:p-8",
				role: "status",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-3xl",
						children: "Brief ready."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "Copy this and send it. It is not stored, and it has not been emailed for you."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						readOnly: true,
						value: brief,
						rows: 12,
						className: "mt-6 w-full border border-line bg-paper p-4 text-sm text-ink",
						"aria-label": "Your project brief"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							onClick: copyBrief,
							children: copied ? "Copied" : "Copy brief"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "line",
							onClick: () => {
								setBrief(null);
								setCopied(false);
							},
							children: "Edit"
						})]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit,
				className: "grid gap-5 border border-line bg-cream p-6 sm:p-8",
				noValidate: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Name",
						error: errors.name,
						htmlFor: "name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "name",
							name: "name",
							autoComplete: "name",
							value: fields.name,
							onChange: (event) => update("name", event.target.value),
							className: inputClass,
							required: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Email",
						error: errors.email,
						htmlFor: "email",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "email",
							name: "email",
							type: "email",
							autoComplete: "email",
							value: fields.email,
							onChange: (event) => update("email", event.target.value),
							className: inputClass,
							required: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Company",
						hint: "Optional",
						htmlFor: "company",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "company",
							name: "company",
							autoComplete: "organization",
							value: fields.company,
							onChange: (event) => update("company", event.target.value),
							className: inputClass
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Service",
						error: errors.service,
						htmlFor: "service",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							id: "service",
							name: "service",
							value: fields.service,
							onChange: (event) => update("service", isServiceSlug(event.target.value) ? event.target.value : ""),
							className: inputClass,
							required: true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Select a service"
							}), services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: service.slug,
								children: service.name
							}, service.slug))]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Project shape",
						htmlFor: "shape",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							id: "shape",
							name: "shape",
							value: fields.shape,
							onChange: (event) => update("shape", event.target.value),
							className: inputClass,
							children: projectShapes.map((shape) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: shape,
								children: shape
							}, shape))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Timing",
						hint: "Optional",
						htmlFor: "timing",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "timing",
							name: "timing",
							placeholder: "For example, before a June opening",
							value: fields.timing,
							onChange: (event) => update("timing", event.target.value),
							className: inputClass
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "What should people understand?",
						error: errors.message,
						htmlFor: "message",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "message",
							name: "message",
							rows: 5,
							value: fields.message,
							onChange: (event) => update("message", event.target.value),
							className: inputClass,
							required: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: "Prepare brief"
					}) })
				]
			})
		})]
	});
}
var inputClass = "mt-2 w-full min-h-11 border border-line bg-paper px-3 text-ink outline-none placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";
function Field({ label, hint, error, htmlFor, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-baseline justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor,
				className: "text-sm font-medium",
				children: label
			}), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-muted",
				children: hint
			}) : null]
		}),
		children,
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-signal",
			role: "alert",
			children: error
		}) : null
	] });
}
//#endregion
export { ContactPage as component };
