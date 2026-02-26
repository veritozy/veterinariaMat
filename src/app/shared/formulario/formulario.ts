import { Component, inject, OnInit, signal } from '@angular/core';
import { UsuarioServicio } from '../../services/usuario-servicio';
import { Usuarios } from '../../features/usuarios/usuarios';
import { Usuario } from '../../models/usuario';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';
import { Salir } from '../../guards/outh-guard-guard';

@Component({
  selector: 'app-formulario',
  imports: [FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario implements OnInit, Salir {

  private servicioUsuario = inject(UsuarioServicio);

  public servicioAuth = inject(AuthService);

  //CAMBIO CANDEACTIVATE
  private router = inject(Router)

  listaUsuarios = signal<Usuario[]>([]);

  editando = false;

  nuevoUsuario: Usuario = {
    nombre: '',
    email: '',
    password: '',
    rol: 'ROLE_VETERINARIO'
  };

  ngOnInit() {
    this.obtenerUsuarios();
  }

  //Método obtenerUsuarios
  obtenerUsuarios() {
    this.servicioUsuario.getUsuarios().subscribe(usuarios => {
      this.listaUsuarios.set(usuarios);
    })
  }

//CAMBIO CANDEACTIVATE
  finalizarYSalir() {
    this.obtenerUsuarios();
    this.resetear();
    this.router.navigate(['/'])
  }

  //CAMBIO CANDEACTIVATE
  permitirSalir(): boolean {
    const DatosIntroducidos =
      (this.nuevoUsuario.nombre?.trim() ?? '') !== '' ||
      (this.nuevoUsuario.email?.trim() ?? '') !== '';

      if(this.editando || DatosIntroducidos){
        return confirm('Tienes cambios sin guardar en el formulario. ¿Deseas salir de todas formas?');
      }
      return true;
}
  //Método Guardar
  guardarUsuario() {
    if (this.editando && this.nuevoUsuario.id) {
      this.servicioUsuario.putUsuario(this.nuevoUsuario.id, this.nuevoUsuario).subscribe(() => {
        this.obtenerUsuarios();
        this.resetear();
      });
    }
    else {
      this.servicioUsuario.postUsuario(this.nuevoUsuario).subscribe(() => {
        this.obtenerUsuarios();
        this.resetear();
      });
    }

      }
  


  //Método Eliminar
  eliminarUsuario(id: number) {
    if (confirm('¿Desea eliminar el registro?')) {
      this.servicioUsuario.deleteUsuario(id).subscribe(() => {
        this.obtenerUsuarios();
      });
    }
  }

  //Método para poner los datos seleccionados en el formulario
  seleccionarParaEditar(user: Usuario) {
    this.editando = true;
    this.nuevoUsuario = { ...user };
  }

  //Método para limpiar el formulario
  resetear() {
    this.editando = false;
    this.nuevoUsuario = { nombre: '', email: '', password: '', rol: 'ROLE_VETERINARIO' }
  }
}



