import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomSelectComponent } from './custom-select';

describe('CustomSelectComponent', () => {
  let fixture: ComponentFixture<CustomSelectComponent>;
  let component: CustomSelectComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomSelectComponent]
    }).compileComponents();
    fixture = TestBed.createComponent(CustomSelectComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('options', [
      { value: 'sale', label: 'Sale' },
      { value: 'rent', label: 'Rent' },
      { value: 'pledge', label: 'Pledge' }
    ]);
    fixture.componentRef.setInput('value', 'sale');
    fixture.componentRef.setInput('ariaLabel', 'Deal type');
    fixture.detectChanges();
  });

  it('opens from the keyboard, navigates options, and selects with Enter', () => {
    const trigger = fixture.nativeElement.querySelector('[role="combobox"]') as HTMLButtonElement;
    const changed = vi.fn();
    component.valueChange.subscribe(changed);

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    fixture.detectChanges();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(trigger.getAttribute('aria-activedescendant')).toBe(component.optionId(0));

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    fixture.detectChanges();
    expect(trigger.getAttribute('aria-activedescendant')).toBe(component.optionId(1));

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    fixture.detectChanges();
    expect(changed).toHaveBeenCalledWith('rent');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.textContent).toContain('Rent');
  });

  it('supports Home and End and closes on Escape or an outside click', () => {
    const trigger = fixture.nativeElement.querySelector('[role="combobox"]') as HTMLButtonElement;
    trigger.click();
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    fixture.detectChanges();
    expect(trigger.getAttribute('aria-activedescendant')).toBe(component.optionId(2));

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    fixture.detectChanges();
    expect(trigger.getAttribute('aria-activedescendant')).toBe(component.optionId(0));

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');

    trigger.click();
    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('can restore the selected value when the parent rejects a change', () => {
    component.selectOption({ value: 'rent', label: 'Rent' });
    component.setValue('sale');
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector('[role="combobox"]') as HTMLButtonElement;
    expect(trigger.textContent).toContain('Sale');
  });

  it('does not open when disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector('[role="combobox"]') as HTMLButtonElement;
    expect(trigger.disabled).toBe(true);
    expect(component.open()).toBe(false);
  });

  it('keeps the dropdown anchored and within the viewport at widths up to 380px', () => {
    const styles = Array.from(document.querySelectorAll('style'))
      .map(style => style.textContent ?? '')
      .find(text => text.includes('.custom-select-menu'));

    expect(styles).toContain('max-width: 380px');
    expect(styles).toContain('right: 0');
    expect(styles).toContain('max-width: calc(100vw - 16px)');
    expect(styles).not.toContain('position: fixed');
  });
});
