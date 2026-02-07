import { Component } from '@angular/core';

@Component({
  selector: 'app-servicios',
  imports: [],
  templateUrl: './servicios.html',
  styleUrl: './servicios.css',
})
export class Servicios {

  subtitulo ="Cuidamos a los que más quieres con servicios de alta calidad";

  servicioSeleccionado="Ninguno";

  //Arreglo de servicios
  servicios =[
    {
      id:1,
      nombre: "Consulta General",
      descripcion:"Evaluación completa del paciente",
      imagen:"https://purina.com.hn/sites/default/files/2022-10/purina-consulta-veterinaria-para-mascotas-lo-que-debes-saber.jpg",
      activo:true
    },
     {
      id:2,
      nombre: "Peluquería",
      descripcion:"Cuidamos del aspecto de tu mascota",
      imagen:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJKVg8fnxU4afzJv0AU0X267zYMJ1Kf0Fv6Q&s",
      activo:true
    },
     {
      id:3,
      nombre: "Cirugía",
      descripcion:"La salud de tu mascota en las mejores manos",
      imagen:"https://axoncomunicacion.net/wp-content/uploads/2024/04/11803.jpg",
      activo:false
    }
  ];

  //Arreglo para filtrar los servicios
  serviciosFiltrados = this.servicios;

  seleccionar(nombre:string){
    this.servicioSeleccionado=nombre;
  }

//FUNCIÓN PARA BÚSQUEDA
busqueda(event:Event){
  const valor = (event.target as HTMLInputElement).value;
  this.subtitulo= `Resultado para: ${valor}`;

  this.serviciosFiltrados= this.servicios.filter(s =>{
    s.nombre.toLowerCase().includes(valor.toLowerCase())
  });
}
}
