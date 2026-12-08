import { Component } from '@angular/core';
import { ConfiguracionJuego } from '../../models/configuracion.model';

@Component({
  selector: 'app-configuracion',
  standalone: false,
  styleUrl: './configuracion.css',
  templateUrl: './configuracion.html',
})

export class Configuracion {
  // Las propiedades para la primera parte
  nombre: string = '';
  apellido: string = '';
  rangoMax: number = 0;
  numIntentos: number = 0;
  nombreValido: boolean = false;
  apellidoValido: boolean = false;
  rangoValido: boolean = false;
  intentosValido: boolean = false;
  formularioValido: boolean = false;

  // Las propiedades para la segunda parte
  juegoIniciado: boolean = false;
  intentosRestantes: number = 0;
  numeroJugado: number | null = null;
  numeroAleatorio: number = 0;
  mensajeJuego: string = '';

  // Creamos la interfaz vacia para inicializarla
  configuracion: ConfiguracionJuego = {
    nombre: '',
    apellido: '',
    rangoMax: 0,
    numIntentos: 0
  };

  // Método que valida los datos
  validarDatos() : void {
    if (this.nombre.trim().length > 0 && /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(this.nombre)) {
      this.nombreValido = true;
    } else {
      this.nombreValido = false;
    }

    if (this.apellido.trim().length > 0 && /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(this.apellido)) {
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
  recogerDatos() : void{
    // Guardamos los datos
    this.configuracion.nombre = this.nombre;
    this.configuracion.apellido = this.apellido;
    this.configuracion.rangoMax = this.rangoMax;
    this.configuracion.numIntentos = this.numIntentos;

    // Reiniciamos el estado de juego
    this.mensajeJuego = '';
    this.numeroJugado = null;

    // Guardamos el numero de intentos en la variable de intentos restantes
    this.intentosRestantes = this.numIntentos;

    // Asignamos ese número aleatorio, dependiendo de el rango introducido
    this.numeroAleatorio = Math.floor(Math.random() * this.rangoMax);
    
    // Cambiamos la vista al juego
    this.juegoIniciado = true;
  }

  // Método que comprueba el número del juego y muestra el mensaje dependiendo del resutlado
  comprobarNumero() : void{
    // Primero comprobamos que si el número está vacío, el jugador introduzca uno
    if (this.numeroJugado === null) {
      this.mensajeJuego = 'Por favor, introduce un número.';
      return;
    }
    
    // Comprobamos si se ha ganado o no
    if (this.numeroJugado === this.numeroAleatorio) {
      this.mensajeJuego = '¡Has Ganado! 🎉';
      return;
    } else if (this.numeroJugado > this.numeroAleatorio) {
      this.mensajeJuego = 'Te pasaste 🏃‍♂️';
    } else {
      let diferencia: number = this.numeroAleatorio - this.numeroJugado;
      if (diferencia === 1) {
        this.mensajeJuego = 'Caliente 🔥';
      } else if (diferencia === 2) {
        this.mensajeJuego = 'Templado 🌡️';
      } else {
        this.mensajeJuego = 'Frío ❄️';
      }
    }

    // Le hacemos a los intentos - 1
    this.intentosRestantes--;

    // En caso de que nos quedemos sin intentos
    if (this.intentosRestantes === 0) {
      this.mensajeJuego = '¡Has perdido! 👎 El número era ' + this.numeroAleatorio;
    }
  }

  // Método para volver al formulario
  volverAJugar() : void{
    this.juegoIniciado = false;
    this.mensajeJuego = '';
    this.numeroJugado = null;

    // Limpiamos datos del formulario anterior
    this.nombre = '';
    this.apellido = '';
    this.rangoMax = 0;
    this.numIntentos = 0;

    // Y las validaciones también
    this.nombreValido = false;
    this.apellidoValido = false;
    this.rangoValido= false;
    this.intentosValido = false;
    this.formularioValido = false;
  }
}