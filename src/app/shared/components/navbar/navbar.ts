import { Component } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { BadgeModule } from 'primeng/badge';
import { AvatarModule } from 'primeng/avatar';
import { MenuModule } from 'primeng/menu';

@Component({
  selector: 'app-navbar',
  imports: [MenubarModule, BadgeModule, AvatarModule, MenuModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  protected items = [
    {
      label: 'Inicio',
      icon: 'pi pi-home',
      routerLink: '/home',
    },
    {
      label: 'Conferencias',
      icon: 'pi pi-book',
      routerLink: '/conferencias',
    },
    {
      label: 'Admin',
      icon: 'pi pi-user',
      items: [
        {
          label: 'Usuarios',
          routerLink: '/admin/usuarios',
          icon: 'pi pi-users',
        },
        {
          label: 'Registrar Conferencia',
          routerLink: '/admin/conferencias/nueva',
          icon: 'pi pi-plus',
        },
      ],
    },
  ];

  userMenuItems = [
    { label: 'Iniciar Sesión', icon: 'pi pi-sign-in', routerLink: '/iniciar-sesion' },
    { label: 'Perfil', icon: 'pi pi-user', routerLink: '/perfil' },
    { label: 'Configuración', icon: 'pi pi-cog', routerLink: '/configuracion' },
    { separator: true },
    {
      label: 'Cerrar sesión',
      icon: 'pi pi-sign-out',
      command: () => this.logout(),
    },
  ];

  logout() {
    console.log('Cerrar sesión...');
  }
}
