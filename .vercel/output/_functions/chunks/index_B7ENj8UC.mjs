import { c as createComponent } from './astro-component_D23GKii7.mjs';
import 'piccolore';
import { _ as renderTemplate, J as maybeRenderHead } from './params-and-props_fOCiUHPB.mjs';
import { r as renderComponent } from './entrypoint_D5O5OQPv.mjs';
import { r as renderScript } from './script_BhL8chqw.mjs';
import { $ as $$MainLayout, a as $$Icon } from './MainLayout_CpGv-xNj.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Inicio", "data-astro-cid-j7pv25f6": true }, { "default": ($$result2) => renderTemplate`${maybeRenderHead()}<div class="relative w-full h-full" data-astro-cid-j7pv25f6><video id="bgVideo" src="/videos/Buitres.mp4" autoplay muted loop class="absolute inset-0 w-full h-full object-cover cursor-pointer rounded-b-xl" data-astro-cid-j7pv25f6></video><button id="muteBtn" class="absolute bottom-4 right-4 z-10 rounded-full bg-black/60 p-3 text-white backdrop-blur-sm transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80" data-astro-cid-j7pv25f6><span id="muteIconOn" data-astro-cid-j7pv25f6>${renderComponent($$result2, "Icon", $$Icon, { "name": "lucide:volume-2", "class": "size-5", "data-astro-cid-j7pv25f6": true })}</span><span id="muteIconOff" class="hidden" data-astro-cid-j7pv25f6>${renderComponent($$result2, "Icon", $$Icon, { "name": "lucide:volume-x", "class": "size-5", "data-astro-cid-j7pv25f6": true })}</span></button></div>` })}${renderScript($$result, "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/index.astro", void 0);

const $$file = "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
