import { Store } from "../../core/Store.js"

export const AtributosModule = {
  id: "atributos",

  init() {
    Store.set("atributos", {
      forca: 0,
      agilidade: 0,
      intelecto: 0
    })
  },

  render() {
    const card = document.createElement("div")
    card.className = "card"

    card.innerHTML = `
      <h2>Atributos</h2>

      <label>Força</label>
      <input type="number" id="forca">

      <label>Agilidade</label>
      <input type="number" id="agilidade">

      <label>Intelecto</label>
      <input type="number" id="intelecto">
    `

    card.querySelectorAll("input").forEach(input => {
      input.addEventListener("input", e => {
        const attrs = Store.get("atributos")
        attrs[e.target.id] = Number(e.target.value)
        Store.set("atributos", attrs)
      })
    })

    return card
  }
}
