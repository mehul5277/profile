import { Component, ElementRef, HostListener, Input, OnChanges, OnDestroy, SimpleChanges, inject } from '@angular/core';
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
export class MegaMenuComponent implements OnChanges, OnDestroy {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private leaveTimer: ReturnType<typeof setTimeout> | null = null;
  private bodyScrollLocked = false;

  @Input({ required: true }) config!: MegaMenuConfig;

  isOpen = false;

  get isFullScreen(): boolean {
    const cfg = this.config as (MegaMenuConfig & { fullScreen?: boolean }) | undefined;
    if (!cfg) {
      return false;
    }
    return Boolean(cfg.fullScreen) || Boolean(cfg.panelClass?.split(/\s+/).includes('mega-fullscreen'));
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

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['config']) {
      this.syncBodyScrollLock();
    }
  }

  onMouseEnter(): void {
    this.clearLeaveTimer();
    this.setOpenState(true);
  }

  onMouseLeave(): void {
    this.clearLeaveTimer();
    this.leaveTimer = setTimeout(() => {
      this.setOpenState(false);
    }, 120);
  }

  toggle(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.clearLeaveTimer();
    this.setOpenState(!this.isOpen);
  }

  close(): void {
    this.clearLeaveTimer();
    this.setOpenState(false);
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
    this.unlockBodyScroll();
  }

  private setOpenState(open: boolean): void {
    this.isOpen = open;
    this.syncBodyScrollLock();
  }

  private syncBodyScrollLock(): void {
    if (this.isOpen && this.isFullScreen) {
      this.lockBodyScroll();
    } else {
      this.unlockBodyScroll();
    }
  }

  private lockBodyScroll(): void {
    if (!this.bodyScrollLocked && typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
      this.bodyScrollLocked = true;
    }
  }

  private unlockBodyScroll(): void {
    if (this.bodyScrollLocked && typeof document !== 'undefined') {
      document.body.style.overflow = '';
      this.bodyScrollLocked = false;
    }
  }

  private clearLeaveTimer(): void {
    if (this.leaveTimer !== null) {
      clearTimeout(this.leaveTimer);
      this.leaveTimer = null;
    }
  }
}