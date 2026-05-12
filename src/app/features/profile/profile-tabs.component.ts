import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="animate-fadeIn">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-700">First Name</label>
          <input type="text" [value]="user?.firstName" 
            class="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium" 
            placeholder="Kunal">
        </div>
        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-700">Last Name</label>
          <input type="text" [value]="user?.lastName" 
            class="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium" 
            placeholder="Mondal">
        </div>
        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-700">Email ID</label>
          <input type="email" [value]="user?.email" 
            class="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium" 
            placeholder="kunal@example.com">
        </div>
        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-700">Phone Number</label>
          <input type="text" [value]="user?.mobileNo" 
            class="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium" 
            placeholder="7044226201">
        </div>
        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-700">Whatsapp No</label>
          <input type="text" [value]="user?.whatsappNumberForQuestions" 
            class="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium" 
            placeholder="7044226201">
        </div>
      </div>

      <div class="flex justify-end mt-8">
        <button class="rounded-md bg-orange-500 px-8 py-3 text-white font-medium hover:bg-orange-600 transition-colors shadow-sm active:scale-95 uppercase text-sm tracking-wide">
          UPDATE MY DETAILS
        </button>
      </div>
    </div>
  `
})
export class UserDetailsComponent {
  @Input() user: any;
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
