import { Component, Input, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { parsePhoneNumber, isValidPhoneNumber, CountryCode } from 'libphonenumber-js';
import { PhonePipe } from '../../shared/pipes/phone.pipe';
import { InternationalPhoneInputComponent } from '../../shared/components/intl-phone-input/intl-phone-input.component';

@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [CommonModule, FormsModule, InternationalPhoneInputComponent],
  template: `
    <div class="animate-fadeIn">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-700">First Name</label>
          <input type="text" [(ngModel)]="firstName" 
            class="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium" 
            placeholder="First Name">
        </div>
        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-700">Last Name</label>
          <input type="text" [(ngModel)]="lastName" 
            class="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium" 
            placeholder="Last Name">
        </div>
        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-700">Email ID</label>
          <input type="email" [(ngModel)]="email" 
            class="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium" 
            placeholder="Email ID">
        </div>
        <div class="col-span-1 md:col-span-1">
          <app-intl-phone-input 
            label="Mobile Number" 
            [required]="true"
            [value]="mobileNo()"
            (valueChange)="mobileNo.set($event)"
            (validityChange)="isMobileValid.set($event)">
          </app-intl-phone-input>
        </div>
        <div class="col-span-1 md:col-span-1">
          <app-intl-phone-input 
            label="Whatsapp No" 
            [required]="true"
            [value]="whatsappNo()"
            (valueChange)="whatsappNo.set($event)"
            (validityChange)="isWhatsappValid.set($event)">
          </app-intl-phone-input>
        </div>
      </div>

      <div class="flex justify-end mt-8">
        <button [disabled]="!isFormValid()" 
          class="disabled:opacity-50 disabled:cursor-not-allowed rounded-md bg-orange-500 px-8 py-3 text-white font-medium hover:bg-orange-600 transition-colors shadow-sm active:scale-95 uppercase text-sm tracking-wide">
          UPDATE MY DETAILS
        </button>
      </div>
    </div>
  `
})
export class UserDetailsComponent {
  private _user: any;
  @Input() set user(value: any) {
    this._user = value;
    if (value) {
      this.firstName.set(value.firstName || '');
      this.lastName.set(value.lastName || '');
      this.email.set(value.email || '');
      this.mobileNo.set(value.mobileNo || '');
      this.whatsappNo.set(value.whatsappNumberForQuestions || '');
    }
  }
  get user() { return this._user; }

  firstName = signal('');
  lastName = signal('');
  email = signal('');
  mobileNo = signal('');
  whatsappNo = signal('');

  isMobileValid = signal(true);
  isWhatsappValid = signal(true);

  isFormValid = computed(() => {
    return this.isMobileValid() && this.isWhatsappValid() && this.firstName() && this.lastName() && this.email();
  });
}

@Component({
  selector: 'app-company-details',
  standalone: true,
  template: `<div class="p-8 text-center text-gray-400 font-medium animate-fadeIn">Company Details Content Coming Soon...</div>`
})
export class CompanyDetailsComponent { }

@Component({
  selector: 'app-bank-details',
  standalone: true,
  template: `<div class="p-8 text-center text-gray-400 font-medium animate-fadeIn">Bank Details Content Coming Soon...</div>`
})
export class BankDetailsComponent { }

@Component({
  selector: 'app-documents',
  standalone: true,
  template: `<div class="p-8 text-center text-gray-400 font-medium animate-fadeIn">Documents Content Coming Soon...</div>`
})
export class DocumentsComponent { }

@Component({
  selector: 'app-transactions',
  standalone: true,
  template: `<div class="p-8 text-center text-gray-400 font-medium animate-fadeIn">Transactions Content Coming Soon...</div>`
})
export class TransactionsComponent { }

@Component({
  selector: 'app-download-mou',
  standalone: true,
  template: `<div class="p-8 text-center text-gray-400 font-medium animate-fadeIn">Download MOU Content Coming Soon...</div>`
})
export class DownloadMouComponent { }
