import { Component, Input, Output, EventEmitter, OnInit, signal, computed, HostListener, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { countryCodes } from '../../../../environments/countryCodes';
import { isValidPhoneNumber, parsePhoneNumber, CountryCode } from 'libphonenumber-js';

@Component({
  selector: 'app-intl-phone-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-1.5">
      <label *ngIf="label" class="text-sm font-medium text-gray-700">
        {{ label }} <span *ngIf="required" class="text-red-500">*</span>
      </label>
      
      <div class="relative group">
        <div class="flex items-center w-full rounded-lg border border-gray-200 bg-[#F9FAFB] focus-within:ring-2 focus-within:ring-orange-500/20 focus-within:border-orange-500 transition-all duration-200 overflow-hidden h-[50px]">
          <!-- Country Selector Button -->
          <button type="button" 
            (click)="toggleDropdown($event)"
            class="flex items-center gap-2 px-4 h-full hover:bg-gray-100 transition-colors border-r border-gray-100 min-w-[110px]">
            <img [src]="'https://flagpedia.net/data/flags/w580/' + selectedCountry().code.toLowerCase() + '.png'" 
              class="w-6 h-4 object-cover rounded-[2px] shadow-sm" 
              [alt]="selectedCountry().name">
            <span class="text-sm font-medium text-gray-600">{{ selectedCountry().dial_code }}</span>
            <svg class="w-4 h-4 text-gray-400 transition-transform duration-200" 
              [class.rotate-180]="isDropdownOpen" 
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          
          <!-- Phone Number Input -->
          <input type="text" 
            [ngModel]="value" 
            (ngModelChange)="onNumberChange($event)"
            class="flex-1 bg-transparent px-4 py-3 focus:outline-none text-sm font-medium text-gray-800 placeholder:text-gray-400 placeholder:font-normal" 
            [placeholder]="placeholder">
        </div>

        <!-- Country Dropdown -->
        <div *ngIf="isDropdownOpen" 
          class="absolute z-50 mt-2 w-72 max-h-80 overflow-hidden bg-white border border-gray-200 rounded-xl shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div class="sticky top-0 bg-white p-3 border-b border-gray-100">
            <div class="relative">
              <input type="text" 
                [(ngModel)]="searchQuery" 
                (ngModelChange)="filterCountries()" 
                placeholder="Search country..." 
                class="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 bg-gray-50">
              <svg class="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
          </div>
          <div class="overflow-y-auto max-h-[240px] custom-scrollbar">
            <div *ngFor="let country of filteredCountries()" 
              (click)="selectCountry(country)" 
              class="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors group">
              <img [src]="'https://flagpedia.net/data/flags/w580/' + country.code.toLowerCase() + '.png'" 
                class="w-6 h-4 object-cover rounded-[2px] shadow-sm group-hover:scale-105 transition-transform" 
                [alt]="country.name">
              <span class="text-sm font-medium text-gray-700 flex-1">{{ country.name }}</span>
              <span class="text-sm text-gray-400 font-medium">{{ country.dial_code }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Error Message -->
      <p *ngIf="isInvalid" class="text-xs text-red-500 mt-1 flex items-center gap-1 animate-in slide-in-from-top-1">
        <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path>
        </svg>
        Invalid phone number
      </p>
    </div>
  `,
  styles: [`
    .custom-scrollbar::-webkit-scrollbar {
      width: 6px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: #f1f1f1;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: #e2e2e2;
      border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: #d1d1d1;
    }
  `]
})
export class InternationalPhoneInputComponent implements OnInit {
  @Input() label: string = '';
  @Input() required: boolean = false;
  @Input() placeholder: string = 'Enter number';
  @Input() value: string = '';
  @Input() defaultCountry: string = 'IN';

  @Output() valueChange = new EventEmitter<string>();
  @Output() validityChange = new EventEmitter<boolean>();

  selectedCountry = signal<any>(null);
  isDropdownOpen = false;
  searchQuery = '';
  filteredCountries = signal<any[]>(countryCodes);

  constructor(private elementRef: ElementRef) { }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isDropdownOpen = false;
    }
  }

  ngOnInit() {
    // Initialize selected country
    const initialCountry = countryCodes.find((c: any) => c.code === this.defaultCountry) || countryCodes[0];
    this.selectedCountry.set(initialCountry);

    if (this.value) {
      this.detectCountryFromValue();
    }
  }

  detectCountryFromValue() {
    if (this.value && this.value.startsWith('+')) {
      try {
        const phoneNumber = parsePhoneNumber(this.value);
        if (phoneNumber) {
          const country = countryCodes.find((c: any) => c.code === phoneNumber.country);
          if (country) {
            this.selectedCountry.set(country);
          }
        }
      } catch (e) { }
    }
  }

  toggleDropdown(event: Event) {
    event.stopPropagation();
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  selectCountry(country: any) {
    this.selectedCountry.set(country);
    this.isDropdownOpen = false;
    this.searchQuery = '';
    this.filterCountries();
    this.onNumberChange(this.value);
  }

  filterCountries() {
    const query = this.searchQuery.toLowerCase();
    this.filteredCountries.set(
      countryCodes.filter((c: any) =>
        c.name.toLowerCase().includes(query) ||
        c.dial_code.includes(query) ||
        c.code.toLowerCase().includes(query)
      )
    );
  }

  onNumberChange(val: string) {
    this.value = val;
    this.valueChange.emit(this.fullNumber);
    this.validityChange.emit(this.isValid);
  }

  get fullNumber(): string {
    if (!this.value) return '';
    if (this.value.startsWith('+')) return this.value;
    return `${this.selectedCountry().dial_code}${this.value}`;
  }

  get isValid(): boolean {
    if (!this.value) return !this.required;
    try {
      return isValidPhoneNumber(this.fullNumber, this.selectedCountry().code as CountryCode);
    } catch {
      return false;
    }
  }

  get isInvalid(): boolean {
    return !!this.value && !this.isValid;
  }
}
