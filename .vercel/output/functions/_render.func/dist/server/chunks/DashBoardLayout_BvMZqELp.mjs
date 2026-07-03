import { c as createComponent } from './astro-component_D23GKii7.mjs';
import 'piccolore';
import { bp as renderHead, bq as renderSlot, _ as renderTemplate } from './params-and-props_fOCiUHPB.mjs';
import 'clsx';
/* empty css                 */

const $$DashBoardLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$DashBoardLayout;
  const { title } = Astro2.props;
  return renderTemplate`<html lang="es"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><title>${title ?? "Pelidemiedo"}</title>${renderHead()}</head> <body> ${renderSlot($$result, $$slots["default"])} </body></html>`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/layouts/DashBoardLayout.astro", void 0);

export { $$DashBoardLayout as $ };
