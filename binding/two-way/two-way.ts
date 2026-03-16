import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-two-way',
  imports: [FormsModule],
  templateUrl: './two-way.html',
  styleUrl: './two-way.css',
})
export class TwoWay {
      name='Anu';
      age : number=21;
      isSubscribe:boolean=false;
      names='Banu';
      changename(){
        this.names="Abi";
      }
      color="violet";
      changecolor(event:any){
        this.color=event.target.value;
      }
}
