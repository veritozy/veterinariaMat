import { Component } from '@angular/core';
import { Mascota } from '../../models/mascota';
import { DetalleConsultas } from "../../shared/detalle-consultas/detalle-consultas";
import { HeroHome } from '../../shared/hero-home/hero-home';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-consultas',
  imports: [DetalleConsultas, HeroHome, RouterLink],
  templateUrl: './consultas.html',
  styleUrl: './consultas.css',
})
export class Consultas {

  mascotas:Mascota[]=[
    {id:1, nombre:'Ramón', especie:'Perro', historial:'Vacunas al día'},
    {id:2, nombre:'Lucky', especie:'Gato', historial:'Requiere desparacitación'},
    {id:3, nombre:'Florencia', especie:'Gallina', historial:'Ala recuperada'},
  ];

 mascotaSeleccionada:Mascota | null=null;

 //gestionar el evento que me envía el componente hijo
 mensajeAviso:string='';

 //Función que maneja el evento click sobre la lista de mascotas -Ver Ficha
 verDetalles(mascota:Mascota){
  this.mascotaSeleccionada=mascota;
 }

 //Función que maneje el evento enviado desde el componente hijo
 procesarAviso(mensaje:string){
  this.mensajeAviso=mensaje;
 }

}
