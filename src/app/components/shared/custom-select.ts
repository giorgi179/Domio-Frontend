import { Component, ElementRef, EventEmitter, HostListener, Input, Output, inject, signal } from '@angular/core';

export interface CustomSelectOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-custom-select',
  standalone: true,
  template: `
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
        [attr.aria-activedescendant]="open() && activeIndex() >= 0 ? optionId(activeIndex()) : null"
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
            <div
              class="custom-select-option"
              role="option"
              tabindex="-1"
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
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    :host { display: block; min-width: 0; }
    .custom-select { position: relative; min-width: 0; }
    .custom-select-trigger {
      display: flex;
      width: 100%;
      min-height: 44px;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 9px 11px;
      color: #17362a;
      background: #fff;
      border: 1px solid #d2e1d4;
      border-radius: 10px;
      font: inherit;
      font-size: .88rem;
      font-weight: 700;
      text-align: left;
      cursor: pointer;
      transition: border-color 150ms ease, box-shadow 150ms ease, background 150ms ease;
    }
    .custom-select-trigger span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .custom-select-trigger svg { width: 15px; height: 15px; flex: 0 0 auto; stroke: #3c8b49; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; transition: transform 160ms ease; }
    .is-open .custom-select-trigger { border-color: #3c8b49; box-shadow: 0 0 0 3px rgb(60 139 73 / 12%); }
    .is-open .custom-select-trigger svg { transform: rotate(180deg); }
    .custom-select-trigger:focus-visible { outline: 3px solid #86c995; outline-offset: 2px; }
    .custom-select-trigger[aria-invalid='true'] {
      border-color: #b3402f;
      background: #fff8f6;
      box-shadow: 0 0 0 1px rgb(179 64 47 / 12%);
    }
    .custom-select-trigger:disabled { cursor: not-allowed; opacity: .58; }
    .custom-select-menu {
      position: absolute;
      top: calc(100% + 7px);
      right: 0;
      z-index: 60;
      display: grid;
      gap: 3px;
      width: max(100%, 13rem);
      max-height: 18rem;
      padding: 6px;
      overflow-y: auto;
      background: linear-gradient(180deg, #fff, #fbfdfb);
      border: 1px solid #cfe0d2;
      border-top: 3px solid #3c8b49;
      border-radius: 10px 10px 13px 13px;
      box-shadow: 0 16px 34px rgb(35 85 48 / 18%);
      animation: option-enter 140ms ease both;
    }
    .custom-select-option {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 18px;
      align-items: center;
      gap: 8px;
      width: 100%;
      min-height: 42px;
      padding: 8px 9px;
      color: #4b6168;
      background: transparent;
      border: 0;
      border-radius: 7px;
      font: inherit;
      font-size: .86rem;
      text-align: left;
      cursor: pointer;
    }
    .custom-select-option span { min-width: 0; overflow-wrap: anywhere; }
    .custom-select-option svg { width: 18px; height: 18px; stroke: #3c8b49; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .custom-select-option:hover,
    .custom-select-option.is-active,
    .custom-select-option.is-selected { color: #276d3b; background: #eaf5e9; }
    .custom-select-option.is-selected { font-weight: 800; }
    @keyframes option-enter { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }
    @media (max-width: 380px) {
      .custom-select-menu { position: fixed; right: 8px; left: 8px; width: auto; max-height: calc(100dvh - 120px); }
    }
  `]
})
export class CustomSelectComponent {
  private readonly host = inject(ElementRef<HTMLElement>);
  readonly open = signal(false);
  readonly activeIndex = signal(-1);
  private readonly uniqueId = `custom-select-${Math.random().toString(36).slice(2, 9)}`;

  @Input() options: CustomSelectOption[] = [];
  @Input() value = '';
  @Input() ariaLabel = '';
  @Input() name = '';
  @Input() invalid: string | null = null;
  @Input() disabled = false;
  @Output() valueChange = new EventEmitter<string>();

  get listId(): string { return `${this.uniqueId}-list`; }
  get selectedLabel(): string {
    return this.options.find(option => option.value === this.value)?.label ?? this.options[0]?.label ?? '';
  }

  toggle(): void {
    if (this.disabled) return;
    this.open.update(current => !current);
    if (this.open()) this.activeIndex.set(Math.max(0, this.options.findIndex(option => option.value === this.value)));
  }

  close(): void {
    this.open.set(false);
    this.activeIndex.set(-1);
  }

  selectOption(option: CustomSelectOption): void {
    if (this.disabled) return;
    this.value = option.value;
    this.valueChange.emit(option.value);
    this.close();
  }

  setValue(value: string): void {
    this.value = value;
  }

  optionId(index: number): string {
    return `${this.uniqueId}-option-${index}`;
  }

  onTriggerKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      return;
    }
    if (event.key === 'Tab') {
      this.close();
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      if (!this.options.length) return;
      const wasOpen = this.open();
      if (!wasOpen) {
        this.open.set(true);
      }
      if (event.key === 'Home') {
        this.activeIndex.set(0);
      } else if (event.key === 'End') {
        this.activeIndex.set(this.options.length - 1);
      } else if (!wasOpen) {
        this.activeIndex.set(Math.max(0, this.options.findIndex(option => option.value === this.value)));
      } else {
        const direction = event.key === 'ArrowDown' ? 1 : -1;
        const next = this.activeIndex() + direction;
        this.activeIndex.set((next + this.options.length) % this.options.length);
      }
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!this.open()) {
        this.toggle();
        return;
      }
      const index = this.activeIndex();
      if (index >= 0 && this.options[index]) this.selectOption(this.options[index]);
    }
  }

  @HostListener('document:keydown.escape')
  closeWithEscape(): void {
    this.close();
  }

  @HostListener('document:click', ['$event'])
  closeOnOutsideClick(event: MouseEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) this.close();
  }
}
