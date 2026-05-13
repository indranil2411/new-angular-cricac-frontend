import { Component, Input } from '@angular/core';
import { SharedModule } from '../../shared.module';

@Component({
    selector: 'app-invester-header',
    standalone: true,
    imports: [SharedModule],
    template: `
    <!-- Hero Section -->
    <section class="flex flex-col items-center bg-[#F9FDFD] px-6 py-12 md:flex-row md:px-16 md:py-32">
        <div class="w-full md:w-1/2 md:pr-12">
            <h1 class="mb-8 text-[44px] leading-[1.2] md:text-[56px] font-light text-[#2E3337]">
                {{title}}
            </h1>
            <button>
                PARTNER WITH US
            </button>
        </div>
        <div class="mt-12 w-full md:mt-0 md:w-1/2 flex justify-center">
            <div class="relative w-full max-w-lg">
                <!-- Simplified representation of the complex background circles -->
                <div class="absolute inset-0 rounded-full bg-[#F0FBFF] opacity-50"></div>
                <img [src]="imageURL" alt="Hero Illustration" class="relative z-10 w-full" />
            </div>
        </div>
    </section>
    `,
})
export default class InvesterHeaderComponent {

    @Input() title : string = '';
    @Input() imageURL : string = '/assets/img/user/hero-main-img.png';

 }
