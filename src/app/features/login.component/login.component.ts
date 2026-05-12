import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';
import { AuthenticationService } from '../../core/services/auth/authentication.service';
import { LocalStorageService } from '../../core/services/localStorage/localStorage.service';
import { NavigationService } from '../../core/services/navigation/navigation.service';

@Component({
  selector: 'app-login-component',
  imports: [SharedModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  loginForm: FormGroup;
  hidePassword = signal(true);
  loading = signal(false);

  constructor(
    private fb: FormBuilder,
    private authService: AuthenticationService,
    private localStorageService: LocalStorageService,
    private navigationService: NavigationService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [true]
    });
  }

  togglePassword() {
    this.hidePassword.update((v: any) => !v);
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.loading.set(true);
      const payload = {
        email: this.loginForm.value.email,
        password: this.loginForm.value.password
      };

      this.authService.login(payload).subscribe({
        next: (res: any) => {
          this.loading.set(false);
          if (res?.data?.accessToken) {
            this.localStorageService.setKey('access_token', res.data.accessToken);
            this.localStorageService.setUser(res.data.user || res.data);
            
            if (res.data.refreshToken) {
              this.localStorageService.setRefreshKey(res.data.refreshToken);
            }

            this.navigationService.routeToPath('/dashboard');
          }
        },
        error: (err: any) => {
          this.loading.set(false);
          console.error('Login error:', err);
          alert(err.error?.message || 'Login failed. Please check your credentials.');
        }
      });
    }
  }

}
