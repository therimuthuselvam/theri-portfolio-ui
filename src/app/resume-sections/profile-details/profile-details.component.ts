import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile-details',
  templateUrl: './profile-details.component.html',
  styleUrls: ['./profile-details.component.css']
})
export class ProfileDetailsComponent implements OnInit {

  name: string = 'Theri Muthu Selvam';
  designation: string = 'Java Full-Stack Developer';


  constructor() { }

  ngOnInit(): void {
  }

}
