import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, Router, RouterModule } from "@angular/router";
import { CommonModule } from '@angular/common';
import { AuthService } from '../../service/user-auth';


@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, CommonModule,RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

   constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  logout(): void {
  this.authService.logout(); 
  this.router.navigate(['/Login']);
  }
}
