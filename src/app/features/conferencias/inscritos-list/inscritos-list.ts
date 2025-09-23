import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Table } from 'shared/components/table/table';
import { Location } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { Conferencia } from 'core/services/conferencia';
import { LoaderService } from 'core/services/loader-service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-inscritos-list',
  imports: [Table, ButtonModule],
  templateUrl: './inscritos-list.html',
  styleUrl: './inscritos-list.scss'
})
export class InscritosList {
  private route = inject(ActivatedRoute);
  private location = inject(Location);
  private conferenciasService = inject(Conferencia);
  public loader = inject(LoaderService);

  protected conferenciaId!: number;
  protected inscritos: any[] = [];

  constructor() {}

  ngOnInit(): void {
    this.conferenciaId = +this.route.snapshot.paramMap.get('id')!;
    this.loadInscritos(this.conferenciaId);
  }

  volver() {
    this.location.back(); // navega a la página anterior
  }

  public loadInscritos(id: number) {
    this.loader.show();

    this.conferenciasService.getInscritos(id)
    .pipe(
      finalize(() => {
        this.loader.hide();
      })
    )
    .subscribe({
      next: (res) => {
        this.inscritos = res.data;
      },
      error: (err) => {},
    });
  }
}
