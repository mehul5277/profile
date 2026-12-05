import { Component, ElementRef, HostListener, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MegaMenuConfig } from '../../metadata/mega-menu.model';


@Component({
  selector: 'app-mega-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mega-menu.component.html',
  styleUrls: ['./mega-menu.component.scss']
})
export class MegaMenuComponent {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  @Input({ required: true }) config!: MegaMenuConfig;

  isOpen = false;

  get hasCallout(): boolean {
    return Boolean(this.config?.callout);
  }

  get groupsColumnClass(): string {
    return this.hasCallout ? 'col-12 col-lg-9' : 'col-12';
  }

  get groupGridClass(): string {
    const cols = this.config?.columns ?? (this.hasCallout ? 3 : 4);
    switch (cols) {
      case 2:
        return 'row row-cols-1 row-cols-md-2 g-4';
      case 3:
        return 'row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4';
      case 4:
      default:
        return this.hasCallout
          ? 'row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4'
          : 'row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4';
    }
  }

  setOpen(state: boolean): void {
    this.isOpen = state;
  }

  toggle(event?: Event): void {
    event?.preventDefault();
    this.isOpen = !this.isOpen;
  }

  close(): void {
    this.isOpen = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isOpen = false;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.isOpen = false;
  }
}