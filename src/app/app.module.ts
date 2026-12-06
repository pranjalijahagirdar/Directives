import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CreditCardDirective } from './directive.directive';
import { CssAdvanceDirective } from './css-advance.directive';
import { CssHighLighterDirective } from './directive/css.HighLighter.directive';
import { LowerCaseDirective } from './lower-case.directive';

@NgModule({
  declarations: [
    AppComponent,
    CreditCardDirective,
    CssAdvanceDirective,
    CssHighLighterDirective,
    LowerCaseDirective
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
