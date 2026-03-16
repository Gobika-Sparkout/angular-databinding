import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-attribute',
  imports: [FormsModule],
  templateUrl: './attribute.html',
  styleUrl: './attribute.css',
})
export class Attribute {
  isDisabled=true;
  //class-binding:add r remove css class on html dynamically based on component variable or expression
  isHighlighted=true;
  //ngclass:add multiple classes
  isActive=true;
  hasError=false;
}
