import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class IngredientDataService {
  private sectionDataSubject = new BehaviorSubject<any>(null);
  sectionData$ = this.sectionDataSubject.asObservable();

  setSectionData(data: any) {
    this.sectionDataSubject.next(data);
  }
}