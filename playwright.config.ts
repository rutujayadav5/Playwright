import { defineConfig } from "@playwright/test";
export default defineConfig({
  timeout: 30000,

  retries:1,
  reporter: 'html',

  use:{
    headless: false,
    screenshot: 'only-on-failure', 
  },

 });