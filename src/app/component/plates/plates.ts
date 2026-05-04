import { Component, signal} from '@angular/core';
import { PlatesData, PlatesService } from '../../services/plates';

@Component({
  selector: 'app-plates',
  imports: [],
  templateUrl: './plates.html',
  styleUrl: './plates.css',
})
export class Plates {
  PlatesData = signal<PlatesData[]>([])

  constructor(private platesservices: PlatesService){
    this.get()
  }
  get(){
    this.platesservices.getPlates().subscribe((data)=>{
      this.PlatesData.set(data)
    })
  }
}
