import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private mockDataPath = 'mock/duenos.json';

  constructor(private http: HttpClient) { }

  // Obtener datos del archivo mock
  getMockData(): Observable<any> {
    return this.http.get(this.mockDataPath);
  }

  // Si tienes múltiples archivos mock
  getMockFile(fileName: string): Observable<any> {
    return this.http.get(`assets/mock/${fileName}`);
  }
}