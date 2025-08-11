import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
isCheckedA: boolean = false;
isCheckedB: boolean = false;
isCheckedC: boolean = false;
isCheckedD: boolean = false;
isCheckedE: boolean = false;
isCheckedF: boolean = false;
isCheckedA1: boolean = false;
isCheckedB1: boolean = false;
isCheckedC1: boolean = false;
isCheckedD1: boolean = false;
isCheckedE1: boolean = false;
isCheckedF1: boolean = false;
isCheckedG1: boolean = false;
isCheckedH1: boolean = false;
isCheckedI1: boolean = false;
isCheckedJ1: boolean = false;
isCheckedK1: boolean = false;
isCheckedL1: boolean = false;
isCheckedM1: boolean = false;
isCheckedA2: boolean = false;
isCheckedB2: boolean = false;
isCheckedA3: boolean = false;
isCheckedB3: boolean = false;
isCheckedC3: boolean = false;
isCheckedD3: boolean = false;
isCheckedA4: boolean = false;
isCheckedB4: boolean = false;
isCheckedC4: boolean = false;
remarks: string = '';
  inspectorName: string = '';
toggleCheck(checkboxId: string) {
  switch (checkboxId) {
    case 'A':
      this.isCheckedA = !this.isCheckedA;
      break;
    case 'B':
      this.isCheckedB = !this.isCheckedB;
      break;
    case 'C':
      this.isCheckedC = !this.isCheckedC;
      break;
    case 'D':
      this.isCheckedD = !this.isCheckedD;
      break; 
    case 'E':
      this.isCheckedE = !this.isCheckedE;
      break;
    case 'F':
      this.isCheckedF = !this.isCheckedF;
      break;
    case 'A1':
      this.isCheckedA1 = !this.isCheckedA1;
      break;
    case 'B1':
      this.isCheckedB1 = !this.isCheckedB1;
      break; 
    case 'C1':
      this.isCheckedC1 = !this.isCheckedC1;
      break; 
    case 'D1':
      this.isCheckedD1 = !this.isCheckedD1;
      break; 
    case 'E1':
      this.isCheckedE1 = !this.isCheckedE1;
      break;       
    case 'F1':
      this.isCheckedF1 = !this.isCheckedF1;
      break; 
    case 'G1':
      this.isCheckedG1 = !this.isCheckedG1;
      break; 
    case 'H1':
      this.isCheckedH1 = !this.isCheckedH1;
      break; 
    case 'I1':
      this.isCheckedI1 = !this.isCheckedI1;
      break; 
    case 'J1':
      this.isCheckedJ1 = !this.isCheckedJ1;
      break; 
    case 'K1':
      this.isCheckedK1 = !this.isCheckedK1;
      break; 
    case 'L1':
      this.isCheckedL1 = !this.isCheckedL1;
      break; 
    case 'M1':
      this.isCheckedM1 = !this.isCheckedM1;
      break; 
    case 'A2':
      this.isCheckedA2 = !this.isCheckedA2;
      break; 
    case 'B2':
      this.isCheckedB2 = !this.isCheckedB2;
      break;
    case 'A3':
        this.isCheckedA3 = !this.isCheckedA3;
        break;
    case 'B3':
        this.isCheckedB3 = !this.isCheckedB3;
        break; 
    case 'C3':
        this.isCheckedC3 = !this.isCheckedC3;
        break;
    case 'D3':
        this.isCheckedD3 = !this.isCheckedD3;
        break; 
    case 'A4':
      this.isCheckedA4 = !this.isCheckedA4;
      break;
    case 'B4':
      this.isCheckedB4 = !this.isCheckedB4;
      break; 
    case 'C4':
      this.isCheckedC4 = !this.isCheckedC4;
      break;                 
  }
  
}


  constructor() {}

}
