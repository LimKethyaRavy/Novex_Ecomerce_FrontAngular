import { Component } from '@angular/core';
import { User } from '../../model/User';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-account',
  imports: [],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account {


  user: User | null = null;

  constructor(

    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
  }
  
  logout(): void {
    this.authService.logOut();
    this.router.navigate(['/login']);
  }




}
