import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  name: string = '';
  surname: string = '';
  firstname: string = '';
  middlename: string = '';
  selectedOption: string = '';
  street: string = '';
  postal: string = '';
  city: string = '';
  brgy: string ='';
  Cellphone: string = '';
  bank: string = '';
  fname: string = '';
  lastname: string = '';
  versatile: string = '';
  office: string = '';
  email: string = '';
  middleinitial: string = '';
  Birthday: string = '';
  selectedCountryCode: string = "+1";
  constructor() {

    
  }
  submitForm() {
   

    // After form submission, clear input fields
    this.name = '';
    this.surname = '';
    this.firstname = '';
    this.middleinitial = '';

    this.middlename = ''
    this.selectedOption = '';
    this.street = '';
    this.postal = '';
    this.city = '';
    this.brgy = '';
    this.Cellphone = '';
    this.bank = '';
    this.fname = '';
    this.lastname = '';
    this.versatile = '';
    this.office = '';
    this.email = '';
    this.middleinitial = '';
    this.Birthday = '';
    this.selectedCountryCode = '';
  }

}
