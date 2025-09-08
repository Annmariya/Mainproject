import { Component,Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css'
})
export class Card {
  @Input() card :any={
    id:'',
    title:'',
    description:"",
    image:" " ,
    price:0,
    category:""
 
};

}
