import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';



export interface UsersData{
  id?: number | string;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}



@Injectable({
  providedIn: 'root',
})



export class UserService {
  url:string = 'http://localhost:3000/users'

  constructor(private http:HttpClient){}

  postData(userObj:UsersData){
    return this.http.post<UsersData>(this.url,userObj);
  }

  GetData():Observable<UsersData[]>{
    return this.http.get<UsersData[]>(this.url)
  }
}
