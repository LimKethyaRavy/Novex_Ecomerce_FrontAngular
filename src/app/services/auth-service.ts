import { Injectable } from '@angular/core';
import { User } from '../model/User';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private userKey = 'users';
  private currentUser = 'currentUser';

  getUsers(): User[]{

    return JSON.parse(localStorage.getItem(this.userKey) || '[]');


  }

    register(user: User): boolean {

      const users = this.getUsers();

      const existUser = users.find(u => u.email === user.email);

      if (existUser) {

        return false; 
      }

      users.push(user);
      localStorage.setItem(this.userKey, JSON.stringify(users));
      return true;
    }



    login(email: string, password: string): boolean {

      const users = this.getUsers();

      const user = users.find(u => u.email === email && u.password === password);

      if (!user) {

        return false;


      }

      localStorage.setItem(this.currentUser, JSON.stringify(user));
      return true;


    }

    getCurrentUser(): User | null {

      const user = localStorage.getItem(this.currentUser);

      return user ? JSON.parse(user) : null;



    }

    isLoggedIn(): boolean {
      
  return this.getCurrentUser() !== null;
}

    logOut(): void {

      localStorage.removeItem(this.currentUser);
    }


  }





