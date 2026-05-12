import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';
import { AuthenticationService } from '../../core/services/auth/authentication.service';
import { LocalStorageService } from '../../core/services/localStorage/localStorage.service';
import { NavigationService } from '../../core/services/navigation/navigation.service';
import { CookieService } from '../../core/services/cookie/cookie.service';
import { environment } from '../../../environments/environment';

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
  showCaptcha = signal(false);
  captchaValue = signal('');
  enteredCaptcha = signal('');
  captchaVerified = signal(false);
  tenantId = '1';

  constructor(
    private fb: FormBuilder,
    private authService: AuthenticationService,
    private localStorageService: LocalStorageService,
    private navigationService: NavigationService,
    private cookieService: CookieService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [true],
      trustedDevice: [false],
      isCheckedTandC: [false]
    });

    this.generateCaptcha();
  }

  generateCaptcha() {
    const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let result = '';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    this.captchaValue.set(result);
  }

  onEmailBlur() {
    const email = this.loginForm.get('email')?.value;
    if (email && this.loginForm.get('email')?.valid) {
      this.authService.termsAndCondition(email, this.tenantId).subscribe({
        next: (res: any) => {
          if (res?.data?.termsAndCondition === 'true' || res?.data?.termsAndCondition === true) {
            this.showCaptcha.set(true);
          } else {
            this.showCaptcha.set(false);
            this.captchaVerified.set(true);
          }
        },
        error: () => {
          this.showCaptcha.set(false);
        }
      });
    }
  }

  checkCaptcha() {
    if (this.enteredCaptcha().toLowerCase() === this.captchaValue().toLowerCase()) {
      this.captchaVerified.set(true);
    } else {
      alert('Invalid Captcha. Please try again.');
      this.generateCaptcha();
      this.enteredCaptcha.set('');
    }
  }

  togglePassword() {
    this.hidePassword.update((v: boolean) => !v);
  }

  async onSubmit() {
    if (this.loginForm.invalid) return;

    if (this.showCaptcha() && !this.captchaVerified()) {
      alert('Please verify the Captcha first.');
      return;
    }

    this.loading.set(true);
    const formValues = this.loginForm.getRawValue();
    const deviceToken = this.getOrCreateDeviceToken();

    const payload = {
      email: formValues.email,
      password: formValues.password,
      security: formValues.rememberMe,
      tenantId: this.tenantId,
      currentVersion: '1.0.0', // Environment version
      isRemembered: formValues.rememberMe,
      trustDevice: formValues.trustedDevice,
      deviceToken: deviceToken,
      deviceData: this.getDeviceInfo(),
      captchaCorrect: this.captchaVerified(),
      isCheckedTandC: formValues.isCheckedTandC
    };

    this.authService.loginV2(payload).subscribe({
      next: (res: any) => {
        if (res?.data?.foundDevice === false) {
          this.loading.set(false);
          this.showCaptcha.set(true);
          this.captchaVerified.set(false);
          return;
        }

        if (res?.statusCode === 200 && res?.data?.token) {
          const details = res.data;
          this.cookieService.setCookie('ref_token', details.refreshToken, payload.isRemembered ? 30 : 1);
          this.finalizeLogin(details);
        } else {
          this.loading.set(false);
          alert(res?.data || 'Login failed.');
        }
      },
      error: (err: any) => {
        this.loading.set(false);
        alert(err.error?.message || 'Something went wrong during login.');
      }
    });
  }

  private finalizeLogin(details: any) {
    this.authService.getAccessToken(this.cookieService.getCookie('ref_token') || '').subscribe({
      next: (res: any) => {
        if (res.statusCode === 200) {
          const token = res?.data?.accessToken;
          this.localStorageService.setKey('access_token', token);
          this.postLoginActions(details);
        } else {
          this.loading.set(false);
          alert('Failed to obtain access token.');
        }
      },
      error: () => {
        this.loading.set(false);
        alert('Authentication failed.');
      }
    });
  }

  private postLoginActions(details: any) {
    this.localStorageService.setUser(details);
    this.localStorageService.setKey('loginTime', JSON.stringify({ time: new Date().getTime() }));
    
    // In production, we use window.location.replace to ensure a clean state
    // For this experimental project, we'll use the navigation service
    this.navigationService.routeToPath('/dashboard');
    this.loading.set(false);
  }

  private getOrCreateDeviceToken(): string {
    let token = this.cookieService.getCookie('deviceToken');
    if (!token) {
      token = Math.random().toString(36).substring(2) + Date.now().toString(36);
      this.cookieService.setCookie('deviceToken', token, 365);
    }
    return token;
  }

  private getDeviceInfo() {
    return {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      screenResolution: `${window.screen.width}x${window.screen.height}`,
      language: navigator.language
    };
  }
}
