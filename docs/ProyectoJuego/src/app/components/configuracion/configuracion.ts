import { Component } from '@angular/core';
import { ConfiguracionJuego } from '../../models/configuracion.model';

@Component({
  selector: 'app-configuracion',
  standalone: false,
  styleUrl: './configuracion.css',
  templateUrl: './configuracion.html',
})

export class Configuracion {
  // Las propiedades
  nombre: string = '';
  apellido: string = '';
  rangoMax: number = 0;
  numIntentos: number = 0;
  nombreValido: boolean = false;
  apellidoValido: boolean = false;
  rangoValido: boolean = false;
  intentosValido: boolean = false;
  formularioValido: boolean = false;

  // Creamos la interfaz vacia para inicializarla
  configuracion: ConfiguracionJuego = {
    nombre: '',
    apellido: '',
    rangoMax: 0,
    numIntentos: 0
  };

  // Método que valida los datos
  validarDatos() {
    if (this.nombre.trim().length > 0) {
      this.nombreValido = true;
    } else {
      this.nombreValido = false;
    }

    if (this.apellido.trim().length > 0) {
      this.apellidoValido = true;
    } else {
      this.apellidoValido = false;
    }

    if (this.rangoMax >= 4) {
      this.rangoValido = true;
    } else {
      this.rangoValido = false;
    }

    if (this.numIntentos > 0) {
      this.intentosValido = true;
    } else {
      this.intentosValido = false;
    }

    this.formularioValido = this.nombreValido && this.apellidoValido && this.rangoValido && this.intentosValido;
  }

  // Método que recoge los datos despues de pulsar el botón
  recogerDatos() {
    this.configuracion.nombre = this.nombre;
    this.configuracion.apellido = this.apellido;
    this.configuracion.rangoMax = this.rangoMax;
    this.configuracion.numIntentos = this.numIntentos;
  }
}