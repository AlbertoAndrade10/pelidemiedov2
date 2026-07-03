import { c as createComponent } from './astro-component_D23GKii7.mjs';
import 'piccolore';
import { J as maybeRenderHead, ab as addAttribute, bn as unescapeHTML, _ as renderTemplate } from './params-and-props_fOCiUHPB.mjs';
import { r as renderComponent } from './entrypoint_D5O5OQPv.mjs';
import 'clsx';
import { r as renderScript } from './script_BhL8chqw.mjs';
import { marked } from 'marked';
import { $ as $$MainLayout } from './MainLayout_CpGv-xNj.mjs';
import { a as getPosts } from './post-service_bgH89ZUS.mjs';

const $$Post = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Post;
  const { post } = Astro2.props;
  function proxyImageUrl(url) {
    return url.replace(/https?:\/\/[^/]+\/storage\/v1\/object\/public\//, "/api/images/");
  }
  const renderer = {
    image({ href, title, text }) {
      const src = proxyImageUrl(href);
      return title ? `<img src="${src}" alt="${text}" title="${title}">` : `<img src="${src}" alt="${text}">`;
    }
  };
  marked.use({ renderer });
  function renderMarkdown(md) {
    const result = marked.parse(md, { async: false, breaks: true });
    const html = typeof result === "string" ? result : result.toString();
    const unwrapped = html.replace(
      /<p(?: [^>]*)?>((?:\s*(?:<img[^>]*?>|<br\s*\/?>)\s*)+)<\/p>/g,
      (match, inner) => inner.replace(/<br\s*\/?>/g, "")
    );
    return unwrapped.replace(
      /(<img[^>]*?>(?:\s*<img[^>]*?>)*)/g,
      (match) => `<div class="image-row">${match}</div>
`
    );
  }
  return renderTemplate`${maybeRenderHead()}<div class="post-card"${addAttribute(`post-${post.slug}`, "id")}> <div class="post-title"> <h2>${post.title}</h2> </div> <div class="post-body">${unescapeHTML(renderMarkdown(post.content))}</div> </div> ${renderScript($$result, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/Posts/Post.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/Posts/Post.astro", void 0);

const $$TrackerPost = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$TrackerPost;
  const { posts } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="tracker-container"> <button class="tracker-toggle tracker-toggle-trigger" id="tracker-toggle-internal" aria-label="Toggle post list"> <span class="tracker-label-desktop">2026</span> <span class="tracker-label-mobile">posts</span> <span class="tracker-arrow">▼</span> </button> <div class="tracker-dropdown" id="tracker-dropdown"> <!-- Mobile year toggle header --> <div class="tracker-year-header"> <button class="tracker-year-btn" id="tracker-year-btn"> <span>2026</span> <span class="tracker-arrow">▼</span> </button> </div> <!-- Year content (collapsible on mobile) --> <div class="tracker-year-content open" id="tracker-year-content"> <ul class="tracker-list" id="tracker-list"> ${posts.length > 0 ? posts.map((post) => renderTemplate`<li${addAttribute(`post-${post.slug}`, "data-target")}>${post.title}</li>`) : renderTemplate`<li class="tracker-empty">Sin noticias</li>`} </ul> </div> </div> </div> ${renderScript($$result, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/Posts/TrackerPost.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/Posts/TrackerPost.astro", void 0);

const fantasmita = new Proxy({"src":"/_astro/Fantasmita.BD14ueGP.webp","width":2000,"height":2000,"format":"webp"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/alber/Desktop/pelidemiedo-v2/src/assets/images/ghost/Fantasmita.webp";
							}
							
							return target[name];
						}
					});

const $$Ghost = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="ghost-card"> <div class="ghost-inner"> <img${addAttribute(fantasmita.src, "src")} alt="Fantasmita" class="ghost-image"> </div> </div>`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/Posts/Ghost.astro", void 0);

const $$PostContent = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$PostContent;
  const { posts } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="principalDiv"> <div class="principalDiv-inner"> <div class="posts-section"> ${posts.length > 0 ? posts.map((post) => renderTemplate`${renderComponent($$result, "Post", $$Post, { "post": post })}`) : renderTemplate`<p>No hay noticias disponibles</p>`} </div> <div class="sidebar-section"> ${renderComponent($$result, "TrackerPost", $$TrackerPost, { "posts": posts })} ${renderComponent($$result, "Ghost", $$Ghost, {})} </div> </div> </div>`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/Posts/PostContent.astro", void 0);

const $$Noticias = createComponent(async ($$result, $$props, $$slots) => {
  const SUPABASE_ANON_KEY = "sb_publishable_jE1u33zPlyFmJrCiTtkxHg_VgSuRY0J";
  let posts = [];
  let error = "";
  try {
    posts = await getPosts(SUPABASE_ANON_KEY);
  } catch (e) {
    error = e.message;
  }
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Noticias" }, { "default": async ($$result2) => renderTemplate`  ${error && renderTemplate`${maybeRenderHead()}<div style="background: rgba(239,68,68,0.15); color: #f87171; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem;"> ${error} </div>`}${renderComponent($$result2, "PostContent", $$PostContent, { "posts": posts })} `, "pink-bar-start": async ($$result2) => renderTemplate`<button class="tracker-pink-toggle tracker-toggle-trigger" id="tracker-pink-toggle"> <span class="tracker-label-mobile">posts</span> <span class="tracker-arrow">▼</span> </button>` })}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/noticias.astro", void 0);
const $$file = "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/noticias.astro";
const $$url = "/noticias";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Noticias,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
