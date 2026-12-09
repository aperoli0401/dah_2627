import { Component, Input, Output, EventEmitter, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { GestureController, Gesture, IonCard, IonItem, IonCheckbox, IonLabel, IonButton, IonBadge, IonSelect, IonSelectOption, IonThumbnail } from '@ionic/angular';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { Libro } from '../../interfaces/libros';

@Component({
  selector: 'app-task-item',
  templateUrl: './libro-item.component.html',
  styleUrls: ['./libro-item.component.scss'],
  standalone: true,
  imports: [CommonModule, IonCard, IonItem, IonCheckbox, IonLabel, IonButton, IonBadge, IonThumbnail, UpperCasePipe, IonSelect, IonSelectOption]
})
export class TaskItemComponent implements AfterViewInit {

  @Input() libro: Libro | undefined;
  @Output() eliminar = new EventEmitter<Libro>();
  @Output() ver = new EventEmitter<Libro>();
  @ViewChild('card', { read: ElementRef }) card!: ElementRef;

  constructor(private gestureCtrl: GestureController) { }

  ngAfterViewInit() {
    if (!this.card) return;

    const el = this.card.nativeElement as HTMLElement;

    const gesture: Gesture = this.gestureCtrl.create({
      el,
      gestureName: 'swipe-libro',
      threshold: 15,
      canStart: (detail) => {
        const target = detail.event?.target as HTMLElement | null;
        return !target?.closest('ion-button, ion-select, ion-checkbox');
      },
      onMove: (ev) => {
        el.style.transition = 'none';
        el.style.transform = `translateX(${ev.deltaX}px)`;
        el.style.opacity = `${Math.max(0.25, 1 - Math.abs(ev.deltaX) / (el.offsetWidth * 0.8))}`;
      },
      onEnd: (ev) => {
        const swipeThreshold = el.offsetWidth * 0.35;
        if (Math.abs(ev.deltaX) > swipeThreshold) {
          const direccion = ev.deltaX < 0 ? '-100%' : '100%';
          el.style.transition = '.2s ease-out';
          el.style.transform = `translateX(${direccion})`;
          el.style.opacity = '0';

          setTimeout(() => {
            if (this.libro) {
              this.eliminar.emit(this.libro);
            }
          }, 200);
        } else {
          el.style.transition = '.2s ease-out';
          el.style.transform = 'translateX(0px)';
          el.style.opacity = '1';
        }
      }
    });

    gesture.enable(true);
  }

  mostrarDetalles() {
    if (this.libro) {
      console.log('Datos del libro:', this.libro);
      this.ver.emit(this.libro);
    }
  }
}