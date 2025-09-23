import { Component, inject, Input, ViewChild } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { ToolbarModule } from 'primeng/toolbar';
import { Table as TablePrimeNG } from 'primeng/table';
import { LoaderService } from 'core/services/loader-service';

interface Column {
    field: string;
    header: string;
    customExportHeader?: string;
}
@Component({
  selector: 'app-table',
  imports: [TableModule, ButtonModule, CommonModule, ToolbarModule],
  templateUrl: './table.html',
  styleUrl: './table.scss',
})
export class Table {
  @ViewChild('dt') dt!: TablePrimeNG;
  @Input() data: any = [];        // lista de inscritos
  
  public loader = inject(LoaderService);

  cols!: Column[];

  ngOnInit(): void {
    this.cols = [
      { field: 'name', header: 'Nombre' },
      { field: 'email', header: 'Email' }
    ];
  }

  exportDataToCSV(): void {
    this.loader.show();
    
    setTimeout(() => {
      this.loader.hide();
    }, 1000);

    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();

    this.dt.exportFilename = `inscritos_${dd}_${mm}_${yyyy}`;
    this.dt.exportCSV();
  }
}
