import { Component, inject, OnInit } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { SearchbarComponent } from '../searchbar/searchbar.component';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router'
import { TopbarComponent } from "../topbar/topbar.component";
import { AuthService } from 'app/auth.service';
//import { LoginPageComponent } from 'app/login-page/login-page.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [SidebarComponent, SearchbarComponent, RouterLink, TopbarComponent,],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {


  constructor(private router: Router) {}

 
  //for the place to visit
  TopbarOpen:boolean=false;
  openTopbar(){
    this.TopbarOpen=!this.TopbarOpen;
  }
  closeTopbar(){
    this.TopbarOpen=false;
  }
  //for menu button
  sidebarOpen: boolean = false;

  openSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar() {
    this.sidebarOpen = false;
  }

  handleSearch(searchQuery: any) {
    console.log('Search performed for:', searchQuery);
    // Implement search functionality
  }
  

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  
 
}
