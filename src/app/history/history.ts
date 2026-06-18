import { Component } from '@angular/core';
import { MatchList } from '../match-list/match-list';
import { StatsInvocadorComponent } from '../stats-invocador/stats-invocador'; 

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [MatchList, StatsInvocadorComponent], 
  templateUrl: './history.html',
  styleUrl: './history.scss',
})
export class History {}