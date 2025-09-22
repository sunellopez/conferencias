import { Component, Input } from '@angular/core';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-table',
  imports: [TableModule],
  templateUrl: './table.html',
  styleUrl: './table.scss',
})
export class Table {
  @Input() data: any = [];        // lista de inscritos

  ngOnInit(): void {
  }
}
