import { c as createComponent } from './astro-component_D23GKii7.mjs';
import 'piccolore';
import { _ as renderTemplate } from './params-and-props_fOCiUHPB.mjs';
import { r as renderComponent } from './entrypoint_D5O5OQPv.mjs';
import { $ as $$MusicContentLayout, a as $$TemplateDittoCustom } from './TemplateDittoCustom_CwBtZEiR.mjs';
import { c as centerBuitres } from './DiscoBuitres_DLYYmk1V.mjs';

const $$Buitres = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "MusicContentLayout", $$MusicContentLayout, { "title": "Buitres" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "TemplateDittoCustom", $$TemplateDittoCustom, { "title": "BUITRES", "urlImg": centerBuitres.src, "logoImg": "/ditto-logo.svg", "links": {
    spotify: "https://open.spotify.com/intl-es/track/2NMTa8NaolZzb5wqznq3CK?si=a199d5db37bd4aa4",
    appleMusic: "https://music.apple.com/us/artist/pelidemiedo/1885963169",
    bandcamp: "https://pelidemiedo.bandcamp.com/track/buitres",
    youtube: "https://youtu.be/v9sxoDS-C0c?si=aKUJnrt5uT1rVlbL",
    deezer: "https://link.deezer.com/s/33IYQBEx4zfUsjpb9rNzk",
    tidal: "https://tidal.com/album/538235971/u",
    amazonMusic: "https://music.amazon.com/tracks/B0H6XZHNW2?marketplaceId=ATVPDKIKX0DER&musicTerritory=US&ref=dm_sh_y3Bu4NCbYA1YpQkwms4ncDocY",
    youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_n2L4HaBZoUjan6fJySsRPbpuZhvoi1K3c&si=J1RwxYVDi533SdUv"
  } })} ` })}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/musica/buitres.astro", void 0);

const $$file = "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/musica/buitres.astro";
const $$url = "/musica/buitres";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Buitres,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
