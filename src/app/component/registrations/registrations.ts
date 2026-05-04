import { Component, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { UsersData, UserService } from '../../services/users';

@Component({
  selector: 'app-registrations',
  imports: [RouterLink],
  templateUrl: './registrations.html',
  styleUrl: './registrations.css',
})
export class Registrations {
  first_name = signal("");
  last_name = signal("");
  email = signal("");
  password = signal("");

  constructor(private userService:UserService){}


  create(e?:any){
    this.userService.GetData().subscribe((data)=>{
      const cur_user = data.find(user=>user.email==this.email())

      if(cur_user){
        alert("User Already Exist")
        return 
      }
    
    const userObj:UsersData ={
      first_name:this.first_name(),
      last_name:this.last_name(),
      email:this.email(),
      password:this.password()
    }

    this.userService.postData(userObj).subscribe(()=>{
      console.log("user Created")
    })

    this.first_name.set('')
    this.last_name.set('')
    this.email.set('')
    this.password.set('')
  })
  }
}
