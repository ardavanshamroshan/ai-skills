import type { DefaultTheme } from 'vitepress'
import catalog from '../scripts/catalog.json'
const repo = 'https://github.com/ardavanshamroshan/ai-skills'
const featuredSkills = [
  'laravel-quality',
  'fastapi-quality',
  'persian-rtl-ui',
  'find-docs',
  'deslop',
  'unslop',
  'grill-me',
  'grill-with-docs',
  'handoff',
  'code-review',
  'playwright-cli',
  'penetration-testing-with-strix',
  'skillui',
  'ui-ux-pro-max',
  'domain-modeling',
  'setup-matt-pocock-skills',
  'grilling',
]

function skillItems(prefix: '' | '/fa'): DefaultTheme.SidebarItem[] {
  return featuredSkills.map((name) => ({
    text: name,
    link: `${prefix}/skills/${name}`,
  }))
}

function categorySkillItems(
  category: string,
  prefix: '' | '/fa',
): DefaultTheme.SidebarItem[] {
  const names = (catalog.categories as Record<string, string[]>)[category] ?? []
  return names.map((name) => ({
    text: name,
    link: `${prefix}/skills/${name}`,
  }))
}

const enSidebar: DefaultTheme.Sidebar = [
  {
    text: 'Start',
    collapsed: false,
    items: [
      { text: 'Home', link: '/' },
      { text: 'Getting started', link: '/getting-started' },
      { text: 'Catalog', link: '/catalog' },
    ],
  },
  {
    text: 'Workflows',
    collapsed: false,
    items: [
      { text: 'UI pipeline', link: '/workflows/ui-pipeline' },
      { text: 'Planning & grilling', link: '/workflows/planning' },
      { text: 'Review & cleanup', link: '/workflows/review' },
      { text: 'Research & docs', link: '/workflows/research' },
    ],
  },
  {
    text: 'Featured skills',
    collapsed: false,
    items: skillItems(''),
  },
  {
    text: 'All skills by group',
    collapsed: true,
    items: Object.keys(catalog.categories).map((cat) => ({
      text: cat,
      collapsed: true,
      items: categorySkillItems(cat, ''),
    })),
  },
  {
    text: 'Rules',
    collapsed: true,
    items: [
      { text: 'context7', link: '/rules/context7' },
      { text: 'graphify', link: '/rules/graphify' },
      { text: 'graphify-first-mode', link: '/rules/graphify-first-mode' },
      { text: 'caveman', link: '/rules/caveman' },
      { text: 'farsi-rtl-responses', link: '/rules/farsi-rtl-responses' },
    ],
  },
  {
    text: 'Plugins',
    collapsed: true,
    items: [
      { text: 'Overview', link: '/plugins/' },
      { text: 'Postman', link: '/plugins/postman' },
      { text: 'MongoDB', link: '/plugins/mongodb' },
      { text: 'Supabase', link: '/plugins/supabase' },
    ],
  },
]

const faSidebar: DefaultTheme.Sidebar = [
  {
    text: 'شروع',
    collapsed: false,
    items: [
      { text: 'خانه', link: '/fa/' },
      { text: 'شروع کار', link: '/fa/getting-started' },
      { text: 'کاتالوگ', link: '/fa/catalog' },
    ],
  },
  {
    text: 'گردش‌کارها',
    collapsed: false,
    items: [
      { text: 'پایپ‌لاین UI', link: '/fa/workflows/ui-pipeline' },
      { text: 'برنامه‌ریزی و grilling', link: '/fa/workflows/planning' },
      { text: 'بازبینی و پاکسازی', link: '/fa/workflows/review' },
      { text: 'تحقیق و مستندات', link: '/fa/workflows/research' },
    ],
  },
  {
    text: 'مهارت‌های اصلی',
    collapsed: false,
    items: skillItems('/fa'),
  },
  {
    text: 'همه مهارت‌ها',
    collapsed: true,
    items: Object.keys(catalog.categories).map((cat) => ({
      text: cat,
      collapsed: true,
      items: categorySkillItems(cat, '/fa'),
    })),
  },
  {
    text: 'قوانین',
    collapsed: true,
    items: [
      { text: 'context7', link: '/fa/rules/context7' },
      { text: 'graphify', link: '/fa/rules/graphify' },
      { text: 'graphify-first-mode', link: '/fa/rules/graphify-first-mode' },
      { text: 'caveman', link: '/fa/rules/caveman' },
      { text: 'farsi-rtl-responses', link: '/fa/rules/farsi-rtl-responses' },
    ],
  },
  {
    text: 'پلاگین‌ها',
    collapsed: true,
    items: [
      { text: 'نمای کلی', link: '/fa/plugins/' },
      { text: 'Postman', link: '/fa/plugins/postman' },
      { text: 'MongoDB', link: '/fa/plugins/mongodb' },
      { text: 'Supabase', link: '/fa/plugins/supabase' },
    ],
  },
]

const enNav: DefaultTheme.NavItem[] = [
  { text: 'Docs', link: '/getting-started' },
  { text: 'Catalog', link: '/catalog' },
  { text: 'Workflows', link: '/workflows/ui-pipeline' },
  { text: 'GitHub', link: repo },
]

const faNav: DefaultTheme.NavItem[] = [
  { text: 'مستندات', link: '/fa/getting-started' },
  { text: 'کاتالوگ', link: '/fa/catalog' },
  { text: 'گردش‌کار', link: '/fa/workflows/ui-pipeline' },
  { text: 'GitHub', link: repo },
]

export default {
  title: 'AI Skills', description: 'AI Skills Handbook by Ardavan Shamroshan. Choose a skill, install it in Codex or Cursor and check its results.',
  sidebar: enSidebar, nav: enNav,
  fa: { title: 'مهارت‌های AI', description: 'راهنمای انتخاب و نصب مهارت‌های کدکس و کرسر، همراه با نمونه‌درخواست و روش بررسی نتیجه', sidebar: faSidebar, nav: faNav }
}
