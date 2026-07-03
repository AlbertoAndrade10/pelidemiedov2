import { c as createComponent } from './astro-component_D23GKii7.mjs';
import 'piccolore';
import { J as maybeRenderHead, _ as renderTemplate } from './params-and-props_fOCiUHPB.mjs';
import { r as renderComponent } from './entrypoint_D5O5OQPv.mjs';
import { $ as $$DashBoardLayout } from './DashBoardLayout_BvMZqELp.mjs';
import 'clsx';
import { r as renderScript } from './script_BhL8chqw.mjs';

const $$DashboardLoginForm = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="login-card"> <div class="login-header"> <h1 class="login-title">PELIDEMIEDO</h1> </div> <form class="login-form" id="loginForm"> <div class="login-field"> <label for="email" class="dashboard-label">Email</label> <input type="email" id="email" name="email" class="dashboard-input" placeholder="correo@gmail.com" required> </div> <div class="login-field"> <label for="password" class="dashboard-label">Contraseña</label> <input type="password" id="password" name="password" class="dashboard-input" placeholder="••••••••" required> </div> <div class="login-error" id="loginError">
Credenciales incorrectas. Intenta de nuevo.
</div> <button type="submit" class="dashboard-btn-primary login-btn">
Iniciar Sesión
</button> </form> </div> ${renderScript($$result, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/DashboardLoginForm.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/components/DashboardLoginForm.astro", void 0);

const $$AdminLoginDash = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "DashBoardLayout", $$DashBoardLayout, { "title": "Admin Login" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="dashboard-container"> <div class="dashboard-center"> ${renderComponent($$result2, "DashboardLoginForm", $$DashboardLoginForm, {})} </div> </div> ` })}`;
}, "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/admin-login-dash.astro", void 0);

const $$file = "C:/Users/alber/Desktop/pelidemiedo-v2/src/pages/admin-login-dash.astro";
const $$url = "/admin-login-dash";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$AdminLoginDash,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
