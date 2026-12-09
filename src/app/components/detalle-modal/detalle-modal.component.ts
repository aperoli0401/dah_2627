import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ModalController,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
  IonBadge,
  IonImg
} from '@ionic/angular';
import { Libro } from '../../interfaces/libros';

@Component({
  selector: 'app-detalle-modal',
  templateUrl: './detalle-modal.component.html',
  styleUrls: ['./detalle-modal.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonBadge,
    IonImg
  ]
})
export class DetalleModalComponent {
  @Input() mensaje: string = '';
  @Input() libro?: Libro;

  constructor(private modalController: ModalController) {}

  cerrar() {
    this.modalController.dismiss({ leido: true }, 'confirm');
  }
}