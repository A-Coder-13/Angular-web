import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { UsersData, UserService } from '../../services/users';

@Component({
  selector: 'app-login',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email =signal('')
  password = signal('')
  
  constructor(private UserServ:UserService){}

  Login(e?:any){
    console.log(this.email())
    console.log(this.password())
    this.UserServ.GetData().subscribe((data)=>{
      const current_user = data.find(user=>user.email==this.email() && user.password==this.password())

      if (current_user){
        alert("Login Successfully")
      }else{
        alert("Invalid User Credentials")
      }
    })

  }

}
