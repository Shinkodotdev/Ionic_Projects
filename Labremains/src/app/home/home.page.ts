import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  items = [
    { imageUrl: '../../assets/icon/cict.png', label: 'College of Information Technology', url: 'https://www.facebook.com/neustcictofficial/' },
    { imageUrl: '../../assets/icon/neust.png', label: 'Nueva Ecija University of Science and Technology', url: 'https://119.93.173.77/enroll/' },
    // Add more items as needed
  ];
  tableData = [
    { subjectCode: 'CC-100', description: 'Introduction to Computing', units: 3 },
    { subjectCode: 'IT-NET01', description: 'Networking l,Fundamentals', units: 3 },
    { subjectCode: 'GE 04', description: 'Mathematicsin the Modern World ', units: 3 },
    { subjectCode: 'GE 05', description: 'Purposive Communication ', units: 3 },
    { subjectCode: 'FIL 1', description: 'Kontekswalisadong Komunikasyon sa Filipino ', units: 3 },
    { subjectCode: 'GE 07', description: 'Science, Technology and Society', units: 3 },
    { subjectCode: 'PE 1', description: 'Advanced Gymnastics', units: 2 },
    { subjectCode: 'NSTP II', description: 'National Service Training Program l ', units: 3 },
    { subjectCode: 'CC-101', description: 'Computer Programming I, Fundamentals', units: 3 },
    // Add more data as needed
  ];
  tableData1 = [
    { subjectCode: 'CC-102', description: 'Computer Programming 2, Fundamentals ', units: 3 },
    { subjectCode: 'IT-NET02', description: 'Networking 2, Advanced', units: 3 },
    { subjectCode: 'IT-WS01', description: 'Web System And Technologies l ', units: 3 },
    { subjectCode: 'GE 01', description: 'Understanding the Self ', units: 3 },
    { subjectCode: 'GE 02', description: 'Mga Babasahin HIngil sa Kasaysayan ng Pilipinas ', units: 3 },
    { subjectCode: 'FIL 2', description: 'Filipino sa Iba’t Ibang Disiplina (FILDIS)', units: 3 },
    { subjectCode: 'PE 2', description: 'Rhythmic Activities Folkdance/ Social Dances', units: 2 },
    { subjectCode: 'NSTP 12', description: 'National Service Training Program l ', units: 2 },
    // Add more data as needed
  ];
  tableData2 = [
    { subjectCode: 'CC-103', description: 'Data Structure and Algorithm', units: 3 },
    { subjectCode: 'IT-PF 01', description: 'Object-Oriented Programming 1', units: 3 },
    { subjectCode: 'IT-WS 02', description: 'Discrete Mathematics', units: 3 },
    { subjectCode: 'GE 06', description: 'Art Appreciation ', units: 3 },
    { subjectCode: 'FIL 3', description: 'Dalumat Ng/Sa Filipino (Dalumat FIL)', units: 3 },
    { subjectCode: 'PE 4', description: 'Advance Individual & Dual Sports', units: 2 },
    { subjectCode: 'IT-WS 02', description: 'Web Systems and Technologies 2 ', units: 3 },
    { subjectCode: 'GE 08', description: 'Ethics', units: 3 },
    // Add more data as needed
  ];
  tableData3 = [
    { subjectCode: 'CC-104', description: 'Information Management ', units: 3 },
    { subjectCode: 'CC-105', description: 'Application Development and Emerging Technologies ', units: 3 },
    { subjectCode: 'IT-PF 02', description: 'Object-Oriented Programming 2', units: 3 },
    { subjectCode: 'IT-MS 02', description: 'Quantitative Methods ', units: 3 },
    { subjectCode: 'GE 03', description: 'The Contemporary World ', units: 3 },
    { subjectCode: 'GE 09 ', description: 'The Life and Works of Rizal', units: 2 },
    { subjectCode: 'PE 4', description: 'Advance Team Sports', units: 2 },
    // Add more data as needed
  ];
  constructor() {}

  goToWebsite(url: string) {
    window.open(url, 'https://119.93.173.77/enroll/'); // Opens a new tab/window for the URL
  }
}
