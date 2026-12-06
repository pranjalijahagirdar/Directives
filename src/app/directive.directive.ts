
import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appCreditCard]'
})
export class CreditCardDirective {

  constructor(
    private _eleRef: ElementRef
  ) { }

  @HostListener('input')
  onInput() {

    let input = this._eleRef.nativeElement;

    // Get the entered value
    let value = input.value;

    // Allow only numeric digits
    value = value.replace(/[^0-9]/g, '');

    // Allow maximum 16 digits
    value = value.substring(0, 16);

    // Add space after every 4 digits
    value = value.replace(/(\d{4})(?=\d)/g, '$1 ');

    // Show formatted value in input
    input.value = value;

  }

}
