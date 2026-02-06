import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MainMenuComponent } from "../main-menu/main-menu.component";
import { StttingsComponent } from "../stttings/stttings.component";

@Component({
  selector: 'app-side-menu',
  imports: [MatIconModule, MainMenuComponent, StttingsComponent],
  templateUrl: './side-menu.component.html',
  styleUrl: './side-menu.component.scss'
})
export class SideMenuComponent {

}
