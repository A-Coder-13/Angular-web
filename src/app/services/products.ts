import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';



export interface productsData{
  id?: number;
  name: string;
  slug: string;
  price: number;
  sub_category_id: number;
  image: string;
  label: 'new' | 'limites' | null;
  is_active: boolean;
}

export interface sub_cat_data{
  id:number;
  name:string;
  slug:string;
  main_category_id: number;
  is_active: Boolean
}



@Injectable({
  providedIn: 'root',
})



export class UserService {
  ApiUrl:string = 'http://localhost:3000/'

  constructor(private http:HttpClient){}

  GetSubCat():Observable<sub_cat_data[]>{
    return this.http.get<sub_cat_data[]>(this.ApiUrl+"sub_categories");
  }

  postProd(prodobj:productsData){
    return this.http.post<productsData>(this.ApiUrl+"users" ,prodobj);
  }

  GetProd():Observable<productsData[]>{
    return this.http.get<productsData[]>(this.ApiUrl+ "users")
  }
}
