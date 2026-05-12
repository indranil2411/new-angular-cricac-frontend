import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgentLayoutComponent } from '../../shared/components/agent-layout/agent-layout.component';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, AgentLayoutComponent],
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent {
  activeTab: 'open' | 'close' = 'open';
  
  chats = [
    { id: 1, name: 'Kunal Mondal', date: 'May 12, 12:43 PM', message: 'This chat has been closed by ...', initials: 'KM', active: true },
    { id: 2, name: 'Kunal Mondal', date: 'May 2, 1:27 PM', message: 'This chat has been closed by ...', initials: 'KM' },
    { id: 3, name: 'Kunal Mondal', date: 'Apr 22, 12:43 PM', message: 'This chat has been closed by ...', initials: 'KM' },
    { id: 4, name: 'Kunal Mondal', date: 'Apr 15, 9:28 AM', message: 'This chat has been closed by ...', initials: 'KM' },
    { id: 5, name: 'Kunal Mondal', date: 'Apr 9, 5:27 PM', message: 'This chat has been closed by ...', initials: 'KM' },
    { id: 6, name: 'Kunal Mondal', date: 'Mar 21, 12:39 PM', message: 'This chat has been closed by ...', initials: 'KM' },
  ];

  messages = [
    { type: 'received', sender: 'Kunal Mondal', time: '10:38 AM', text: 'hi' },
    { type: 'system', text: 'This chat has been closed by Rajni Khanna', time: '12:43 PM' },
    { type: 'system-feedback', text: 'Thank you for chatting with us! Your conversation is now closed. We value your opinion. Please rate your support experience:', time: '12:43 PM' }
  ];

  setTab(tab: 'open' | 'close') {
    this.activeTab = tab;
  }
}
