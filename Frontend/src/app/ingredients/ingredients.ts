import { Component, OnInit } from '@angular/core';
import { IngredientDataService } from '../services/services.ingredients';
@Component({
  selector: 'app-ingredients',
  standalone: false,
  templateUrl: './ingredients.html',
  styleUrl: './ingredients.css'
})

export class IngredientsComponent implements OnInit {
  sectionData: any;

  constructor(private ingredientData: IngredientDataService) 
  {}

  ngOnInit(): void {
    this.ingredientData.sectionData$.subscribe(data => 
    {
      this.sectionData = data;
    });
  }
}