import { Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2 } from "@angular/core";


@Directive({
  selector: '[appCssAdvance]'
})
export class CssAdvanceDirective implements OnInit{
@Input()
  defaultColor !: string;
  @Input()
  overColor !: string;
  @HostBinding('style.backgroundColor') bgColor !: string 
  constructor(
    private _rendrer: Renderer2,
    private _eleRef: ElementRef
  ) { 

  }

  //style.backgroundColor = 'yellow'
  ngOnInit(): void {
    this.defaultColor = this.defaultColor ? this.defaultColor : 'yellow';
    this.overColor = this.overColor ? this.overColor : 'blueviolet';
    this.bgColor = this.defaultColor;
    // this._rendrer.setStyle(
    //   this._eleRef.nativeElement,
    //   'background-color',
    //   'pink'
    // );

    // this._rendrer.setStyle(
    //   this._eleRef.nativeElement,
    //   'color',
    //   'black'
    // );
    // this._rendrer.addClass(this._eleRef.nativeElement, "alert")
    // this._rendrer.addClass(this._eleRef.nativeElement, "alert-warning")
  } 

  @HostListener('mouseover')
  onMouseOver(){
    // this._rendrer.setStyle(this._eleRef.nativeElement,'background-color', 'blueviolet')
    this.bgColor = this.overColor
  }

  @HostListener('mouseout')
  onMouseOut(){
    // this._rendrer.setStyle(this._eleRef.nativeElement, 'background-color', 'orange')
    this._rendrer.setStyle(this._eleRef.nativeElement,
      'padding', '10px')
      this.defaultColor ? this.defaultColor : 'yellow'
      this.bgColor = this.defaultColor
  }
}