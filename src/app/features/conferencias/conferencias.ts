import { Component, inject, OnInit, signal } from '@angular/core';
import { ConferenciaModel } from '@interfaces';
import { Conferencia } from 'core/services/conferencia';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { Modal } from 'shared/components/modal/modal';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
import { Router } from '@angular/router';
import { LoaderService } from 'core/services/loader-service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-conferencias',
  imports: [CardModule, ButtonModule, Modal, Toast],
  templateUrl: './conferencias.html',
  styleUrl: './conferencias.scss',
  providers: [MessageService]
})
export class Conferencias implements OnInit {
  private messageService = inject(MessageService);
  private conferenciasService = inject(Conferencia);
  private router = inject(Router);
  public loader = inject(LoaderService);
  
  public conferencias: ConferenciaModel[] = [];
  protected modalVisible = false;
  protected conferenciaSeleccionada = signal<any>(null);;

  ngOnInit(): void {
    this.loadConferencias();
  }

  public loadConferencias() {
    this.loader.show();

    this.conferenciasService.getConferencias()
    .pipe(
      finalize(() => {
        this.loader.hide();
      })
    )
    .subscribe({
      next: (res) => {
        this.conferencias = res.data;
      },
      error: (err) => {},
    });
  }

  abrirModal(conferencia: any) {
    this.conferenciaSeleccionada.set(conferencia);
    this.modalVisible = true;
  }

  registroExitoso(data: any) {
    this.modalVisible = false;
    this.loader.show();

    let params = {
      id_conferencia: data.conferencia().id,
      name: data.nombre,
      email: data.correo,
    }

    this.conferenciasService.registrarUsuario(params)
    .pipe(
      finalize(() => {
        this.loader.hide();
      })
    )
    .subscribe({
      next: (res: any) => {
        this.messageService.add({severity:'success', summary: 'Éxito', detail: res.message});
      },
      error: (err) => {
        // Si hay errores de validación (422)
        if (err.status === 422 && err.error.errors) {
          const errors = err.error.errors;
          let mensajes: string[] = [];

          for (const campo in errors) {
            if (errors.hasOwnProperty(campo)) {
              mensajes.push(...errors[campo]);
            }
          }

          mensajes.forEach(msg => {
            this.messageService.add({severity:'error', summary:'Error', detail: msg, sticky: true});
          });
        } 
        // Si es un error de conflicto (409) u otros
        else if (err.status === 409 || err.error.message) {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: err.error.message || 'Ocurrió un error',
            sticky: true
          });
        } 
        // Otros errores
        else {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Ocurrió un error inesperado',
            sticky: true
          });
        }
      }
    });
  }

  verInscritos(id: number) {
    this.router.navigate(['/conferencia', id, 'inscritos']);
  }
}
