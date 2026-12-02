import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth-service';
import { Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { User } from '../../../model/User';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  fullname = '';
  email = '';
  password = '';
  confirmPassword = '';


  constructor(

    private AuthService: AuthService,
    private router: Router

  ) {}

  register(): void {

    if(this.password !== this.confirmPassword) {

        Swal.fire({
              icon: 'error',
              title: 'Fail to register',
              text: 'incorrect confirm password',
              showConfirmButton: true,
       });

       return;
      }

       const newUser: User = {
      id: Date.now(),
      full_name: this.fullname,
      email: this.email,
      password: this.password,
      avatarUrl: 'https://example.com/avatar.jpg'
    }



    

    const success = this.AuthService.register(newUser);

    

    if(success) {

       Swal.fire({
              icon: 'success',
              title: 'Register successful',
              showConfirmButton: false,
              timer: 1500,
       });

       this.router.navigate(['/login']);
      
    } else {

       Swal.fire({
              icon: 'error',
              title: 'Fail to register',
              text: 'Email already exists',
              showConfirmButton: true,
       });
      }

  }

}
