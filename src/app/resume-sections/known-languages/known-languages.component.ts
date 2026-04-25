import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-known-languages',
  templateUrl: './known-languages.component.html',
  styleUrls: ['./known-languages.component.css']
})
export class KnownLanguagesComponent implements OnInit {

  languages: string[] = ['Tamil', 'English']

  constructor() { }

  ngOnInit(): void {
  }

}
