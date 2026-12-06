import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appLowerCase]'
})
export class LowerCaseDirective {

  constructor(
    private _eleRef : ElementRef,
    private _renderer : Renderer2
  ) { }

  // @HostListener('keyup')
  // onSearch(){
  //   let val : string = this._renderer.selectRootElement(this._eleRef.nativeElement).value
  //   let valLowerCase = val.toLowerCase();
  //   this._renderer.selectRootElement(this._eleRef.nativeElement).value = valLowerCase
  //   console.log(val)
  // }

  @HostListener('keyup',['$event'])
  onSearch(eve : Event){
    let ele = (eve.target as HTMLInputElement)
    let val : string = ele.value.toLocaleLowerCase();
    ele.value = val;
    console.log(val);
  }
}
