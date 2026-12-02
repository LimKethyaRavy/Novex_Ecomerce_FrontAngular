import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth-service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import {FormsModule, NgModel} from '@angular/forms';
import {RouterLink} from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  login(): void {
    const success = this.authService.login(this.email, this.password);

    if (success) {
      Swal.fire({
        icon: 'success',
        title: 'login successful',
        showConfirmButton: false,
        timer: 1500,
      });

      this.router.navigate(['/']);
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Fail to login',
        text: 'Login failed please try again',
        showConfirmButton: true,
      });
    }
  }
}
