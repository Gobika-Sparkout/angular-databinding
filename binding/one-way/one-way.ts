import { Component } from '@angular/core';

@Component({
  selector: 'app-one-way',
  imports: [],
  templateUrl: './one-way.html',
  styleUrl: './one-way.css',
})
export class OneWay {
    title : string ='Welcome to angular one-way databinding';
    username : string='Anu';
    isReadOnly :boolean=true;
    buttoncolor : string='lightblue';
    showmessage(){
      alert("Button clicked!");
    }
    logInput(value : string){
      console.log('user type',value);
    }
}
