import { Component, ElementRef, HostListener, Input, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MegaMenuConfig } from '../../metadata/mega-menu.model';

export interface MegaMenuHoverConfig extends MegaMenuConfig {
  onHover?: boolean;
}

@Component({
  selector: 'app-mega-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mega-menu.component.html',
  styleUrls: ['./mega-menu.component.scss']
})
export class MegaMenuComponent implements OnDestroy {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private leaveTimer: ReturnType<typeof setTimeout> | null = null;

  @Input({ required: true }) config!: MegaMenuHoverConfig;

  isOpen = false;

  get allowHover(): boolean {
    return this.config?.onHover ?? true;
  }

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

  onMouseEnter(): void {
    if (!this.allowHover) {
      return;
    }
    this.clearLeaveTimer();
    this.isOpen = true;
  }

  onMouseLeave(): void {
    if (!this.allowHover) {
      return;
    }
    this.clearLeaveTimer();
    this.leaveTimer = setTimeout(() => {
      this.isOpen = false;
    }, 120);
  }

  toggle(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.clearLeaveTimer();
    this.isOpen = !this.isOpen;
  }

  close(): void {
    this.clearLeaveTimer();
    this.isOpen = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.isOpen) {
      return;
    }
    const target = event.target as Node | null;
    if (target && !this.elementRef.nativeElement.contains(target)) {
      this.close();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }

  ngOnDestroy(): void {
    this.clearLeaveTimer();
  }

  private clearLeaveTimer(): void {
    if (this.leaveTimer !== null) {
      clearTimeout(this.leaveTimer);
      this.leaveTimer = null;
    }
  }
}