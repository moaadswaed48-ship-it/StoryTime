// The pre-render step imports the server half of the build (BUILD_DIR/server/index.js), and that file imports React,
// React Router, three.js and the other packages by name. Node looks for them in a node_modules folder next to the file
// or above it. Inside the project that is the project's own node_modules; a BUILD_DIR outside the project (a private
// copy in a temp folder) has none, so every page was rendered as "Internal Server Error" (12 Dec 2026).
// linkPackagesFor() makes the packages reachable from any BUILD_DIR, before the build starts.
import { existsSync, lstatSync, mkdirSync, rmSync, symlinkSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'

const PROJECT = resolve(import.meta.dirname, '..')

/** True when `react` can be found from inside `dir` (as the pre-render step will look for it). */
export function packagesReachableFrom(dir: string): boolean {
  try {
    createRequire(join(resolve(dir), 'server', 'index.js')).resolve('react')
    return true
  } catch {
    return false
  }
}

/** Links the project's node_modules into `buildDir` when the packages cannot be found from there. Returns what it did. */
export function linkPackagesFor(buildDir: string, project = PROJECT): 'reachable' | 'linked' {
  const dir = resolve(project, buildDir)
  if (packagesReachableFrom(dir)) return 'reachable'
  mkdirSync(dir, { recursive: true })
  const link = join(dir, 'node_modules')
  // A broken link left by an earlier run is replaced; anything else in the way is a real folder and is kept.
  if (existsSync(link) && !isLink(link)) throw new Error(`BUILD_DIR ${dir} holds a node_modules folder without React in it: remove it or choose another BUILD_DIR.`)
  if (isLink(link)) rmSync(link)
  symlinkSync(join(project, 'node_modules'), link, 'junction')
  if (!packagesReachableFrom(dir)) throw new Error(`BUILD_DIR ${dir}: the project's packages (React) cannot be found from there. Run npm install first.`)
  return 'linked'
}

function isLink(p: string): boolean {
  try {
    return lstatSync(p).isSymbolicLink()
  } catch {
    return false
  }
}
