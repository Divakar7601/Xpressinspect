import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email = '';
  password = '';
  rememberMe = false;
  message = '';

  constructor(private http: HttpClient, private router: Router) {}

  onLogin() {
    // 🔹 Validate form
    if (!this.email || !this.password) {
      this.message = '⚠️ Please enter both email and password.';
      return;
    }

    const url = 'https://cognito-idp.ap-south-1.amazonaws.com/';
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-amz-json-1.1',
      'X-Amz-Target': 'AWSCognitoIdentityProviderService.InitiateAuth'
    });

    const body = {
      AuthParameters: {
        USERNAME: this.email,
        PASSWORD: this.password
      },
      AuthFlow: 'USER_PASSWORD_AUTH',
      ClientId: environment.cognito.clientId // ✅ uses environment variable
    };

    // 🔹 Call Cognito API
    this.http.post<any>(url, body, { headers }).subscribe({
      next: (res) => {
        console.log('✅ Cognito response:', res);

        if (!res.AuthenticationResult) {
          this.message = '❌ Login failed: Invalid credentials or unconfirmed user.';
          return;
        }

        const auth = res.AuthenticationResult;

        // ✅ Store tokens locally
        localStorage.setItem('accessToken', auth.AccessToken);
        localStorage.setItem('idToken', auth.IdToken);
        localStorage.setItem('refreshToken', auth.RefreshToken);

        // ✅ Optionally remember email
        if (this.rememberMe) {
          localStorage.setItem('rememberedEmail', this.email);
        } else {
          localStorage.removeItem('rememberedEmail');
        }


        this.message = '✅ Login successful! Redirecting...';

    
        setTimeout(() => {
          this.router.navigate(['/Dashboard']); 
        }, 1000);
      },
      error: (err) => {
        console.error('❌ Login error:', err);
        this.message =
          '❌ Login failed: ' +
          (err.error?.message || 'Check your credentials or user status.');
      }
    });
  }
}
