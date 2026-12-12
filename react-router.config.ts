import type { Config } from '@react-router/dev/config'
import { linkPackagesFor } from './scripts/build-dir.ts'
import { basePath } from './site.config.ts'
import { prerenderPaths } from './src/seo/paths.ts'

/** BUILD_DIR (optional) builds somewhere other than ./build, e.g. a private copy for audits while others rebuild.
 *  The pre-render step runs the server half of the build from BUILD_DIR/server and imports React, React Router and
 *  three.js from there; outside the project no node_modules folder is above it, so every page failed with "Internal
 *  Server Error" (12 Dec 2026). linkPackagesFor() puts a link to the project's node_modules inside BUILD_DIR first. */
const buildDirectory = process.env.BUILD_DIR || 'build'
linkPackagesFor(buildDirectory)

/**
 * Static output only: no runtime server. Public pages are pre-rendered per language; everything else
 * (the signed-in app under /:lang/app/*) is served by the SPA fallback and rendered in the browser.
 */
export default {
  appDirectory: 'src',
  buildDirectory,
  ssr: false,
  basename: basePath,
  prerender: prerenderPaths(),
} satisfies Config
