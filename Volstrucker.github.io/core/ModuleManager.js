export const ModuleManager = {
  modules: [],

  register(module) {
    this.modules.push(module)
  },

  init() {
    this.modules.forEach(m => m.init?.())
  },

  render(root) {
    this.modules.forEach(m => {
      const el = m.render()
      root.appendChild(el)
    })
  }
}
