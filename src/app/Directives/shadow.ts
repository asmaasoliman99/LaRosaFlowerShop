import { Directive, ElementRef, Renderer2, HostListener } from '@angular/core';

@Directive({
  selector: '[appShadow]',
  standalone: true
})

export class Shadow {
  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) {}

  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.setStyle(this.el.nativeElement, 'boxShadow', '0 12px 25px rgba(251, 195, 193, 0.6)');
    this.renderer.setStyle(this.el.nativeElement, 'transform', 'translateY(-10px)');
    this.renderer.setStyle(this.el.nativeElement, 'border', '1px solid rgba(251, 195, 193, 1)');
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'all 0.3s ease');

  }

  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.setStyle(this.el.nativeElement, 'boxShadow', '0 12px 25px rgba(252, 249, 234, 0.8)!important');
    this.renderer.setStyle(this.el.nativeElement, 'transform', 'translateY(0)');
    this.renderer.setStyle(this.el.nativeElement, 'border', '0.5px solid #eee');
  }

  //OLD--CODE
  // @HostBinding('style.borderRadius') borderRadius: string = '10px';
  // @HostBinding('style.border') border: string = '0.5px solid #eee';
  // @HostBinding('style.boxShadow') boxShadow: string = '0 12px 25px rgba(251, 195, 193, 1)!important';
  // @HostBinding('style.transition') transition: string = 'all 0.3s ease';
  // @HostBinding('style.transform') transform: string = 'translateY(0)';

  // @HostListener('mouseenter') onMouseEnter() {
  //   this.boxShadow = '0 12px 25px rgba(252, 249, 234, 0.8)!important';
  //   this.border = '0.5px solid PastelPink';
  //   this.transform = 'translateY(-10px)';
  // }

  // @HostListener('mouseleave') onMouseLeave() {
  //   this.boxShadow = '0 4px 10px rgba(251, 195, 193, 1)!important';
  //   this.border = '0.5px solid #eee';
  //   this.transform = 'translateY(0px)';
  // }
}
