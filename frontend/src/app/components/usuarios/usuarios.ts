import { Component } from '@angular/core';
import { UsuarioService } from '../../services/usuario';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './usuarios.html',
  styleUrls: ['./usuarios.css'],
})
export class UsuariosComponent {
  usuario = '';
  contrasena = '';

  constructor(private usuarioService: UsuarioService) {}

  login(): void {
    this.usuarioService.login(this.usuario, this.contrasena).subscribe({
      next: (res) => {
        console.log('Login exitoso', res);

        if (res.token) {
          localStorage.setItem('token', res.token);
        }
      },
      error: () => {
        alert('Credenciales incorrectas');
      },
    });
  }
}
