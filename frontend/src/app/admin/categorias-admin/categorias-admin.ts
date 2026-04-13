import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-categorias-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './categorias-admin.component.html',
  styleUrls: ['./categorias-admin.component.css']
})
export class CategoriasAdminComponent implements OnInit {
  categorias: any[] = [];
  nuevaCategoria = '';
  editando: any = null;
  mensaje = '';

  // URL BASE DEL BACKEND EN RAILWAY
  private apiUrl = 'https://proyectofinalecommer-production.up.railway.app';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.cargarCategorias();
  }

  cargarCategorias() {
    this.http.get(`${this.apiUrl}/api/categorias`).subscribe({
      next: (res: any) => {
        this.categorias = res;
      },
      error: (err) => console.error(err)
    });
  }

  crearCategoria() {
    if (!this.nuevaCategoria.trim()) return;
    
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    
    this.http.post(`${this.apiUrl}/api/categorias`, { nombre: this.nuevaCategoria }, { headers }).subscribe({
      next: () => {
        this.mensaje = '✅ Categoría creada';
        this.nuevaCategoria = '';
        this.cargarCategorias();
        setTimeout(() => this.mensaje = '', 3000);
      },
      error: (err) => {
        this.mensaje = '❌ ' + (err.error?.mensaje || 'Error al crear');
        setTimeout(() => this.mensaje = '', 3000);
      }
    });
  }

  iniciarEdicion(categoria: any) {
    this.editando = { ...categoria };
  }

  guardarEdicion() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    
    this.http.put(`${this.apiUrl}/api/categorias/${this.editando._id}`, { nombre: this.editando.nombre }, { headers }).subscribe({
      next: () => {
        this.mensaje = '✅ Categoría actualizada';
        this.editando = null;
        this.cargarCategorias();
        setTimeout(() => this.mensaje = '', 3000);
      },
      error: (err) => {
        this.mensaje = '❌ Error al actualizar';
        setTimeout(() => this.mensaje = '', 3000);
      }
    });
  }

  eliminarCategoria(id: string, nombre: string) {
    if (!confirm(`¿Eliminar categoría "${nombre}"?`)) return;
    
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    
    this.http.delete(`${this.apiUrl}/api/categorias/${id}`, { headers }).subscribe({
      next: () => {
        this.mensaje = `✅ Categoría "${nombre}" eliminada`;
        this.cargarCategorias();
        setTimeout(() => this.mensaje = '', 3000);
      },
      error: (err) => {
        this.mensaje = '❌ Error al eliminar';
        setTimeout(() => this.mensaje = '', 3000);
      }
    });
  }

  cancelarEdicion() {
    this.editando = null;
  }
}