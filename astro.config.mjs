import { defineConfig } from 'astro/config';
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import icon from "astro-icon";
import lit from "@astrojs/lit";

// https://astro.build/config
export default defineConfig({
  site: 'https://chenjiyong-2026.github.io/', // 部署域名，用于生成 sitemap 与 canonical URL（部署后可改为真实域名）
  sitemap: true, // Generate sitemap (set to "false" to disable)
  integrations: [
    sitemap({
      // 排除无需收录的页面（表单成功页、兼容跳转页），与 robots.txt 保持一致
      filter: (page) => !page.includes('contact-thank-you') && page !== 'https://chenjiyong-2026.github.io/contact/',
    }),
    mdx(),
    lit(),
    icon(),
  ], // Add renderers to the config
});