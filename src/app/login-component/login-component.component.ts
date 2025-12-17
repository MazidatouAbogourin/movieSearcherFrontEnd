import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { LoginServiceService } from '../../core/login-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-component',
  templateUrl: './login-component.component.html',
  styleUrl: './login-component.component.scss'
})
export class LoginComponentComponent {
  loginForm = new FormGroup({
    username: new FormControl('', [Validators.required,  Validators.minLength(3)]),
    password : new FormControl('', [Validators.required, Validators.minLength(5)])

  });
  constructor(private http : HttpClient, private loginService: LoginServiceService, private route: Router){}
  get username() : string{
    return this.loginForm.get('username')?.value ?? " "
  }
   get password() : string{
    return this.loginForm.get('password')?.value ?? " "
  }
  onLogin(){
    if(!this.username || !this.password){
      this.loginForm.markAllAsTouched();
      return
    }
    console.log(this.username, this.password)
    this.loginService.login(this.username, this.password).subscribe({
      next : (res: any)=>{
        if(res.user){
          this.route.navigate(['search'])


        }

      },
      error: (err: any)=>{
         const message =
        err?.error?.message || 'Login failed. Please try again.';
        window.alert(message)

      }
    })

  }

}
