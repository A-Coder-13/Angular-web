import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';



export interface PlatesData{
  id: number;
  type: string;
  title: string;
  size: string;
  price: number;
  description:string;
}



@Injectable({
  providedIn: 'root',
})



export class PlatesService {
  url:string = 'http://localhost:3000/plates'

  constructor(private http:HttpClient){}

  getPlates():Observable<PlatesData[]>{
    return this.http.get<PlatesData[]>(this.url)
  }
}
