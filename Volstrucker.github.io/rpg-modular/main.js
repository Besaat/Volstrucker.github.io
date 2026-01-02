import { startApp } from "./core/App.js"
import { ModuleManager } from "./core/ModuleManager.js"
import { AtributosModule } from "./modules/atributos/module.js"

ModuleManager.register(AtributosModule)

startApp()

window.salvarFicha = () => {
  localStorage.setItem(
    "ficha",
    JSON.stringify(Store.data)
  )
}

window.carregarFicha = () => {
  const data = localStorage.getItem("ficha")
  if (data) Store.data = JSON.parse(data)
}
