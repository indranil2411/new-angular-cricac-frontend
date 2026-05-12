import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Player } from '../models/player.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CricketService {
  constructor(private api: ApiService) {}

  getPlayers(): Observable<Player[]> {
    return this.api.get<Player[]>('/api/v1/players');
  }
}
