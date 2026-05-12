import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavbarComponent } from '../shared/components/navbar/navbar.component';
import { FooterComponent } from '../shared/components/footer/footer.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, NavbarComponent, FooterComponent],
  template: `
    <div class="min-h-screen bg-[#F0F7FC] flex flex-col font-sans">
      <app-navbar />
      
      <main class="flex-grow flex items-center justify-center p-4 md:p-8">
        <div class="w-full max-w-5xl bg-white rounded-xl shadow-lg flex flex-col md:flex-row overflow-hidden min-h-[600px]">
          
          <!-- Form Section -->
          <div class="w-full md:w-[45%] p-10 md:p-14 flex flex-col">
            <div class="mb-10">
              <img src="/assets/img/svg/crizac-logo.svg" alt="Crizac Logo" class="h-14 w-fit" />
            </div>
            
            <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-6">
              <div class="space-y-2">
                <label class="block text-[14px] font-medium text-[#2E3337]">
                  E-mail Address
                </label>
                <input 
                  type="email" 
                  formControlName="email"
                  placeholder="Enter e-mail address"
                  class="w-full px-4 py-3 rounded-md border border-[#E0E6EA] bg-[#F0F7FC] focus:outline-none focus:ring-1 focus:ring-[#FF6525] transition-all placeholder:text-gray-400 text-sm"
                />
              </div>

              <div class="space-y-2">
                <label class="block text-[14px] font-medium text-[#2E3337]">
                  Password
                </label>
                <div class="relative">
                  <input 
                    [type]="hidePassword() ? 'password' : 'text'" 
                    formControlName="password"
                    placeholder="Enter password"
                    class="w-full px-4 py-3 rounded-md border border-[#E0E6EA] bg-[#F0F7FC] focus:outline-none focus:ring-1 focus:ring-[#FF6525] transition-all placeholder:text-gray-400 text-sm"
                  />
                  <div
                    (click)="togglePassword()"
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    <svg *ngIf="hidePassword()" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" /></svg>
                    <svg *ngIf="!hidePassword()" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.644C3.483 8.653 7.142 5.5 12 5.5c4.858 0 8.517 3.153 9.964 6.178.112.233.112.465 0 .698C20.517 15.347 16.858 18.5 12 18.5c-4.858 0-8.517-3.153-9.964-6.178Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
</div>
                </div>
              </div>

              <div class="flex items-center justify-between pt-2">
                <label class="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" formControlName="rememberMe" class="w-4 h-4 rounded border-gray-300 text-[#FF6525] focus:ring-[#FF6525]" />
                  <span class="text-[13px] font-medium text-[#2E3337]">Remember Me</span>
                </label>
                <a href="#" class="text-[12px] font-bold text-[#005082] uppercase tracking-wide">Forgotten Password?</a>
              </div>

              <button 
                type="submit" 
                [disabled]="loginForm.invalid"
                class="w-full py-4 bg-[#FF6525] hover:bg-[#e55a21] text-white rounded-md text-[14px] font-bold uppercase tracking-wider transition-colors shadow-md"
              >
                AGENT LOGIN
              </button>

              <div class="pt-8 flex items-center justify-between text-[12px]">
                <span class="font-bold text-[#2E3337] uppercase tracking-wide">Don't have an account?</span>
                <a href="#" class="font-bold text-[#005082] uppercase tracking-wide">Get Started</a>
              </div>
            </form>
          </div>

          <!-- Image Section -->
          <div class="hidden md:flex w-full md:w-[55%] bg-[#FBFDFE] border-l border-[#E0E6EA] flex-col relative overflow-hidden">
            <div class="p-12 pb-0 relative z-10">
              <p class="text-[14px] font-medium text-[#2E3337] mb-1">Welcome to</p>
              <p class="text-[24px] font-bold text-[#005082]">The Crizac Limited Portal</p>
            </div>
            <div class="flex-grow relative mt-auto">
              <img src="/assets/img/login_images/login_page_5.png" alt="Portal Illustration" 
                   class="absolute bottom-0 left-0 w-full object-contain object-bottom" />
            </div>
          </div>

        </div>
      </main>

      <app-footer />
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export default class LoginPage {
  loginForm: FormGroup;
  hidePassword = signal(true);

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  togglePassword() {
    this.hidePassword.update(v => !v);
  }

  onSubmit() {
    if (this.loginForm.valid) {
      console.log('Login attempt:', this.loginForm.value);
    }
  }
}
