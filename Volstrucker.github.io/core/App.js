import { ModuleManager } from "./ModuleManager.js"

export function startApp() {
  const root = document.getElementById("app")
  ModuleManager.init()
  ModuleManager.render(root)
}
