

import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Inject, PLATFORM_ID,NgZone, AfterViewInit } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink ,Router, RouterOutlet} from '@angular/router';
//import { LoginPageComponent } from 'app/login-page/login-page.component';
@Component({
  selector: 'app-user-list',
  templateUrl: './users-list.component.html',
  imports: [CommonModule,FormsModule,],
  styleUrls: ['./users-list.component.css'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA], // Add this if using web components
  standalone: true,
})
export class UsersListComponent implements AfterViewInit {
  constructor(@Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone ,// Inject NgZone
    // private router: Router
 ) { }
//  navigateTo(path: string) {
//   this.router.navigate([path]);
// }
 ngAfterViewInit() {
  if (isPlatformBrowser(this.platformId)) {
    const wrapper = document.querySelector('.scrolling-wrapper') as HTMLElement;

    if (wrapper) {
      const cardWidth = wrapper.querySelector('.card')?.clientWidth || 0; // Width of each card
      const totalCards = wrapper.children.length; // Number of cards
      const containerWidth = wrapper.clientWidth; // Full width of the container

      let currentScrollPosition = 0;

      // Run scrolling logic outside Angular's zone to avoid hydration issues
      this.ngZone.runOutsideAngular(() => {
        const scrollInterval = setInterval(() => {
          // Move forward by one card's width
          currentScrollPosition += cardWidth;

          // Reset to the start if we reach the end
          if (currentScrollPosition >= cardWidth * totalCards) {
            currentScrollPosition = 0; // Reset position
            wrapper.scrollTo({
              left: 0,
              behavior: 'auto', // Instant scroll to start
            });
          } else {
            // Scroll to the next position
            wrapper.scrollTo({
              left: currentScrollPosition,
              behavior: 'smooth',
            });
          }
        }, 2000); // Adjust interval time (e.g., 3000ms for 3 seconds per scroll)

        // Optional cleanup: Clear interval after some time
        setTimeout(() => clearInterval(scrollInterval), 60000); // Stops after 1 minute (optional)
      });
    }
  }
}
}
