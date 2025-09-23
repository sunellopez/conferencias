import { Component, inject } from '@angular/core';
import { User } from 'core/services/user';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TableRowCollapseEvent, TableRowExpandEvent } from 'primeng/table';
@Component({
  selector: 'app-home',
  imports: [TableModule, ButtonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private userService = inject(User);
  conferencias = [];
  expandedRows: { [key: string]: boolean } = {};

  ngOnInit(): void {
    this.loadUsersWithConferencia();
  }

  loadUsersWithConferencia() {
    this.userService.getUsuariosConConferencias().subscribe({
      next: (res: any) => {
        this.conferencias = res.data;
      },
      error: (err: any) => {},
    });
  }

  onRowExpand(event: TableRowExpandEvent) {
    console.log('Fila expandida:', event.data);
  }

  onRowCollapse(event: TableRowCollapseEvent) {
    console.log('Fila colapsada:', event.data);
  }

  expandAll() {
    this.expandedRows = this.conferencias.reduce((acc: any, c: any) => {
      acc[c.id] = true;
      return acc;
    }, {});
  }

  collapseAll() {
    this.expandedRows = {};
  }
}
