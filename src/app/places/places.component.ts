// import { Component , OnInit} from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ActivatedRoute } from '@angular/router';
// import { DataService } from '../data.service';
// import { Places } from 'app/place.interface';
// import { ReactiveFormsModule } from '@angular/forms';
// @Component({
//   selector: 'app-places',
//   standalone: true,
//   imports: [CommonModule,ReactiveFormsModule],
//   templateUrl: './places.component.html',
//   styleUrl: './places.component.css'
// })
// export class PlacesComponent implements OnInit{
//   placeData: Places[] = [];
//   placeName: string | null = null;

//   constructor(private route: ActivatedRoute, private dataService: DataService ) {}

 
//  ngOnInit(): void {
//   this.route.paramMap.subscribe(params => {
//     this.placeName = params.get('name');
//     console.log("Route param received:", this.placeName); // ✅ Log

//     if (this.placeName) {
//       this.dataService.getPlaceData(this.placeName).subscribe({
//         next: (data: Places[]) => {
//           console.log("Data received from Firestore:", data); // ✅ Log
//           this.placeData = data;
//         },
//         error: (err) => {
//           console.error("Error fetching place data:", err); // ❌ Log errors
//         }
//       });
//     }
//   });
// }
// }
// export { Places };

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../data.service';
import { Places } from 'app/place.interface';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-places',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './places.component.html',
  styleUrl: './places.component.css'
})
export class PlacesComponent implements OnInit {
  placeData: Places[] = [];
  placeName: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    // Step 1: Get route param and fetch data
    this.route.paramMap.subscribe(params => {
      this.placeName = params.get('name');
      console.log("Route param received:", this.placeName);

      if (this.placeName) {
        this.dataService.getPlaceData(this.placeName).subscribe({
          next: (data: Places[]) => {
            console.log("Data received from Firestore:", data);
            this.placeData = data;
          },
          error: (err) => {
            console.error("Error fetching place data:", err);
          }
        });
      }
    });

    // Step 2: Manual test with known value (hardcoded)
    this.dataService.getPlaceData("sajjangarh-fort").subscribe({
      next: (manualData) => {
        console.log("Manual test data (sajjangarh-fort):", manualData);
      },
      error: (error) => {
        console.error("Error in manual test call:", error);
      }
    });
  }
}
