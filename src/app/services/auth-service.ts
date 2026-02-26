import { inject, Injectable, signal } from '@angular/core';
import { UsuarioServicio } from './usuario-servicio';
import { Observable, catchError, map, tap } from 'rxjs';
import { CanMatch, UrlSegment,Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root',
})
export class AuthService {

private servicioUsuario = inject(UsuarioServicio);
private http = inject(HttpClient);

//localStorage
sesionIniciada = signal<boolean>(localStorage.getItem('sesion')==='true');

//Accedemos al rol del usuario
rolActual = signal<string | null>(localStorage.getItem('rol'));

private API_URL = 'http://localhost:8080/login';


login(email: string, password: string): Observable<any> {
  return this.http.post<any>(this.API_URL, { email, password }).pipe(
    tap(res => {
      // Usamos 'tap' para guardar datos sin ensuciar el flujo del Observable
      if (res && res.token) {
        localStorage.setItem('token', res.token);
        localStorage.setItem('rol', res.rol);
        this.rolActual.set(res.rol);
        this.sesionIniciada.set(true);
      }
    })
  );
}
  
  logout(){
    localStorage.removeItem('sesion');
    localStorage.removeItem('user');
    this.sesionIniciada.set(false);
    localStorage.removeItem('rol');
    localStorage.removeItem('token');
    this.rolActual.set(null);
  }

}
