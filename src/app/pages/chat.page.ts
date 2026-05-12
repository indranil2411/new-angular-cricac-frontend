import { Component } from '@angular/core';
import { ChatComponent } from '../features/chat/chat.component';

@Component({
  standalone: true,
  imports: [ChatComponent],
  template: `<app-chat></app-chat>`,
})
export default class ChatPage {}
