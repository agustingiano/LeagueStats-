import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; 
import { BehaviorSubject, Observable } from 'rxjs'; 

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

  getMatchs(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
  
  sumarHonor(cantidad: number) {
    this._honorTotal += cantidad;
    this._honorSubject.next(this._honorTotal); 
  }
  actualizarPartido(match: any): Observable<any> {
    const urlConId = `${this.apiUrl}/${match.id}`;
    return this.http.put(urlConId, match);
}
    getEstadisticas(): Observable<any[]> {
    return this.http.get<any[]>(this.statsUrl);
  }
  agregarPartido(partida: any): Observable<any> {
    return this.http.post(this.apiUrl, partida);
  }
}
