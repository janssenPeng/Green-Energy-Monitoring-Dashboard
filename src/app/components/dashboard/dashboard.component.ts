import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { FiltersComponent } from "../filters/filters.component";
import { TableComponent } from "../table/table.component";

@Component({
  selector: 'app-dashboard',
  imports: [HeaderComponent, FiltersComponent, TableComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

}
