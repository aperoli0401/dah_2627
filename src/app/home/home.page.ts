import { Component, ChangeDetectorRef, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
  IonButtons,
  IonIcon,
  IonList,
  IonItem,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonCheckbox,
  IonLabel,
  IonCard,
  IonThumbnail,
  IonSkeletonText,
  ToastController,
  AlertController,
  ModalController,
  AnimationController,
  Animation
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { settingsOutline, informationCircleOutline } from 'ionicons/icons';
import { TaskItemComponent } from '../components/libro-item/libro-item.component';
import { DetalleModalComponent } from '../components/detalle-modal/detalle-modal.component';
import { Libro } from '../interfaces/libros';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonGrid,
    IonRow,
    IonCol,
    IonButton,
    IonButtons,
    IonIcon,
    IonList,
    IonItem,
    IonThumbnail,
    IonCard,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonCheckbox,
    IonLabel,
    IonSkeletonText,
    TaskItemComponent
  ]
})
export class HomePage {
  @ViewChild('gridLibros', { read: ElementRef }) gridLibros?: ElementRef;
  private animacionGrid?: Animation;

  public cargando: boolean = true;

  nuevoLibro: Libro = {
    id: 0,
    titulo: '',
    autor: '',
    genero: 'Novela',
    anioPublicacion: new Date().getFullYear(),
    paginas: 100,
    descripcion: '',
    completado: false,
    puntuacion: 4,
    imagen: 'assets/img/portadas/orgullo y prejuicio.webp',
    destacado: false
  };

  private librosIniciales: Libro[] = [
    {
      id: 1,
      titulo: 'Don Quijote de la Mancha',
      autor: 'Miguel de Cervantes',
      genero: 'Novela',
      anioPublicacion: 1605,
      paginas: 863,
      descripcion: 'Obra cumbre de la literatura española.',
      completado: true,
      puntuacion: 5,
      imagen: 'assets/img/portadas/don_quijote.webp',
      destacado: true
    },
    {
      id: 2,
      titulo: '1984',
      autor: 'George Orwell',
      genero: 'Distopía',
      anioPublicacion: 1949,
      paginas: 328,
      descripcion: 'Novela de ciencia ficción distópica.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/1984.webp',
      destacado: false
    },
    {
      id: 3,
      titulo: 'Cien años de soledad',
      autor: 'Gabriel García Márquez',
      genero: 'Realismo mágico',
      anioPublicacion: 1967,
      paginas: 417,
      descripcion: 'La historia de la familia Buendía.',
      completado: false,
      puntuacion: 5,
      imagen: 'assets/img/portadas/100 años de soledad.webp',
      destacado: true
    },
    {
      id: 4,
      titulo: 'El Principito',
      autor: 'Antoine de Saint-Exupéry',
      genero: 'Fábula',
      anioPublicacion: 1943,
      paginas: 96,
      descripcion: 'Un pequeño príncipe viaja por el universo.',
      completado: false,
      puntuacion: 5,
      imagen: 'assets/img/portadas/el principito.webp',
      destacado: true
    },
    {
      id: 5,
      titulo: 'Matar a un ruiseñor',
      autor: 'Harper Lee',
      genero: 'Novela',
      anioPublicacion: 1960,
      paginas: 281,
      descripcion: 'Injusticia racial en el sur profundo.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/matar a un ruiseñor.webp',
      destacado: false
    },
    {
      id: 6,
      titulo: 'El Gran Gatsby',
      autor: 'F. Scott Fitzgerald',
      genero: 'Novela',
      anioPublicacion: 1925,
      paginas: 180,
      descripcion: 'La vida de la alta sociedad en los años 20.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/el gran gatsby.webp',
      destacado: false
    },
    {
      id: 7,
      titulo: 'Orgullo y prejuicio',
      autor: 'Jane Austen',
      genero: 'Romance',
      anioPublicacion: 1813,
      paginas: 432,
      descripcion: 'Costumbres y relaciones en la sociedad británica.',
      completado: false,
      puntuacion: 5,
      imagen: 'assets/img/portadas/orgullo y prejuicio.webp',
      destacado: false
    },
    {
      id: 8,
      titulo: 'Crimen y castigo',
      autor: 'Fiódor Dostoyevski',
      genero: 'Novela psicológica',
      anioPublicacion: 1866,
      paginas: 671,
      descripcion: 'Dilemas morales tras cometer un crimen.',
      completado: false,
      puntuacion: 5,
      imagen: 'assets/img/portadas/crimen y castigo.webp',
      destacado: true
    },
    {
      id: 9,
      titulo: 'La Odisea',
      autor: 'Homero',
      genero: 'Épica',
      anioPublicacion: -800,
      paginas: 448,
      descripcion: 'El largo viaje de regreso a casa de Odiseo.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/la odisea.webp',
      destacado: false
    },
    {
      id: 10,
      titulo: 'Fahrenheit 451',
      autor: 'Ray Bradbury',
      genero: 'Ciencia ficción',
      anioPublicacion: 1953,
      paginas: 158,
      descripcion: 'Un mundo donde los libros están prohibidos.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/farenheit 451.webp',
      destacado: false
    },
    {
      id: 11,
      titulo: 'Moby Dick',
      autor: 'Herman Melville',
      genero: 'Aventura',
      anioPublicacion: 1851,
      paginas: 635,
      descripcion: 'La obsesiva caza de una ballena blanca.',
      completado: false,
      puntuacion: 3,
      imagen: 'assets/img/portadas/moby dick.webp',
      destacado: false
    },
    {
      id: 12,
      titulo: 'La metamorfosis',
      autor: 'Franz Kafka',
      genero: 'Novela corta',
      anioPublicacion: 1915,
      paginas: 96,
      descripcion: 'Gregor Samsa despierta convertido en insecto.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/la metamorfosis.webp',
      destacado: false
    },
    {
      id: 13,
      titulo: 'El hobbit',
      autor: 'J.R.R. Tolkien',
      genero: 'Fantasía',
      anioPublicacion: 1937,
      paginas: 310,
      descripcion: 'La aventura de Bilbo Bolsón.',
      completado: false,
      puntuacion: 5,
      imagen: 'assets/img/portadas/el hobbit.webp',
      destacado: true
    },
    {
      id: 14,
      titulo: 'La sombra del viento',
      autor: 'Carlos Ruiz Zafón',
      genero: 'Misterio',
      anioPublicacion: 2001,
      paginas: 576,
      descripcion: 'Un cementerio de libros olvidados en Barcelona.',
      completado: false,
      puntuacion: 5,
      imagen: 'assets/img/portadas/la sombra del viento.webp',
      destacado: true
    },
    {
      id: 15,
      titulo: 'Los juegos del hambre',
      autor: 'Suzanne Collins',
      genero: 'Ciencia ficción',
      anioPublicacion: 2008,
      paginas: 374,
      descripcion: 'Supervivencia en un reality mortal.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/los juegos del hambre.webp',
      destacado: false
    },
    {
      id: 16,
      titulo: 'Harry Potter y la piedra filosofal',
      autor: 'J.K. Rowling',
      genero: 'Fantasía',
      anioPublicacion: 1997,
      paginas: 254,
      descripcion: 'Inicio de la magia en Hogwarts.',
      completado: false,
      puntuacion: 5,
      imagen: 'assets/img/portadas/harry potter y la piedra filosofal.webp',
      destacado: true
    },
    {
      id: 17,
      titulo: 'El código Da Vinci',
      autor: 'Dan Brown',
      genero: 'Suspenso',
      anioPublicacion: 2003,
      paginas: 656,
      descripcion: 'Un misterio oculto en obras de arte.',
      completado: false,
      puntuacion: 3,
      imagen: 'assets/img/portadas/el codigo da vinci.webp',
      destacado: false
    },
    {
      id: 18,
      titulo: 'Drácula',
      autor: 'Bram Stoker',
      genero: 'Terror',
      anioPublicacion: 1897,
      paginas: 418,
      descripcion: 'El clásico vampiro de Transilvania.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/dracula.webp',
      destacado: false
    },
    {
      id: 19,
      titulo: 'Frankenstein',
      autor: 'Mary Shelley',
      genero: 'Ciencia ficción',
      anioPublicacion: 1818,
      paginas: 280,
      descripcion: 'La creación de vida y sus consecuencias.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/frankenstein.webp',
      destacado: false
    },
    {
      id: 20,
      titulo: 'Los miserables',
      autor: 'Victor Hugo',
      genero: 'Novela histórica',
      anioPublicacion: 1862,
      paginas: 1463,
      descripcion: 'Redención y justicia en la Francia del siglo XIX.',
      completado: false,
      puntuacion: 5,
      imagen: 'assets/img/portadas/los miserables.webp',
      destacado: false
    },
    {
      id: 21,
      titulo: 'La llamada de lo salvaje',
      autor: 'Jack London',
      genero: 'Aventura',
      anioPublicacion: 1903,
      paginas: 172,
      descripcion: 'La vida de un perro en el Yukón.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/la llamada de lo salvaje.webp',
      destacado: false
    },
    {
      id: 22,
      titulo: 'Pedro Páramo',
      autor: 'Juan Rulfo',
      genero: 'Realismo mágico',
      anioPublicacion: 1955,
      paginas: 132,
      descripcion: 'Un pueblo lleno de ecos y fantasmas.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/pedro paramo.jpg',
      destacado: false
    },
    {
      id: 23,
      titulo: 'La casa de los espíritus',
      autor: 'Isabel Allende',
      genero: 'Realismo mágico',
      anioPublicacion: 1982,
      paginas: 448,
      descripcion: 'Saga familiar en Chile.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/la casa de los espiritus.webp',
      destacado: false
    },
    {
      id: 24,
      titulo: 'El psicoanalista',
      autor: 'John Katzenbach',
      genero: 'Suspenso',
      anioPublicacion: 2002,
      paginas: 464,
      descripcion: 'Un juego psicológico mortal de venganza.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/el psicoanalista.webp',
      destacado: false
    },
    {
      id: 25,
      titulo: 'El Alquimista',
      autor: 'Paulo Coelho',
      genero: 'Ficción',
      anioPublicacion: 1988,
      paginas: 192,
      descripcion: 'Un viaje en busca de un tesoro personal.',
      completado: false,
      puntuacion: 3,
      imagen: 'assets/img/portadas/el alquimista.webp',
      destacado: false
    },
    {
      id: 26,
      titulo: 'Ensayo sobre la ceguera',
      autor: 'José Saramago',
      genero: 'Novela',
      anioPublicacion: 1995,
      paginas: 326,
      descripcion: 'Una epidemia de ceguera blanca asola una ciudad.',
      completado: false,
      puntuacion: 5,
      imagen: 'assets/img/portadas/ensayo sobre la ceguera.webp',
      destacado: true
    },
    {
      id: 27,
      titulo: 'La tregua',
      autor: 'Mario Benedetti',
      genero: 'Novela romántica',
      anioPublicacion: 1960,
      paginas: 184,
      descripcion: 'El diario íntimo de un hombre solitario.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/la tregua.webp',
      destacado: false
    },
    {
      id: 28,
      titulo: 'Los renglones torcidos de Dios',
      autor: 'Torcuato Luca de Tena',
      genero: 'Misterio',
      anioPublicacion: 1979,
      paginas: 456,
      descripcion: 'Una investigadora en un sanatorio mental.',
      completado: false,
      puntuacion: 5,
      imagen: 'assets/img/portadas/los renglones torcidos de dios.webp',
      destacado: true
    },
    {
      id: 29,
      titulo: 'El retrato de Dorian Gray',
      autor: 'Oscar Wilde',
      genero: 'Filosófica',
      anioPublicacion: 1890,
      paginas: 254,
      descripcion: 'Un cuadro que envejece mientras su dueño no.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/el retrato de dorian gray.webp',
      destacado: false
    },
    {
      id: 30,
      titulo: 'El perfume',
      autor: 'Patrick Süskind',
      genero: 'Suspenso',
      anioPublicacion: 1985,
      paginas: 256,
      descripcion: 'La obsesión olfativa de un asesino en Francia.',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/el perfume.webp',
      destacado: false
    }
  ];

  listaDeLibros: Libro[] = [];

  constructor(
    private toastController: ToastController,
    private alertController: AlertController,
    private modalController: ModalController,
    private animationCtrl: AnimationController,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ settingsOutline, informationCircleOutline });

    setTimeout(() => {
      this.listaDeLibros = [...this.librosIniciales];
      this.cargando = false;
      this.cdr.detectChanges();
      this.reproducirAnimacionGrid();
    }, 2000);
  }

  private reproducirAnimacionGrid() {
    if (!this.gridLibros?.nativeElement) return;

    this.animacionGrid = this.animationCtrl
      .create()
      .addElement(this.gridLibros.nativeElement)
      .duration(700)
      .easing('ease-out')
      .fromTo('transform', 'translateY(24px)', 'translateY(0px)')
      .fromTo('opacity', '0', '1');

    this.animacionGrid.play();
  }

  agregarLibro() {
    if (this.nuevoLibro.titulo.trim().length === 0 || this.nuevoLibro.autor.trim().length === 0) {
      this.mostrarToast('Completa al menos el título y el autor', 'warning');
      return;
    }

    const imagenIntroducida = this.nuevoLibro.imagen.trim();

    const libroParaAnadir: Libro = {
      ...this.nuevoLibro,
      id: Date.now(),
      imagen: imagenIntroducida.length > 0
        ? imagenIntroducida
        : 'assets/img/portadas/orgullo y prejuicio.webp'
    };

    this.listaDeLibros.unshift(libroParaAnadir);

    this.nuevoLibro = {
      id: 0,
      titulo: '',
      autor: '',
      genero: 'Novela',
      anioPublicacion: new Date().getFullYear(),
      paginas: 100,
      descripcion: '',
      completado: false,
      puntuacion: 4,
      imagen: 'assets/img/portadas/orgullo y prejuicio.webp',
      destacado: false
    };

    this.mostrarToast('Libro añadido correctamente', 'success');
  }

  eliminarLibro(libro: Libro) {
    this.listaDeLibros = this.listaDeLibros.filter((l) => l.id !== libro.id);
    this.cdr.detectChanges();
    this.mostrarToast(`"${libro.titulo}" eliminado`, 'danger');
  }

  async mostrarToast(mensaje: string = '¡Hola! Esto es una notificación Toast.', color: string = 'success') {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 2000,
      position: 'bottom',
      color,
      buttons: ['OK']
    });
    await toast.present();
  }

  async mostrarAlertaSimple() {
    const alert = await this.alertController.create({
      header: 'Información',
      subHeader: 'Biblioteca Personal',
      message: `Tienes ${this.listaDeLibros.length} libros en tu catálogo.`,
      buttons: ['Entendido']
    });
    await alert.present();
  }

  async mostrarAlertaConfirmacion(libro?: Libro) {
    const objetivo = libro ?? this.listaDeLibros[0];
    if (!objetivo) return;

    const alert = await this.alertController.create({
      header: '¿Estás seguro?',
      message: `Se eliminará "${objetivo.titulo}". Esta acción no se puede deshacer.`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          handler: () => {
            console.log('Eliminación cancelada');
          }
        },
        {
          text: 'Eliminar',
          role: 'confirm',
          handler: () => {
            this.listaDeLibros = this.listaDeLibros.filter((l) => l.id !== objetivo.id);
            this.mostrarToast('Libro eliminado', 'danger');
          }
        }
      ]
    });
    await alert.present();
  }

  async abrirModal(libro?: Libro) {
    const seleccionado = libro ?? this.listaDeLibros[0];
    const modal = await this.modalController.create({
      component: DetalleModalComponent,
      componentProps: {
        mensaje: 'Detalle abierto desde HomePage',
        libro: seleccionado
      }
    });

    await modal.present();

    const { data, role } = await modal.onDidDismiss();
    if (role === 'confirm') {
      console.log('Modal cerrado. Datos recibidos:', data);
      if (seleccionado && data?.leido) {
        seleccionado.completado = true;
      }
    }
  }
}
