import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { subscribe } from 'diagnostics_channel';
import { Auth } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  private authService=inject(Auth)

  loginForm=new FormGroup({
    email:new FormControl("", [Validators.email, Validators.required]),
    password: new FormControl("", Validators.required)
  })

 funIngresar(){
  const formValue = this.loginForm.value;

  const loginPayload = {email: formValue.email, password: formValue.password 
  };
  
  this.authService.loginConNest(loginPayload).subscribe(
    (res)=>{
      console.log(res);
    },
    (error)=>{
      console.log(error);
    //alert("Ingresando...")
    }
  )
  }
}