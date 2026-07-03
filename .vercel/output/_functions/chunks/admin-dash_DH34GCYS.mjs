import { c as createComponent } from './astro-component_D23GKii7.mjs';
import 'piccolore';
import { J as maybeRenderHead, _ as renderTemplate, ab as addAttribute } from './params-and-props_fOCiUHPB.mjs';
import { r as renderComponent } from './entrypoint_D5O5OQPv.mjs';
import { $ as $$DashBoardLayout } from './DashBoardLayout_BvMZqELp.mjs';
import 'clsx';
import { r as renderScript } from './script_BhL8chqw.mjs';
import { g as getPost, a as getPosts } from './post-service_bgH89ZUS.mjs';
import { A as AUTH_COOKIE_NAME } from './constants_BklV5N-z.mjs';

const $$DashboardHeader = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<header class="dashboard-header"> <div class="dashboard-header-inner"> <div class="dashboard-header-left"> <span class="dashboard-header-logo">PELIDEMIEDO</span> <span class="dashboard-header-separator">|</span> <span class="dashboard-header-title">Panel de Administración</span> </div> <button class="dashboard-header-logout" id="logoutBtn">Cerrar Sesión</button> </div> </header> ${renderScript($$result, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/DashboardHeader.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/DashboardHeader.astro", void 0);

const $$DashboardPostList = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$DashboardPostList;
  const { posts } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="post-list-container"> <div class="post-list-header"> <h2 class="post-list-title">Todos los Posts</h2> <button class="post-list-create-btn" id="createPostBtn">
+ Crear Nuevo Post
</button> </div> <div class="post-list-table-wrapper"> <table class="post-list-table"> <thead> <tr> <th>Título</th> <th>Slug</th> <th>Estado</th> <th>Fecha</th> <th>Acciones</th> </tr> </thead> <tbody> ${posts.length === 0 && renderTemplate`<tr class="post-row post-row-empty"> <td colspan="5" class="post-empty-cell">No hay posts todavía. Crea el primero.</td> </tr>`} ${posts.map((p) => renderTemplate`<tr class="post-row"${addAttribute(p.id, "data-id")}> <td class="post-title-cell">${p.title}</td> <td class="post-slug-cell">${p.slug}</td> <td class="post-status-cell"${addAttribute(p.published, "data-published")}>${p.published ? "Publicado" : "Borrador"}</td> <td class="post-date-cell">${new Date(p.created_at).toLocaleDateString("es-ES")}</td> <td> <div class="post-actions"> <button class="dashboard-btn-secondary dashboard-btn-sm post-edit-btn">Editar</button> <button class="dashboard-btn-danger dashboard-btn-sm post-delete-btn">Eliminar</button> </div> </td> </tr>`)} </tbody> </table> </div> </div> ${renderScript($$result, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/DashboardPostList.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/DashboardPostList.astro", void 0);

const $$PostEditor = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$PostEditor;
  const { post } = Astro2.props;
  const postJson = post ? JSON.stringify(post) : "";
  return renderTemplate`${maybeRenderHead()}<div class="editor-page" id="editorPage"> <div class="editor-header"> <h2 class="editor-title">${post ? "Editar Post" : "Crear Nuevo Post"}</h2> <button class="dashboard-btn-secondary" id="editorCancel">Cancelar</button> </div> <form class="editor-form" id="editorForm"> <div class="editor-field"> <label for="editorTitle" class="dashboard-label">Título</label> <input type="text" id="editorTitle" class="dashboard-input" placeholder="Título del post"${addAttribute(post?.title ?? "", "value")} required> </div> <div class="editor-field"> <label for="editorSlug" class="dashboard-label">Slug</label> <input type="text" id="editorSlug" class="dashboard-input" placeholder="mi-slug-personalizado"${addAttribute(post?.slug ?? "", "value")} required> </div> <div class="editor-field"> <label class="dashboard-label">Contenido (Markdown)</label> <div id="editorContainer"></div> </div> <div class="editor-field editor-inline"> <label class="dashboard-label" for="editorPublished">Publicado</label> <input type="checkbox" id="editorPublished"${addAttribute(post?.published ?? false, "checked")}> </div> <div class="editor-actions"> <button type="submit" class="dashboard-btn-primary editor-save-btn" id="editorSave"> ${post ? "Actualizar" : "Publicar"} </button> </div> <div class="editor-error" id="editorError"></div> </form> </div> <div id="postData"${addAttribute(postJson, "data-post")}></div> ${renderScript($$result, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/PostEditor.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/PostEditor.astro", void 0);

const $$AdminDash = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$AdminDash;
  const token = Astro2.cookies.get(AUTH_COOKIE_NAME)?.value;
  const isNew = Astro2.url.searchParams.has("new");
  const editId = Astro2.url.searchParams.get("edit");
  let posts = [];
  let editingPost = null;
  let error = "";
  try {
    if (!token) throw new Error("No autorizado");
    if (editId) {
      editingPost = await getPost(token, Number(editId));
    } else if (!isNew) {
      posts = await getPosts(token);
    }
  } catch (e) {
    error = e.message;
  }
  return renderTemplate`${renderComponent($$result, "DashBoardLayout", $$DashBoardLayout, { "title": "Admin Posts" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="dashboard-container"> ${renderComponent($$result2, "DashboardHeader", $$DashboardHeader, {})} <main class="dashboard-main"> ${error && renderTemplate`<div class="dashboard-error" style="background: rgba(239,68,68,0.15); color: #f87171; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem;"> ${error} </div>`} ${isNew && renderTemplate`${renderComponent($$result2, "PostEditor", $$PostEditor, {})}`} ${editingPost && renderTemplate`${renderComponent($$result2, "PostEditor", $$PostEditor, { "post": editingPost })}`} ${!isNew && !editingPost && !error && renderTemplate`${renderComponent($$result2, "DashboardPostList", $$DashboardPostList, { "posts": posts })}`} </main> </div> ` })}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/admin-dash.astro", void 0);

const $$file = "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/admin-dash.astro";
const $$url = "/admin-dash";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$AdminDash,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
