import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  protected username = '';
  protected password = '';
  protected termsAccepted = false;
  protected errorMessage = '';

  constructor(
    private readonly loginService: LoginService,
    private readonly router: Router,
  ) {}

  onLoginSubmit(): void {
    if (!this.termsAccepted) {
      this.errorMessage = 'You must agree to the Terms & Conditions.';
      return;
    }

    if (this.loginService.login(this.username, this.password)) {
      this.router.navigate(['/Version_4.1']);
    } else {
      this.errorMessage = 'Invalid username or password.';
    }
  }
}
