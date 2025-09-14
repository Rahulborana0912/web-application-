// import { Injectable, inject } from '@angular/core';
// import { Firestore, collectionData, collection, query, where } from '@angular/fire/firestore';
// import { Observable } from 'rxjs';
// import { Places } from './place.interface';

// @Injectable({
//   providedIn: 'root',
// })
// export class DataService {
//   firestore = inject(Firestore);
//   constructor() {}

//   // getPlaceData(name: string): Observable<any[]> {
//   //   const placesCollection = collection(this.firestore, 'Places');
//   //   const q = query(placesCollection, where('name', '==', name));
//   //   return collectionData(q, { idField: 'id' }) as Observable<Places[]>;
//   // }
//   getPlaceData(name: string): Observable<Places[]> {
//     const placesCollection = collection(this.firestore, 'Places');
//     return collectionData(placesCollection, { idField: 'id' }) as Observable<Places[]>;
//   }
  
// }

import { Injectable } from '@angular/core';
import { Firestore, collectionData, collection, query, where } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Places } from './place.interface';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(private firestore: Firestore) {}

  getPlaceData(name: string): Observable<Places[]> {
    const placesCollection = collection(this.firestore, 'places');
    const q = query(placesCollection, where('name', '==', name));
    return collectionData(q, { idField: 'id' }) as Observable<Places[]>;
  }
}
