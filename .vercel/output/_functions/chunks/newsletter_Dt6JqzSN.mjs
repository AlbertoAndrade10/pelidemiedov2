import { c as createComponent } from './astro-component_D23GKii7.mjs';
import 'piccolore';
import { J as maybeRenderHead, ab as addAttribute, _ as renderTemplate } from './params-and-props_fOCiUHPB.mjs';
import { r as renderComponent } from './entrypoint_D5O5OQPv.mjs';
import 'clsx';
import { r as renderScript } from './script_BhL8chqw.mjs';
/* empty css                 */
import { $ as $$MainLayout } from './MainLayout_CpGv-xNj.mjs';

const background = new Proxy({"src":"/_astro/Fondo_Newsletter2.Gh3xUiUp.webp","width":1920,"height":1080,"format":"webp"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/alber/Desktop/pelidemiedo-v2/src/assets/images/backgrounds/Fondo_Newsletter2.webp";
							}
							
							return target[name];
						}
					});

const $$NewsLetter = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="principalDiv"${addAttribute(`background-image: url(${background.src});`, "style")}> <div id="mlb2-37346798" class="ml-form-embedContainer ml-subscribe-form ml-subscribe-form-37346798"> <div class="ml-form-align-center"> <div class="ml-form-embedWrapper embedForm"> <div class="ml-form-embedBody ml-form-embedBodyDefault row-form"> <div class="ml-form-embedContent"> <h4>¡NO TE PIERDAS NADA!</h4> <p>Apúntate al Newsletter para enterarte de las novedades de <strong>PELIDEMIEDO</strong></p> </div> <form class="ml-block-form" action="https://assets.mailerlite.com/jsonp/2124629/forms/179785083213842086/subscribe" data-code="" method="post" target="_blank"> <div class="ml-form-formContent"> <div class="ml-form-fieldRow ml-last-item"> <div class="ml-field-group ml-field-email ml-validate-email ml-validate-required"> <input aria-label="email" aria-required="true" type="email" class="form-control" name="fields[email]" placeholder="Email" autocomplete="email"> </div> </div> </div> <div class="ml-form-checkboxRow ml-validate-required"> <label class="checkbox"> <input type="checkbox"> <div class="label-description"> <p>Acepto recibir mensajes y noticias.</p> </div> </label> </div> <input type="hidden" name="ml-submit" value="1"> <div class="ml-form-embedSubmit"> <button type="submit" class="primary">¡SUSCRÍBETE!</button> <button disabled="disabled" style="display: none;" type="button" class="loading"> <div class="ml-form-embedSubmitLoad"></div> <span class="sr-only">Loading...</span> </button> </div> <input type="hidden" name="anticsrf" value="true"> </form> </div> <div class="ml-form-successBody row-success" style="display: none"> <div class="ml-form-successContent"> <h4>¡Gracias!</h4> <p>Revisa tu correo electrónico para confirmar</p> </div> </div> </div> </div> </div> </div> ${renderScript($$result, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/NewsLetter.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/NewsLetter.astro", void 0);

const $$Newsletter = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Newsletter" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "NewsLetter", $$NewsLetter, {})} ` })}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/newsletter.astro", void 0);

const $$file = "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/newsletter.astro";
const $$url = "/newsletter";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Newsletter,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
