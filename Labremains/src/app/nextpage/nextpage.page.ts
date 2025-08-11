import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-nextpage',
  templateUrl: './nextpage.page.html',
  styleUrls: ['./nextpage.page.scss'],
})
export class NextpagePage implements OnInit {
  colorOptions = ['Fuji White', 'Indus Silver', 'Pangea Green', 'Gondwana Stone', 'Eiger Grey', 'Tasman Blue', 'Santorini Black'];
  selectedColor = '';

  selectedEngine = '';
  selectedWheel = '';
  selectedAccessories: any = {
    frontMudflaps: false,
    rearMudflaps: false,
    matteBlackBonnetDecal: false,
    spareWheelCover: false,
    wheelArchProtection: false,
    raisedAirIntake: false,
    expeditionRoofRack: false,
    exteriorGearCarrier: false,
  };
  selectedModel: string = 'Range Rover Runner'; // Default model
  
  getModelImagePath() {
    return `../../assets/icon/${this.selectedModel}.png`;
  }

  changeModel(model: string) {
    this.selectedModel = model;
  }


  constructor() { }

  ngOnInit() {
  }

  selectColor() {
    // You can perform additional actions here if needed
    // For example, you might want to update the UI or perform other logic related to color selection
    console.log('Selected Color:', this.selectedColor);
  }

}