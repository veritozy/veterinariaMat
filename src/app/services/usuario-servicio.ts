import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root',
})
export class UsuarioServicio {

  private http = inject(HttpClient);

  private API_URL = 'http://localhost:8080/usuarios';

  //Método GET
  getUsuarios():Observable<Usuario[]>{
    return this.http.get<Usuario[]>(this.API_URL);
  }


  //Método Post
  postUsuario(usuario:Usuario):Observable<Usuario>{
    return this.http.post<Usuario>(`${this.API_URL}/registrarUsuario`, usuario);
  }

  //Método buscarPorId
  getUsuarioById(id:number):Observable<Usuario>{
   return this.http.get<Usuario>(`${this.API_URL}/${id}`);
  }

  //Método put
  putUsuario(id:number, usuario:Usuario):Observable<Usuario>{
    return this.http.put<Usuario>(`${this.API_URL}/${id}`, usuario);
  }

  //Método delete
  deleteUsuario(id:number):Observable<void>{
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

}
