import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  email:string='';
  password:string='';

  private servicioAuth = inject(AuthService);

  private router = inject(Router);

  iniciarSesion() {
  this.servicioAuth.login(this.email, this.password).subscribe({
    next: () => {
      alert('✅ ¡Bienvenido!');
      this.router.navigate(['/usuarios']);
    },
    error: () => alert('❌ Error: Usuario o contraseña incorrectos')
  });
}

  cerrarSesion(){
    this.servicioAuth.logout();
  }
}
