import { Component, OnInit, inject } from '@angular/core';
import { MatIconModule, MatIcon } from '@angular/material/icon';
import { MenuItem, MenuserviceService } from '../../services/menuservice/menuservice.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-main-menu',
  imports: [MatIcon, CommonModule],
  templateUrl: './main-menu.component.html',
  styleUrl: './main-menu.component.scss'
})
export class MainMenuComponent implements OnInit {
  menuService = inject(MenuserviceService);

  menuItems: MenuItem[] = [];

  ngOnInit(): void {
    this.menuItems = this.menuService.getMainMenu();
  }

}
