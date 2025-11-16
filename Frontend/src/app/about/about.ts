import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IngredientDataService } from '../services/services.ingredients';
@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  constructor(
    private router: Router,
    private ingredientData: IngredientDataService
  ) {}

  readMoreGlobalFlavors() {
    const data = {
      title: 'Global Flavors',
      description: 'We explore international cuisines and blend them into our unique dishes.',
      list: [
        'Inspired by global street food',
        'Fusion of East and West flavors',
        'Authentic ingredients',
        'Seasonal international dishes',
        'Culinary exploration menu'],

      images:[
        'https://aakfoodservice.com/uploads/images/Mobile-Banner-image.jpg',
        'https://img.freepik.com/premium-photo/world-map-food-ingredients-grains-white-background_1174726-8214.jpg'
      ]
    };
    this.ingredientData.setSectionData(data);
    this.router.navigate(['/ingredients']);
  }

  readMoreSkilledChefs() {
    const data = {
      title: 'Skilled Chefs',
      description: 'Our team of passionate chefs brings years of experience and creativity.',
      list: [
        'Trained in world-class kitchens',
        'Constant innovation',
        'Attention to detail',
        'Artistic food presentation',
        'Culinary mentorship'
      ],
      images: [
        'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=900',
        'https://images.unsplash.com/photo-1654922207993-2952fec328ae?w=900'
      ]
    };
    this.ingredientData.setSectionData(data);
    this.router.navigate(['/ingredients']);
  }

  readMoreFastService() {
    const data = {
      title: 'Fast Service',
      description: 'We value your time — experience quick and quality service every visit.',
      list: [
        'Streamlined kitchen workflow',
        'Efficient order handling',
        'Minimal wait times',
        'Friendly and prompt staff',
        'Timely table service'
      ],
      images: [
        'https://media.istockphoto.com/id/1313659392/photo/an-african-waiter-is-serving-a-guest.jpg?s=612x612',
        'https://media.istockphoto.com/id/1355318573/photo/pays-with-plastic-card-in-cafe-for-lunch.jpg?s=612x612'
      ]
    };
    this.ingredientData.setSectionData(data);
    this.router.navigate(['/ingredients']);
  }

  readMoreCommunityFocused() {
    const data = {
      title: 'Community Focused',
      description: 'Giving back to our local community is part of our mission and values.',
      list: [
        'Local ingredient sourcing',
        'Community sponsorships',
        'Eco-conscious operations',
        'Charitable partnerships',
        'Cultural food festivals'
      ],
      images: [
        'https://media.istockphoto.com/id/1331254688/photo/multiracial-people-having-fun-doing-selfie-at-food-truck-outdoor-focus-on-african-man-face.jpg?s=612x612',
        'https://media.istockphoto.com/id/665393236/photo/business-people-meeting-eating-discussion-cuisine-party-concept.jpg?s=612x612'
      ]
    };
    this.ingredientData.setSectionData(data);
    this.router.navigate(['/ingredients']);
  }
}