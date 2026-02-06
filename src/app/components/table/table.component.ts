import { Component, OnInit, inject } from '@angular/core';
import { TableserviceService, CourseItem } from '../../services/tableservice/tableservice.service';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent implements OnInit {

  private tableService = inject(TableserviceService);

  pagedCourses: CourseItem[][] = [];    
  coursesToDisplay: CourseItem[] = [];  

  currentPage = 0;       
  pageSize = 11;      

  maxButtons = 5; 
  totalPages = 0;
  

  ngOnInit(): void {
    
    this.pagedCourses = this.tableService.getPagedCourses(this.pageSize);

    this.coursesToDisplay = this.pagedCourses[this.currentPage];

    this.totalPages = this.pagedCourses.length;
  }

  goToPage(page: number): void {
    if (page < 0 || page >= this.pagedCourses.length) return; // 防止越界

  this.currentPage = page;
  this.coursesToDisplay = this.pagedCourses[page];
  }

  onPageClick(page: number | string): void {
    if (typeof page === 'string') {
      return;  // 如果是 "..."，不做任何事
    }
  
    this.goToPage(page);
  }
  
  getPageLabel(page: number | string): string {
    if (typeof page === 'string') {
      return page;       // 也就是 '...'
    }
    return String(page + 1);  // 数字页：0 → '1', 1 → '2', ...
  }

  getDisplayedPages(): (number | string)[] {
    const total = this.totalPages;
    let current = this.currentPage;
    const maxVisible = this.maxButtons;
  
    if (total <= maxVisible) {
      // 总页数 <= 5
      return Array.from({ length: total }, (_, i) => i);
    }
  
    // 防止越界
    if (current < 0) {
      current = 0;
    }
    if (current > total - 1) {
      current = total - 1;
    }
  
    let start: number;
    let end: number;
  
    // 前段：1 2 3 4 5 ...
    if (current <= 2) {
      start = 0;
      end = 4;
    }
    // 后段：... 6 7 8 9 10
    else if (current >= total - 3) {
      end = total - 1;
      start = total - maxVisible;
    }
    // 中间：... 3 4 5 6 7 ...
    else {
      start = current - 2;
      end = current + 2;
    }
  
    const pages: (number | string)[] = [];
  
    if (start > 0) {
      pages.push('...');       // 左边 ...
    }
  
    for (let i = start; i <= end; i++) {
      pages.push(i);           // 中间 5 个数字页码
    }
  
    if (end < total - 1) {
      pages.push('...');       // 右边 ...
    }
  
    return pages;
  }
  
}
