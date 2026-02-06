import { Injectable } from '@angular/core';

export type MenuItem = {
  icon: string;
  label: string;
};

@Injectable({
  providedIn: 'root'
})
export class MenuserviceService {

  getMainMenu(): MenuItem[] {
    return [
      { icon: 'home', label: 'Dashboard' },
      { icon: 'emoji_events', label: 'Badges' },
      { icon: 'menu_book', label: 'My Courses' },
      { icon: 'check_circle', label: 'Completed Courses' },
      { icon: 'psychology', label: 'Code Challenges' },
      { icon: 'groups', label: 'Community' }
    ];
  }

  getSettingsMenu(): MenuItem[] {
    return [
      { icon: 'help', label: 'Help' },
      { icon: 'settings', label: 'Settings' },
      { icon: 'logout', label: 'Logout' }
    ];
  }

}
