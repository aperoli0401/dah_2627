import { Component, Input, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { GestureController, Gesture } from '@ionic/angular';
import { Libro } from '../../interfaces/libros';
import { IonCard, IonItem, IonCheckbox, IonLabel, IonButton, IonBadge, IonSelect, IonSelectOption } from '@ionic/angular';
import { CommonModule, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-task-item',
  templateUrl: './libro-item.component.html',
  styleUrls: ['./libro-item.component.scss'],
  standalone: true,
  imports: [CommonModule, IonCard, IonItem, IonCheckbox, IonLabel, IonButton, IonBadge, UpperCasePipe, IonSelect, IonSelectOption]
})
export class TaskItemComponent implements AfterViewInit {

  @Input() libro: Libro | undefined;
  @ViewChild('card', { read: ElementRef }) card!: ElementRef;

  constructor(private gestureCtrl: GestureController) { }

  ngAfterViewInit() {
    if (!this.card) return;

    const gesture: Gesture = this.gestureCtrl.create({
      el: this.card.nativeElement,
      gestureName: 'swipe-libro',
      threshold: 15,
      onMove: (ev) => {
        if (ev.deltaX < 0) {
          this.card.nativeElement.style.transform = `translateX(${ev.deltaX}px)`;
        }
      },
      onEnd: (ev) => {
        const swipeThreshold = this.card.nativeElement.offsetWidth * 0.4;
        if (Math.abs(ev.deltaX) > swipeThreshold) {
          this.card.nativeElement.style.transform = `translateX(-100%)`;
          console.log('Gesto completado en libro:', this.libro?.titulo);
        } else {
          this.card.nativeElement.style.transition = '.2s ease-out';
          this.card.nativeElement.style.transform = `translateX(0px)`;
        }
      }
    });

    gesture.enable(true);
  }

  mostrarDetalles() {
    if (this.libro) {
      console.log('Datos del libro:', this.libro);
    }
  }
}