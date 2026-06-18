import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; 
import { BehaviorSubject, Observable } from 'rxjs'; 
import { MatchList } from './match-list/match-list';
import { Matchs } from './match-list/match';
import { invocador} from './stats-invocador/invocador';
@Injectable({
  providedIn: 'root'
})
export class InvocadorService {
  
  
  private apiUrl = 'https://6a33698fc6ca2aee43862e8f.mockapi.io/matchs';
private statsUrl = 'https://6a33698fc6ca2aee43862e8f.mockapi.io/stats';
 
private _honorTotal: number = 0;
  private _honorSubject: BehaviorSubject<number> = new BehaviorSubject(0);
  public honorTotal: Observable<number> = this._honorSubject.asObservable();


  constructor(private http: HttpClient) { }

  getMatchs(): Observable<Matchs[]> {
    return this.http.get<Matchs[]>(this.apiUrl);
  }

  getEstadisticas(): Observable<invocador[]> {
    return this.http.get<invocador[]>(this.statsUrl);
  }

  agregarPartido(partida: Matchs): Observable<MatchList> {
    return this.http.post<MatchList>(this.apiUrl, partida);
  }

  actualizarPartido(partida: Matchs): Observable<MatchList> {
    const urlConId = `${this.apiUrl}/${partida.id}`;
    return this.http.put<MatchList>(urlConId, partida);
  }

  sumarHonor(cantidad: number) {
    this._honorTotal += cantidad;
    this._honorSubject.next(this._honorTotal); 
  }
}
