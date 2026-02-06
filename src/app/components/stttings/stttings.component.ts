import { Component, OnInit, inject } from '@angular/core';
import { MatIconModule, MatIcon } from '@angular/material/icon';
import { MenuItem, MenuserviceService } from '../../services/menuservice/menuservice.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stttings',
  imports: [MatIcon, CommonModule],
  templateUrl: './stttings.component.html',
  styleUrl: './stttings.component.scss'
})
export class StttingsComponent implements OnInit{

  menuService = inject(MenuserviceService);

  settingsItems: MenuItem[] = [];

  ngOnInit(): void {
    this.settingsItems = this.menuService.getSettingsMenu();
  }

}
