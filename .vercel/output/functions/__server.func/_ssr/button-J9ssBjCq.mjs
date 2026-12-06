import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { r as cn } from "./site-frame-FTopwCTY.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/button-J9ssBjCq.js
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = cva("inline-flex min-h-11 items-center justify-center gap-2 px-5 text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal disabled:pointer-events-none disabled:opacity-50", {
	variants: { variant: {
		signal: "bg-signal text-ink hover:bg-ink hover:text-paper",
		ink: "bg-ink text-paper hover:bg-signal hover:text-ink",
		line: "bg-transparent text-ink ring-1 ring-ink hover:bg-ink hover:text-paper",
		quiet: "bg-transparent text-ink hover:bg-line"
	} },
	defaultVariants: { variant: "signal" }
});
function Button({ className, variant, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({ variant }), className),
		...props
	});
}
//#endregion
export { Button as t };
