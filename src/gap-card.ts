import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { loadHaForm } from "./helpers";
class GapCard extends HTMLElement {
  height: number;
  size: number;

  setConfig(config) {
    this.height = config.height ?? 50;
    this.size = config.size ?? Math.ceil(this.height / 50);
    this.style.cssText = `
      display: block;
      height: ${this.height}px;
    `;
  }

  getCardSize() {
    return this.size;
  }

  static getConfigElement() {
    return document.createElement("gap-card-editor");
  }
  static getStubConfig() {
    return {};
  }
}

customElements.define("gap-card", GapCard);
(window as any).customCards = (window as any).customCards || [];
(window as any).customCards.push({
  type: "gap-card",
  name: "Gap Card",
  preview: false,
  description: "Add a customizable gap in the layout.",
});

const GAP_CARD_SCHEMA = [
  {
    name: "height",
    selector: { number: { min: 0, mode: "box", unit_of_measurement: "px" } },
  },
  { name: "size", selector: { number: { min: 0, mode: "box" } } },
];

class GapCardEditor extends LitElement {
  @property() hass;
  @property() _config;

  setConfig(config) {
    this._config = config;
  }

  firstUpdated() {
    loadHaForm();
  }

  _computeLabel(schema) {
    return schema.name === "height" ? "Height" : "Layout size";
  }

  _computeHelper(schema) {
    return schema.name === "height"
      ? "Default: 50"
      : "Height the layout counts with, in units of about 50 px. Default: height / 50";
  }

  _valueChanged(ev) {
    ev.stopPropagation();
    const config = { ...ev.detail.value };
    for (const key of ["height", "size"]) {
      if (config[key] === undefined || config[key] === "") delete config[key];
    }
    this._config = config;
    this.dispatchEvent(
      new CustomEvent("config-changed", { detail: { config } })
    );
  }

  render() {
    if (!this.hass || !this._config) return html``;
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${GAP_CARD_SCHEMA}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }
}

customElements.define("gap-card-editor", GapCardEditor);
