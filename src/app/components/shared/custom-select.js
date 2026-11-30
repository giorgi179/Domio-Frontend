import { Component, ElementRef, EventEmitter, HostListener, Input, Output, inject, signal } from '@angular/core';
import * as i0 from "@angular/core";
const _forTrack0 = ($index, $item) => $item.value;
function CustomSelectComponent_Conditional_6_For_2_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵdomElementStart(0, "svg", 7);
    i0.ɵɵdomElement(1, "path", 8);
    i0.ɵɵdomElementEnd();
} }
function CustomSelectComponent_Conditional_6_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵdomElementStart(0, "button", 6);
    i0.ɵɵdomListener("mouseenter", function CustomSelectComponent_Conditional_6_For_2_Template_button_mouseenter_0_listener() { const ɵ$index_15_r2 = i0.ɵɵrestoreView(_r1).$index; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.activeIndex.set(ɵ$index_15_r2)); })("click", function CustomSelectComponent_Conditional_6_For_2_Template_button_click_0_listener() { const option_r4 = i0.ɵɵrestoreView(_r1).$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.selectOption(option_r4)); });
    i0.ɵɵdomElementStart(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵdomElementEnd();
    i0.ɵɵconditionalCreate(3, CustomSelectComponent_Conditional_6_For_2_Conditional_3_Template, 2, 0, "svg", 7);
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const option_r4 = ctx.$implicit;
    const ɵ$index_15_r2 = ctx.$index;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("is-active", ɵ$index_15_r2 === ctx_r2.activeIndex())("is-selected", option_r4.value === ctx_r2.value);
    i0.ɵɵattribute("id", ctx_r2.optionId(ɵ$index_15_r2))("aria-selected", option_r4.value === ctx_r2.value);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(option_r4.label);
    i0.ɵɵadvance();
    i0.ɵɵconditional(option_r4.value === ctx_r2.value ? 3 : -1);
} }
function CustomSelectComponent_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "div", 4);
    i0.ɵɵrepeaterCreate(1, CustomSelectComponent_Conditional_6_For_2_Template, 4, 8, "button", 5, _forTrack0);
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵdomProperty("id", ctx_r2.listId);
    i0.ɵɵattribute("aria-label", ctx_r2.ariaLabel);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r2.options);
} }
export class CustomSelectComponent {
    host = inject((ElementRef));
    open = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
    activeIndex = signal(-1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeIndex" }] : /* istanbul ignore next */ []));
    uniqueId = `custom-select-${Math.random().toString(36).slice(2, 9)}`;
    options = [];
    value = '';
    ariaLabel = '';
    name = '';
    invalid = null;
    disabled = false;
    valueChange = new EventEmitter();
    get listId() { return `${this.uniqueId}-list`; }
    get selectedLabel() {
        return this.options.find(option => option.value === this.value)?.label ?? this.options[0]?.label ?? '';
    }
    toggle() {
        if (this.disabled)
            return;
        this.open.update(current => !current);
        if (this.open())
            this.activeIndex.set(Math.max(0, this.options.findIndex(option => option.value === this.value)));
    }
    close() {
        this.open.set(false);
        this.activeIndex.set(-1);
    }
    selectOption(option) {
        this.value = option.value;
        this.valueChange.emit(option.value);
        this.close();
    }
    optionId(index) {
        return `${this.uniqueId}-option-${index}`;
    }
    onTriggerKeydown(event) {
        if (event.key === 'Escape') {
            event.preventDefault();
            this.close();
            return;
        }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            if (!this.open())
                this.open.set(true);
            const direction = event.key === 'ArrowDown' ? 1 : -1;
            const next = this.activeIndex() + direction;
            this.activeIndex.set(Math.min(this.options.length - 1, Math.max(0, next)));
            return;
        }
        if ((event.key === 'Enter' || event.key === ' ') && this.open()) {
            event.preventDefault();
            const index = this.activeIndex();
            if (index >= 0 && this.options[index])
                this.selectOption(this.options[index]);
        }
    }
    closeWithEscape() {
        this.close();
    }
    closeOnOutsideClick(event) {
        if (!this.host.nativeElement.contains(event.target))
            this.close();
    }
    static ɵfac = function CustomSelectComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CustomSelectComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CustomSelectComponent, selectors: [["app-custom-select"]], hostVars: 3, hostBindings: function CustomSelectComponent_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("keydown.escape", function CustomSelectComponent_keydown_escape_HostBindingHandler() { return ctx.closeWithEscape(); }, i0.ɵɵresolveDocument)("click", function CustomSelectComponent_click_HostBindingHandler($event) { return ctx.closeOnOutsideClick($event); }, i0.ɵɵresolveDocument);
        } if (rf & 2) {
            i0.ɵɵattribute("name", ctx.name)("aria-invalid", ctx.invalid)("tabindex", 0);
        } }, inputs: { options: "options", value: "value", ariaLabel: "ariaLabel", name: "name", invalid: "invalid", disabled: "disabled" }, outputs: { valueChange: "valueChange" }, decls: 7, vars: 13, consts: [[1, "custom-select"], ["type", "button", "role", "combobox", "aria-haspopup", "listbox", 1, "custom-select-trigger", 3, "click", "keydown", "disabled"], ["viewBox", "0 0 16 16", "aria-hidden", "true", "focusable", "false"], ["d", "m4 6 4 4 4-4"], ["role", "listbox", 1, "custom-select-menu", 3, "id"], ["type", "button", "role", "option", 1, "custom-select-option", 3, "is-active", "is-selected"], ["type", "button", "role", "option", 1, "custom-select-option", 3, "mouseenter", "click"], ["viewBox", "0 0 20 20", "aria-hidden", "true", "focusable", "false"], ["d", "m4.5 10 3.6 3.6 7.4-7.4"]], template: function CustomSelectComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "div", 0)(1, "button", 1);
            i0.ɵɵdomListener("click", function CustomSelectComponent_Template_button_click_1_listener() { return ctx.toggle(); })("keydown", function CustomSelectComponent_Template_button_keydown_1_listener($event) { return ctx.onTriggerKeydown($event); });
            i0.ɵɵdomElementStart(2, "span");
            i0.ɵɵtext(3);
            i0.ɵɵdomElementEnd();
            i0.ɵɵnamespaceSVG();
            i0.ɵɵdomElementStart(4, "svg", 2);
            i0.ɵɵdomElement(5, "path", 3);
            i0.ɵɵdomElementEnd()();
            i0.ɵɵconditionalCreate(6, CustomSelectComponent_Conditional_6_Template, 3, 2, "div", 4);
            i0.ɵɵdomElementEnd();
        } if (rf & 2) {
            i0.ɵɵclassProp("is-open", ctx.open())("is-disabled", ctx.disabled);
            i0.ɵɵadvance();
            i0.ɵɵdomProperty("disabled", ctx.disabled);
            i0.ɵɵattribute("aria-label", ctx.ariaLabel)("name", ctx.name)("aria-invalid", ctx.invalid)("aria-expanded", ctx.open())("aria-controls", ctx.listId)("aria-disabled", ctx.disabled);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.selectedLabel);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.open() ? 6 : -1);
        } }, styles: ["[_nghost-%COMP%] { display: block; min-width: 0; }\n    .custom-select[_ngcontent-%COMP%] { position: relative; min-width: 0; }\n    .custom-select-trigger[_ngcontent-%COMP%] {\n      display: flex;\n      width: 100%;\n      min-height: 44px;\n      align-items: center;\n      justify-content: space-between;\n      gap: 10px;\n      padding: 9px 11px;\n      color: #17362a;\n      background: #fff;\n      border: 1px solid #d2e1d4;\n      border-radius: 10px;\n      font: inherit;\n      font-size: .88rem;\n      font-weight: 700;\n      text-align: left;\n      cursor: pointer;\n      transition: border-color 150ms ease, box-shadow 150ms ease, background 150ms ease;\n    }\n    .custom-select-trigger[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n    .custom-select-trigger[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { width: 15px; height: 15px; flex: 0 0 auto; stroke: #3c8b49; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; transition: transform 160ms ease; }\n    .is-open[_ngcontent-%COMP%]   .custom-select-trigger[_ngcontent-%COMP%] { border-color: #3c8b49; box-shadow: 0 0 0 3px rgb(60 139 73 / 12%); }\n    .is-open[_ngcontent-%COMP%]   .custom-select-trigger[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { transform: rotate(180deg); }\n    .custom-select-trigger[_ngcontent-%COMP%]:focus-visible { outline: 3px solid #86c995; outline-offset: 2px; }\n    .custom-select-trigger[_ngcontent-%COMP%]:disabled { cursor: not-allowed; opacity: .58; }\n    .custom-select-menu[_ngcontent-%COMP%] {\n      position: absolute;\n      top: calc(100% + 7px);\n      right: 0;\n      z-index: 60;\n      display: grid;\n      gap: 3px;\n      width: max(100%, 13rem);\n      max-height: 18rem;\n      padding: 6px;\n      overflow-y: auto;\n      background: linear-gradient(180deg, #fff, #fbfdfb);\n      border: 1px solid #cfe0d2;\n      border-top: 3px solid #3c8b49;\n      border-radius: 10px 10px 13px 13px;\n      box-shadow: 0 16px 34px rgb(35 85 48 / 18%);\n      animation: _ngcontent-%COMP%_option-enter 140ms ease both;\n    }\n    .custom-select-option[_ngcontent-%COMP%] {\n      display: grid;\n      grid-template-columns: minmax(0, 1fr) 18px;\n      align-items: center;\n      gap: 8px;\n      width: 100%;\n      min-height: 42px;\n      padding: 8px 9px;\n      color: #4b6168;\n      background: transparent;\n      border: 0;\n      border-radius: 7px;\n      font: inherit;\n      font-size: .86rem;\n      text-align: left;\n      cursor: pointer;\n    }\n    .custom-select-option[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { min-width: 0; overflow-wrap: anywhere; }\n    .custom-select-option[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { width: 18px; height: 18px; stroke: #3c8b49; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }\n    .custom-select-option[_ngcontent-%COMP%]:hover, \n   .custom-select-option.is-active[_ngcontent-%COMP%], \n   .custom-select-option.is-selected[_ngcontent-%COMP%] { color: #276d3b; background: #eaf5e9; }\n    .custom-select-option.is-selected[_ngcontent-%COMP%] { font-weight: 800; }\n    @keyframes _ngcontent-%COMP%_option-enter { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }\n    @media (max-width: 380px) {\n      .custom-select-menu[_ngcontent-%COMP%] { position: fixed; right: 8px; left: 8px; width: auto; max-height: calc(100dvh - 120px); }\n    }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CustomSelectComponent, [{
        type: Component,
        args: [{ selector: 'app-custom-select', standalone: true, host: {
                    '[attr.name]': 'name',
                    '[attr.aria-invalid]': 'invalid',
                    '[attr.tabindex]': '0'
                }, template: `
    <div class="custom-select" [class.is-open]="open()" [class.is-disabled]="disabled">
      <button
        type="button"
        class="custom-select-trigger"
        role="combobox"
        aria-haspopup="listbox"
        [attr.aria-label]="ariaLabel"
        [attr.name]="name"
        [attr.aria-invalid]="invalid"
        [attr.aria-expanded]="open()"
        [attr.aria-controls]="listId"
        [attr.aria-disabled]="disabled"
        [disabled]="disabled"
        (click)="toggle()"
        (keydown)="onTriggerKeydown($event)"
      >
        <span>{{ selectedLabel }}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>

      @if (open()) {
        <div
          [id]="listId"
          class="custom-select-menu"
          role="listbox"
          [attr.aria-label]="ariaLabel"
        >
          @for (option of options; track option.value; let index = $index) {
            <button
              type="button"
              class="custom-select-option"
              role="option"
              [attr.id]="optionId(index)"
              [attr.aria-selected]="option.value === value"
              [class.is-active]="index === activeIndex()"
              [class.is-selected]="option.value === value"
              (mouseenter)="activeIndex.set(index)"
              (click)="selectOption(option)"
            >
              <span>{{ option.label }}</span>
              @if (option.value === value) {
                <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                  <path d="m4.5 10 3.6 3.6 7.4-7.4" />
                </svg>
              }
            </button>
          }
        </div>
      }
    </div>
  `, styles: ["\n    :host { display: block; min-width: 0; }\n    .custom-select { position: relative; min-width: 0; }\n    .custom-select-trigger {\n      display: flex;\n      width: 100%;\n      min-height: 44px;\n      align-items: center;\n      justify-content: space-between;\n      gap: 10px;\n      padding: 9px 11px;\n      color: #17362a;\n      background: #fff;\n      border: 1px solid #d2e1d4;\n      border-radius: 10px;\n      font: inherit;\n      font-size: .88rem;\n      font-weight: 700;\n      text-align: left;\n      cursor: pointer;\n      transition: border-color 150ms ease, box-shadow 150ms ease, background 150ms ease;\n    }\n    .custom-select-trigger span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n    .custom-select-trigger svg { width: 15px; height: 15px; flex: 0 0 auto; stroke: #3c8b49; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; transition: transform 160ms ease; }\n    .is-open .custom-select-trigger { border-color: #3c8b49; box-shadow: 0 0 0 3px rgb(60 139 73 / 12%); }\n    .is-open .custom-select-trigger svg { transform: rotate(180deg); }\n    .custom-select-trigger:focus-visible { outline: 3px solid #86c995; outline-offset: 2px; }\n    .custom-select-trigger:disabled { cursor: not-allowed; opacity: .58; }\n    .custom-select-menu {\n      position: absolute;\n      top: calc(100% + 7px);\n      right: 0;\n      z-index: 60;\n      display: grid;\n      gap: 3px;\n      width: max(100%, 13rem);\n      max-height: 18rem;\n      padding: 6px;\n      overflow-y: auto;\n      background: linear-gradient(180deg, #fff, #fbfdfb);\n      border: 1px solid #cfe0d2;\n      border-top: 3px solid #3c8b49;\n      border-radius: 10px 10px 13px 13px;\n      box-shadow: 0 16px 34px rgb(35 85 48 / 18%);\n      animation: option-enter 140ms ease both;\n    }\n    .custom-select-option {\n      display: grid;\n      grid-template-columns: minmax(0, 1fr) 18px;\n      align-items: center;\n      gap: 8px;\n      width: 100%;\n      min-height: 42px;\n      padding: 8px 9px;\n      color: #4b6168;\n      background: transparent;\n      border: 0;\n      border-radius: 7px;\n      font: inherit;\n      font-size: .86rem;\n      text-align: left;\n      cursor: pointer;\n    }\n    .custom-select-option span { min-width: 0; overflow-wrap: anywhere; }\n    .custom-select-option svg { width: 18px; height: 18px; stroke: #3c8b49; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }\n    .custom-select-option:hover,\n    .custom-select-option.is-active,\n    .custom-select-option.is-selected { color: #276d3b; background: #eaf5e9; }\n    .custom-select-option.is-selected { font-weight: 800; }\n    @keyframes option-enter { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }\n    @media (max-width: 380px) {\n      .custom-select-menu { position: fixed; right: 8px; left: 8px; width: auto; max-height: calc(100dvh - 120px); }\n    }\n  "] }]
    }], null, { options: [{
            type: Input
        }], value: [{
            type: Input
        }], ariaLabel: [{
            type: Input
        }], name: [{
            type: Input
        }], invalid: [{
            type: Input
        }], disabled: [{
            type: Input
        }], valueChange: [{
            type: Output
        }], closeWithEscape: [{
            type: HostListener,
            args: ['document:keydown.escape']
        }], closeOnOutsideClick: [{
            type: HostListener,
            args: ['document:click', ['$event']]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CustomSelectComponent, { className: "CustomSelectComponent", filePath: "src/app/components/shared/custom-select.ts", lineNumber: 145 }); })();
