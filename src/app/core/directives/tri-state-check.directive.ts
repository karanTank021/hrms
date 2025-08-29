import { Directive, ElementRef, EventEmitter, HostListener, Input, Output } from '@angular/core';

@Directive({ selector: '[triStateCheck]' })
export class TriStateCheckDirective {
  private states: (boolean | '')[] = ['', true, false];
  private currentStateIndex = 0;

  @Output() triStateChange = new EventEmitter<boolean | ''>();
  constructor(private el: ElementRef<HTMLInputElement>) { }

  @HostListener('click')
  onClick() {
    this.currentStateIndex = (this.currentStateIndex + 1) % this.states.length;
    const state = this.states[this.currentStateIndex];

    const input = this.el.nativeElement;
    input.checked = state === true;
    input.indeterminate = state === '';

    this.triStateChange.emit(state);
  }
}
