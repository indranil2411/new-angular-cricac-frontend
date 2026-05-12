import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  success(title: string, text: string = '') {
    Swal.fire({
      icon: 'success',
      title: title,
      text: text,
      confirmButtonColor: '#FF6525',
      timer: 3000,
      timerProgressBar: true
    });
  }

  error(title: string, text: string = '') {
    Swal.fire({
      icon: 'error',
      title: title,
      text: text,
      confirmButtonColor: '#FF6525'
    });
  }

  warning(title: string, text: string = '') {
    Swal.fire({
      icon: 'warning',
      title: title,
      text: text,
      confirmButtonColor: '#FF6525'
    });
  }

  info(title: string, text: string = '') {
    Swal.fire({
      icon: 'info',
      title: title,
      text: text,
      confirmButtonColor: '#FF6525'
    });
  }

  toast(title: string, icon: 'success' | 'error' | 'warning' | 'info' = 'success') {
    const Toast = Swal.mixin({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer)
        toast.addEventListener('mouseleave', Swal.resumeTimer)
      }
    });

    Toast.fire({
      icon: icon,
      title: title
    });
  }
}
