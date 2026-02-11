import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Camel } from '../models/camel.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CamelService {
    private url = environment.apiUrl;

    constructor(private http: HttpClient) { }

    getCamels(): Observable<Camel[]> { return this.http.get<Camel[]>(this.url); }
    create(camel: Camel): Observable<Camel> { return this.http.post<Camel>(this.url, camel); }
    update(id: number, camel: Camel): Observable<void> { return this.http.put<void>(`${this.url}/${id}`, camel); }
}