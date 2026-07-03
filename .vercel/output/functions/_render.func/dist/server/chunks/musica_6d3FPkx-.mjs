import { c as createComponent } from './astro-component_D23GKii7.mjs';
import 'piccolore';
import { bn as unescapeHTML, J as maybeRenderHead, ab as addAttribute, _ as renderTemplate } from './params-and-props_fOCiUHPB.mjs';
import { r as renderComponent } from './entrypoint_D5O5OQPv.mjs';
import { r as renderScript } from './script_BhL8chqw.mjs';
import { $ as $$MainLayout } from './MainLayout_CpGv-xNj.mjs';
import 'clsx';
import { c as centerBuitres } from './DiscoBuitres_DLYYmk1V.mjs';
import { c as centerClub27 } from './Single27_DYYNwBNp.mjs';

const $$PlantillaMusic = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$PlantillaMusic;
  const {
    backgroundImage,
    centerImage,
    topText,
    bottomText,
    waveText = "",
    urlSingle,
    gifs = [],
    mainRotate,
    centerImageSize,
    waveTextSize,
    bottomTextSize,
    leftText = "",
    rightText = "",
    leftTextSize,
    rightTextSize,
    leftTextRotate,
    rightTextRotate
  } = Astro2.props;
  const uid = Math.random().toString(36).slice(2, 8);
  const waveChars = waveText.split("").map((ch) => ch === " " ? " " : ch);
  const rotateStyle = mainRotate !== void 0 ? `transform: rotate(${mainRotate}deg)` : "";
  const positionClasses = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0",
    "bottom-left": "bottom-0 left-0",
    "bottom-right": "bottom-0 right-0"
  };
  const bp = { sm: 640, md: 768, lg: 1024, xl: 1280, "2xl": 1536 };
  function resolveSize(raw, fallback) {
    if (raw == null) return { base: fallback };
    return typeof raw === "number" ? { base: raw } : raw;
  }
  function genCSS(sel, s, prop = "width") {
    const rules = [];
    let prevHidden = false;
    const breakpoints = [
      ["base", null],
      ["sm", bp.sm],
      ["md", bp.md],
      ["lg", bp.lg],
      ["xl", bp.xl],
      ["2xl", bp["2xl"]]
    ];
    for (const [key, minWidth] of breakpoints) {
      const value = s[key];
      if (value === void 0) continue;
      const mq = minWidth !== null ? `@media (min-width: ${minWidth}px) { ` : "";
      const close = minWidth !== null ? ` }` : "";
      if (value === "hidden") {
        rules.push(`${mq}${sel} { opacity: 0; }${close}`);
        prevHidden = true;
      } else {
        const reset = prevHidden ? `opacity: 1; ` : "";
        rules.push(`${mq}${sel} { ${reset}${prop}: ${value}px; }${close}`);
        prevHidden = false;
      }
    }
    return rules.join("\n");
  }
  const resolvedSizes = gifs.map((g) => resolveSize(g.size, 150));
  const resolvedOffsets = gifs.map((g) => resolveSize(g.offset, 32));
  const gifStyles = gifs.map((gif, i) => {
    const s = resolvedSizes[i];
    return genCSS(`.gif-${uid}-${i}`, s, "width");
  }).join("\n");
  const gifOffsetStyles = gifs.map((gif, i) => {
    const o = resolvedOffsets[i];
    return genCSS(`.gif-container-${uid}-${i}`, o, "padding");
  }).join("\n");
  const centerImgSize = resolveSize(centerImageSize, 240);
  const centerImgCSS = genCSS(`.center-img-${uid}`, centerImgSize, "max-height");
  const waveTxtSize = resolveSize(waveTextSize, 36);
  const waveTxtCSS = genCSS(`span.wave-char-${uid}`, waveTxtSize, "font-size");
  const bottomTxtSize = resolveSize(bottomTextSize, 36);
  const bottomTxtCSS = genCSS(`.bottom-text-${uid}`, bottomTxtSize, "font-size");
  const leftTxtSize = resolveSize(leftTextSize, 28);
  const leftTxtCSS = genCSS(`.left-text-${uid}`, leftTxtSize, "font-size");
  const rightTxtSize = resolveSize(rightTextSize, 28);
  const rightTxtCSS = genCSS(`.right-text-${uid}`, rightTxtSize, "font-size");
  const allStyles = [gifStyles, gifOffsetStyles, centerImgCSS, waveTxtCSS, bottomTxtCSS, leftTxtCSS, rightTxtCSS].join(
    "\n"
  );
  return renderTemplate`<style>${unescapeHTML(allStyles)}</style>${maybeRenderHead()}<div class="w-full h-full relative"> <div class="absolute inset-0 bg-cover bg-center bg-no-repeat"${addAttribute({ backgroundImage: `url(${backgroundImage.src})` }, "style")}></div> ${gifs.map((gif, i) => {
    const gifRotateStyle = gif.rotate ? `transform: rotate(${gif.rotate}deg)` : "";
    return renderTemplate`<div${addAttribute(`gif-container-${uid}-${i} absolute pointer-events-none flex items-center justify-center ${positionClasses[gif.position]}`, "class")}> <img${addAttribute(gif.src.src, "src")} alt=""${addAttribute(`gif-${uid}-${i}`, "class")}${addAttribute(gifRotateStyle, "style")}> </div>`;
  })} <div class="absolute inset-0 grid grid-cols-[1fr_auto_1fr] items-center px-4"> <div class="justify-self-end"> ${leftText && renderTemplate`<p${addAttribute(`left-text-${uid} neonText`, "class")}${addAttribute(leftTextRotate !== void 0 ? `transform: rotate(${leftTextRotate}deg)` : "", "style")}>${leftText}</p>`} </div> <div class="flex flex-col items-center justify-center gap-4"> <h1 class="waveText"> ${waveChars.map((ch) => renderTemplate`<span${addAttribute(`wave-char-${uid}`, "class")}>${unescapeHTML(ch)}</span>`)} </h1> ${urlSingle ? renderTemplate`<a${addAttribute(urlSingle, "href")} target="_blank" rel="noopener noreferrer"> <img${addAttribute(centerImage.src, "src")} alt=""${addAttribute(`plantilla-center-image center-img-${uid} w-auto object-contain`, "class")}${addAttribute(rotateStyle, "style")}> </a>` : renderTemplate`<img${addAttribute(centerImage.src, "src")} alt=""${addAttribute(`plantilla-center-image center-img-${uid} w-auto object-contain`, "class")}${addAttribute(rotateStyle, "style")}>`} <p${addAttribute(`neonText bottom-text-${uid}`, "class")}>${bottomText}</p> </div> <div class="justify-self-start"> ${rightText && renderTemplate`<p${addAttribute(`right-text-${uid} neonText`, "class")}${addAttribute(rightTextRotate !== void 0 ? `transform: rotate(${rightTextRotate}deg)` : "", "style")}>${rightText}</p>`} </div> </div> </div>`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/shared/PlantillaMusic.astro", void 0);

const gifAerobic = new Proxy({"src":"/_astro/Aerobic.4WgL_bQT.gif","width":380,"height":285,"format":"gif"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/alber/Desktop/pelidemiedo-v2/src/assets/images/musiccontent/buitres/Aerobic.gif";
							}
							
							return target[name];
						}
					});

const gifTele = new Proxy({"src":"/_astro/Tele.BqfBb4XW.gif","width":500,"height":351,"format":"gif"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/alber/Desktop/pelidemiedo-v2/src/assets/images/musiccontent/buitres/Tele.gif";
							}
							
							return target[name];
						}
					});

const gifElmo = new Proxy({"src":"/_astro/ElmoBailarin.DgpQlKh-.gif","width":258,"height":268,"format":"gif"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/alber/Desktop/pelidemiedo-v2/src/assets/images/musiccontent/buitres/ElmoBailarin.gif";
							}
							
							return target[name];
						}
					});

const gifDumbo = new Proxy({"src":"/_astro/BuitresDumbo.BpsuuKGP.gif","width":360,"height":309,"format":"gif"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/alber/Desktop/pelidemiedo-v2/src/assets/images/musiccontent/buitres/BuitresDumbo.gif";
							}
							
							return target[name];
						}
					});

const gifGuitarra = new Proxy({"src":"/_astro/guitarra_rock_on.BYnlPl1N.gif","width":379,"height":218,"format":"gif"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/alber/Desktop/pelidemiedo-v2/src/assets/images/musiccontent/club27/guitarra_rock_on.gif";
							}
							
							return target[name];
						}
					});

const gifGuitarGirl = new Proxy({"src":"/_astro/guitar_girl.DSZ9hAu2.gif","width":99,"height":99,"format":"gif"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/alber/Desktop/pelidemiedo-v2/src/assets/images/musiccontent/club27/guitar_girl.gif";
							}
							
							return target[name];
						}
					});

const gifGato = new Proxy({"src":"/_astro/gato.Bz0Aia0p.gif","width":1920,"height":1080,"format":"gif"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/alber/Desktop/pelidemiedo-v2/src/assets/images/musiccontent/club27/gato.gif";
							}
							
							return target[name];
						}
					});

const bgClub27 = new Proxy({"src":"/_astro/background_video_music_content.DCcLQsXK.gif","width":692,"height":388,"format":"gif"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/alber/Desktop/pelidemiedo-v2/src/assets/images/musiccontent/background_video_music_content.gif";
							}
							
							return target[name];
						}
					});

const bgBuitres = new Proxy({"src":"/_astro/background_buitres.Jf71378z.gif","width":692,"height":388,"format":"gif"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/alber/Desktop/pelidemiedo-v2/src/assets/images/musiccontent/buitres/background_buitres.gif";
							}
							
							return target[name];
						}
					});

const $$Musica = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Música", "data-astro-cid-4hb6g546": true }, { "default": ($$result2) => renderTemplate`${maybeRenderHead()}<div class="music-sections relative w-full h-full overflow-y-auto" data-astro-cid-4hb6g546><div class="sticky top-0 w-full overflow-hidden" style="height: 100%" data-astro-cid-4hb6g546><div class="plantilla-section absolute inset-0" data-astro-cid-4hb6g546>${renderComponent($$result2, "PlantillaMusic", $$PlantillaMusic, { "backgroundImage": bgBuitres, "centerImage": centerBuitres, "topText": "SEGUNDO SINGLE!!123", "waveText": "SEGUNDO SINGLE!!123", "bottomText": "BUITRES", "centerImageSize": { base: 180, md: 240, lg: 300 }, "waveTextSize": { base: 24, sm: 30, md: 36, lg: 48 }, "bottomTextSize": { base: 20, md: 28, lg: 36 }, "leftText": "¡NO DESCUARTICEIS MI TIEMPO!", "leftTextSize": { base: 20, md: 28, lg: 36 }, "rightText": "¡VUELO INCLUSO CONTRA EL VIENTO!", "rightTextSize": { base: 20, md: 28, lg: 36 }, "leftTextRotate": -15, "rightTextRotate": 15, "urlSingle": "/musica/buitres", "mainRotate": 5, "gifs": [
    {
      src: gifAerobic,
      position: "bottom-left",
      size: {
        base: "hidden",
        sm: "hidden",
        md: "hidden",
        lg: 150,
        xl: 170,
        "2xl": 170
      },
      rotate: 0
    },
    {
      src: gifTele,
      position: "top-left",
      size: {
        base: "hidden",
        sm: "hidden",
        md: "hidden",
        lg: 150,
        xl: 170,
        "2xl": 170
      },
      rotate: -15
    },
    {
      src: gifElmo,
      position: "bottom-right",
      size: {
        base: "hidden",
        sm: "hidden",
        md: "hidden",
        lg: 150,
        xl: 170,
        "2xl": 170
      },
      rotate: 15
    },
    {
      src: gifDumbo,
      position: "top-right",
      size: {
        base: "hidden",
        sm: "hidden",
        md: "hidden",
        lg: 150,
        xl: 170,
        "2xl": 170
      },
      rotate: 0
    }
  ], "data-astro-cid-4hb6g546": true })}</div><div class="plantilla-section absolute inset-0" data-astro-cid-4hb6g546>${renderComponent($$result2, "PlantillaMusic", $$PlantillaMusic, { "backgroundImage": bgClub27, "centerImage": centerClub27, "topText": "PRIMER SINGLE!!1", "waveText": "PRIMER SINGLE!!1", "bottomText": "CLUB DE LOS 27", "centerImageSize": { base: 180, md: 240, lg: 300 }, "waveTextSize": { base: 24, sm: 30, md: 36, lg: 48 }, "bottomTextSize": { base: 20, md: 28, lg: 36 }, "urlSingle": "/musica/club-de-los-27", "mainRotate": 0, "gifs": [
    {
      src: gifGuitarra,
      position: "top-left",
      size: {
        base: "hidden",
        sm: "hidden",
        md: "hidden",
        lg: 110,
        xl: 170,
        "2xl": 170
      }
    },
    {
      src: gifGuitarGirl,
      position: "bottom-left",
      size: {
        base: "hidden",
        sm: "hidden",
        md: "hidden",
        lg: 110,
        xl: 170,
        "2xl": 170
      }
    },
    {
      src: gifGato,
      position: "bottom-right",
      size: {
        base: "hidden",
        sm: "hidden",
        md: "hidden",
        lg: 180,
        xl: 200,
        "2xl": 200
      }
    }
  ], "data-astro-cid-4hb6g546": true })}</div></div><div style="height: 100%" data-astro-cid-4hb6g546></div></div>` })}${renderScript($$result, "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/musica.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/musica.astro", void 0);

const $$file = "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/musica.astro";
const $$url = "/musica";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Musica,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
