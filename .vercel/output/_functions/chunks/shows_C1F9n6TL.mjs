import { c as createComponent } from './astro-component_D23GKii7.mjs';
import 'piccolore';
import { _ as renderTemplate, J as maybeRenderHead } from './params-and-props_fOCiUHPB.mjs';
import { r as renderComponent } from './entrypoint_D5O5OQPv.mjs';
import { $ as $$MainLayout } from './MainLayout_CpGv-xNj.mjs';
import 'clsx';
/* empty css                 */

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Shows$1 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(['<script charset="utf-8" src="https://widgetv3.bandsintown.com/main.min.js"><\/script> ', '<a class="bit-widget-initializer" data-artist-name="id_15640124" data-background-color="rgba(69,6,46,1)" data-separator-color="rgba(245,112,187,1)" data-text-color="rgba(246,248,255,1)" data-button-label-capitalization="uppercase" data-venue-capitalization="uppercase" data-display-local-dates="false" data-local-dates-position="tab" data-display-past-dates="true" data-display-details="false" data-display-lineup="false" data-display-start-time="true" data-social-share-icon="true" data-display-limit="all" data-date-format="MMM. DD YYYY" data-date-orientation="vertical" data-date-border-color="rgba(42,0,255,1)" data-date-border-width="0px" data-date-capitalization="capitalize" data-date-border-radius="10px" data-event-ticket-cta-size="small" data-event-ticket-text="Entradas" data-event-ticket-icon="true" data-event-ticket-cta-text-color="rgba(246,248,255,1)" data-event-ticket-cta-bg-color="rgba(245,112,187,1)" data-event-ticket-cta-border-color="rgba(246,248,255,1)" data-event-ticket-cta-border-width="2px" data-event-ticket-cta-border-radius="3px" data-sold-out-button-background-color="rgba(20,3,1,1)" data-sold-out-button-border-color="rgba(246,248,255,1)" data-sold-out-button-clickable="false" data-event-rsvp-position="left" data-event-rsvp-cta-size="small" data-event-rsvp-only-show-icon="false" data-event-rsvp-text="Notifícame" data-event-rsvp-icon="false" data-event-rsvp-cta-text-color="rgba(246,248,255,1)" data-event-rsvp-cta-bg-color="rgba(69,6,46,1)" data-event-rsvp-cta-border-color="rgba(246,248,255,1)" data-follow-section-position="top" data-follow-section-alignment="center" data-follow-section-header-text="¡¡Entérate de los próximos eventos y lanzamientos de PELIDEMIEDO!!" data-follow-section-cta-text="¡Sígueme o vete!" data-follow-section-cta-icon="true" data-follow-section-cta-text-color="rgba(20,3,1,1)" data-follow-section-cta-bg-color="rgba(246,248,255,1)" data-play-my-city-position="bottom" data-play-my-city-header-text="¿Quieres más PELIDEMIEDO?" data-play-my-city-cta-text="¡VEN A MI CIUDAD!" data-play-my-city-cta-text-color="rgba(20,3,1,1)" data-play-my-city-cta-bg-color="rgba(246,248,255,1)" data-language="es" data-app-id="036a8126c6b8de18b0afacaa948aa542" data-bit-logo-position="hidden" data-bit-logo-color="rgba(246,248,255,1)"></a>'])), maybeRenderHead());
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/Shows.astro", void 0);

const $$Shows = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Shows" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Show", $$Shows$1, {})} ` })}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/shows.astro", void 0);

const $$file = "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/shows.astro";
const $$url = "/shows";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Shows,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
