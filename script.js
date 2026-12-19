// ---------------------------- 
// Configuración del cuento    |
// ----------------------------

const configDescubrimiento = {
  totalOpciones: 6, // Ajustable según el cuento
  carpetaImagenes: "imagenes",
  carpetaAudios: "audios",
  prefijoImagen: "imagen-",
  extImagen: ".webp",
  evitarRepetirSeguidos: true,

  personajes: {
    1: {
      nombre: "Papá",
      antes: ["audios/linea-10-papa.mp3"],
      principal: ["audios/imagen-1.m4a"],
      despues: ["audios/linea-12-papa.mp3"]
    },
    2: {
      nombre: "Mamá",
      antes: ["audios/linea-10-mama.mp3"],
      principal: ["audios/imagen-2.m4a"],
      despues: ["audios/linea-12-mama.mp3"]
    },
    3: {
      nombre: "Tio",
      antes: ["audios/linea-10-tio.mp3"],
      principal: ["audios/imagen-3.m4a"],
      despues: ["audios/linea-12-tio.mp3"]
    },
    4: {
      nombre: "Abuelo",
      antes: ["audios/linea-10-abuelo.mp3"],
      principal: ["audios/imagen-4.m4a"],
      despues: ["audios/linea-12-abuelo.mp3"]
    },
    5: {
      nombre: "Gato",
      antes: ["audios/linea-10-gato.mp3"],
      principal: ["audios/imagen-5.m4a"],
      despues: ["audios/linea-12-gato.mp3"]
    },
    6: {
      nombre: "Perro",
      antes: ["audios/linea-10-perro.mp3"],
      principal: ["audios/imagen-6.m4a"],
      despues: ["audios/linea-12-perro.mp3"]
    }
  }
};


let ultimoDescubrimiento = null;

function obtenerNumeroAleatorio(maximo) {
  const total = Math.max(1, Number(maximo) || 1);
  if (total === 1) return 1;

  let elegido = Math.floor(Math.random() * total) + 1;

  if (configDescubrimiento.evitarRepetirSeguidos) {
    while (elegido === ultimoDescubrimiento) {
      elegido = Math.floor(Math.random() * total) + 1;
    }
  }

  ultimoDescubrimiento = elegido;
  return elegido;
}

// -----------------------------------------
// Primera parte: Diálogo en la oscuridad   | 
// -----------------------------------------

const lineas = [
  {
    audio: "audios/linea-1.mp3",
    sonidoExtra: null,
    mayor: {
      imagen: "imagenes/linea-1.webp",
      frames: 12,
      velocidad: 250,
      posicion: "14%"
    },
    menor: {
      imagen: "imagenes/linea-1P.webp",
      frames: 3,
      velocidad: 450,
      posicion: "48%"
    }
  },
  {
    audio: "audios/linea-2.mp3",
    sonidoExtra: {
      archivo: "audios/ruido-3.mp3",
      retraso: 100
    },
    mayor: {
      imagen: "imagenes/linea-2.webp",
      frames: 3,
      velocidad: 650,
      posicion: "14%"
    },
    menor: {
      imagen: "imagenes/linea-2P.webp",
      frames: 6,
      velocidad: 400,
      posicion: "48%"
    }
  },
  {
    audio: "audios/linea-3.mp3",
    sonidoExtra: null,
    mayor: {
      imagen: "imagenes/linea-3.webp",
      frames: 12,
      velocidad: 250,
      posicion: "14%"
    },
    menor: {
      imagen: "imagenes/linea-3P.webp",
      frames: 2,
      velocidad: 400,
      posicion: "48%"
    }
  },
  {
    audio: "audios/linea-4.mp3",
    sonidoExtra: {
      archivo: "audios/ruido-1.mp3",
      retraso: 300
    },
    mayor: {
      imagen: "imagenes/linea-4.webp",
      frames: 2,
      velocidad: 400,
      posicion: "14%"
    },
    menor: {
      imagen: "imagenes/linea-4P.webp",
      frames: 12,
      velocidad: 250,
      posicion: "48%"
    }
  },
  {
    audio: "audios/linea-5.mp3",
    sonidoExtra: null,
    mayor: {
      imagen: "imagenes/linea-5.webp",
      frames: 12,
      velocidad: 250,
      posicion: "14%"
    },
    menor: {
      imagen: "imagenes/linea-5P.webp",
      frames: 2,
      velocidad: 600,
      posicion: "48%"
    }
  },
  {
    audio: "audios/linea-6.mp3",
    sonidoExtra: null,
    mayor: {
      imagen: "imagenes/linea-6.webp",
      frames: 2,
      velocidad: 600,
      posicion: "14%"
    },
    menor: {
      imagen: "imagenes/linea-6P.webp",
      frames: 12,
      velocidad: 300,
      posicion: "48%"
    }
  },
  {
    audio: "audios/linea-7.mp3",
    sonidoExtra: {
      archivo: "audios/ruido-3.mp3",
      retraso: 300
    },
    mayor: {
      imagen: "imagenes/linea-3.webp",
      frames: 12,
      velocidad: 250,
      posicion: "14%"
    },
    menor: {
      imagen: "imagenes/linea-3P.webp",
      frames: 2,
      velocidad: 600,
      posicion: "48%"
    }
  },
  {
    audio: "audios/linea-8.mp3",
    sonidoExtra: null,
    mayor: {
      imagen: "imagenes/linea-4.webp",
      frames: 2,
      velocidad: 600,
      posicion: "14%"
    },
    menor: {
      imagen: "imagenes/linea-6P.webp",
      frames: 12,
      velocidad: 250,
      posicion: "48%"
    }
  },
  {
    audio: "audios/linea-9.mp3",
    sonidoExtra: {
      archivo: "audios/click-on.mp3",
      esperarFinAudio: true, // Espera a que termine linea-9.mp3
      retraso: 150          // Milisegundos extra tras terminar la frase
    },
    mayor: {
      imagen: "imagenes/linea-3.webp",
      frames: 12,
      velocidad: 250,
      posicion: "14%"
    },
    menor: {
      imagen: "imagenes/linea-3P.webp",
      frames: 2,
      velocidad: 600,
      posicion: "48%"
    }
  },

// -------------------------------------------------------------- 
// Segunda parte: Cambio de escena con descubrimiento aleatorio  |
// --------------------------------------------------------------  
  {
    tipo: "escena",
    aleatorio: true, // Activa imagen-N.webp y audio imagen-N.m4a según configDescubrimiento

    audiosDespues: [
      "audios/linea-13.mp3"  // Ella: "apaga la luz"
    ],
    sonidoAlFinal: {
      archivo: "audios/click-off.mp3",
      retraso: 50
    }
  },
//  ---------------------------------------  
// |Tercera parte: Regreso a descansar     | 
//  ---------------------------------------
  {
    tipo: "ojos",
    audio: null,
    sonidoExtra: null,
    mayor: {
      imagen: "imagenes/linea-14.webp",
      frames: 4,
      velocidad: 550,
      posicion: "14%"
    },
    menor: {
      imagen: "imagenes/linea-14P.webp",
      frames: 4,
      velocidad: 400,
      posicion: "48%"
    }
  },
  {
    tipo: "ojos",
    audio: null,
    sonidoExtra: {
      archivo: "audios/ho-ho-ho.mp3",
      retraso: 100
//      animarDespuesDeExtra: true
    },
    mayor: {
      imagen: "imagenes/linea-15.webp",
      frames: 6,
      velocidad: 400,
      posicion: "14%"
    },
    menor: {
      imagen: "imagenes/linea-15P.webp",
      frames: 4,
      velocidad: 500,
      posicion: "48%"
    }
  },

//  ---------------------------------------  
// |Cuarta parte: Créditos y opciones      | 
//  ---------------------------------------
  {
    tipo: "final",
    imagen: "imagenes/imagen-7.webp",
    botonLibros: "imagenes/boton-libros.webp",
    enlaceLibros: "https://mediumsociedadcreativa-jpg.github.io/motty/", // Ajusta aquí la ruta de tu menú de cuentos
    boton: "imagenes/boton-reproducir.webp",
    botonRadio: "imagenes/boton-radio.webp",
    audioRadio: "audios/4TeDigoQueLlego.mp3"
  }
];


const pantallaInicio = document.getElementById("pantalla-inicio");
const visor = document.getElementById("visor");
const lienzo = document.getElementById("lienzo");
const visorMayor = document.getElementById("visor-mayor");
const tiraMayor = document.getElementById("tira-mayor");
const visorMenor = document.getElementById("visor-menor");
const tiraMenor = document.getElementById("tira-menor");
const pantallaFinal = document.getElementById("pantalla-final");
const imgEscenaFinal = document.getElementById("img-escena-final");
const btnLibros = document.getElementById("btn-libros");
const imgBotonLibros = document.getElementById("img-boton-libros");
const imgBotonReproducir = document.getElementById("img-boton-reproducir");
const btnRadio = document.getElementById("btn-radio");
const imgBotonRadio = document.getElementById("img-boton-radio");

//-------------------------------------------------------------------
// Crea o reutiliza el elemento de escena completa dentro del lienzo |
//-------------------------------------------------------------------

let imgEscena = document.getElementById("img-escena-completa");
if (!imgEscena && lienzo) {
  imgEscena = document.createElement("img");
  imgEscena.id = "img-escena-completa";
  imgEscena.className = "escena-completa oculto";
  imgEscena.alt = "Escena";
  lienzo.appendChild(imgEscena);
}

let indiceActual = 0;
let audioPrincipal = null;
let audioExtra = null;
let audioRadio = null;
let rutaAudioRadioActual = "audios/4SantaLlego.mp3";
let timerExtra = null;
let timerRespaldo = null;
let timerFinEscena = null;
let animacionMayor = null;
let animacionMenor = null;

function cargarImagenConFallback(imgElemento, rutaBase) {
  if (!imgElemento || !rutaBase) return;

  if (/\.(webp|webp|jpg|jpeg)$/i.test(rutaBase)) {
    imgElemento.src = rutaBase;
    return;
  }

  imgElemento.onerror = () => {
    imgElemento.onerror = null;
    imgElemento.src = `${rutaBase}.webp`;
  };
  imgElemento.src = `${rutaBase}.webp`;
}

function detenerRadio() {
  if (audioRadio) {
    audioRadio.pause();
    audioRadio.currentTime = 0;
    audioRadio = null;
  }
  if (btnRadio) {
    btnRadio.classList.remove("bailando");
  }
}

function alternarRadio() {
  if (audioRadio && !audioRadio.paused) {
    detenerRadio();
    return;
  }

  detenerRadio();
  audioRadio = new Audio(rutaAudioRadioActual);
  audioRadio.loop = false;

  if (btnRadio) {
    btnRadio.classList.add("bailando");
  }

  audioRadio.addEventListener("ended", detenerRadio);
  audioRadio.addEventListener("error", detenerRadio);

  audioRadio.play().catch(() => {
    detenerRadio();
  });
}

function ocultarPantallaFinal() {
  detenerRadio();
  if (pantallaFinal) {
    pantallaFinal.classList.add("oculto");
  }
}

function ocultarOjosYEscena() {
  visorMayor.classList.add("oculto");
  visorMenor.classList.add("oculto");
  if (imgEscena) {
    imgEscena.classList.add("oculto");
  }
}

function mostrarPantallaFinal(lineaFinal = {}) {
  ocultarOjosYEscena();
  detenerRadio();

  if (imgEscenaFinal) {
    cargarImagenConFallback(imgEscenaFinal, lineaFinal.imagen || "imagenes/imagen-7");
  }
  if (imgBotonLibros) {
    cargarImagenConFallback(imgBotonLibros, lineaFinal.botonLibros || "imagenes/boton-libros");
  }
  if (btnLibros && lineaFinal.enlaceLibros) {
    btnLibros.href = lineaFinal.enlaceLibros;
  }
  if (imgBotonReproducir) {
    cargarImagenConFallback(imgBotonReproducir, lineaFinal.boton || "imagenes/boton-reproducir");
  }
  if (imgBotonRadio) {
    cargarImagenConFallback(imgBotonRadio, lineaFinal.botonRadio || "imagenes/boton-radio");
  }

  rutaAudioRadioActual = lineaFinal.audioRadio || "audios/4SantaLlego.mp3";

  if (pantallaFinal) {
    pantallaFinal.classList.remove("oculto");
  }
}

function comenzar() {
  limpiarTodo();
  ocultarPantallaFinal();
  pantallaInicio.classList.add("oculto");
  visor.classList.remove("oculto");
  indiceActual = 0;
  reproducirLinea(indiceActual);
}

function volverAReproducir() {
  comenzar();
}

function mostrarOjos(verOjos) {
  ocultarPantallaFinal();
  visorMayor.classList.toggle("oculto", !verOjos);
  visorMenor.classList.toggle("oculto", !verOjos);
  if (imgEscena) {
    imgEscena.classList.toggle("oculto", verOjos);
  }
}

function animarTiraFinita(visorOjos, tira, config) {
  visorOjos.style.top = config.posicion;

  const totalFrames = Math.max(1, config.frames || 1);
  tira.style.backgroundImage = `url("${config.imagen}")`;
  tira.style.width = `${totalFrames * 100}%`;
  tira.style.transform = "translateX(0%)";

  if (totalFrames === 1) {
    return null;
  }

  let frameActual = 0;
  const pasoPorcentaje = 100 / totalFrames;

  const intervalo = setInterval(() => {
    frameActual += 1;
    if (frameActual >= totalFrames) {
      clearInterval(intervalo);
      return;
    }
    tira.style.transform = `translateX(-${frameActual * pasoPorcentaje}%)`;
  }, config.velocidad || 150);

  return intervalo;
}

function limpiarTodo() {
  if (animacionMayor) clearInterval(animacionMayor);
  if (animacionMenor) clearInterval(animacionMenor);
  if (timerExtra) clearTimeout(timerExtra);
  if (timerRespaldo) clearTimeout(timerRespaldo);
  if (timerFinEscena) clearTimeout(timerFinEscena);

  if (audioPrincipal) {
    audioPrincipal.pause();
    audioPrincipal = null;
  }
  if (audioExtra) {
    audioExtra.pause();
    audioExtra = null;
  }
  detenerRadio();
}

function reproducirSecuenciaAudios(listaAudios, alTerminarTodo) {
  let idx = 0;

  const tocarSiguiente = () => {
    if (timerRespaldo) clearTimeout(timerRespaldo);

    if (idx >= listaAudios.length) {
      alTerminarTodo();
      return;
    }

    const rutaAudio = listaAudios[idx];
    idx += 1;

    audioPrincipal = new Audio(rutaAudio);
    audioPrincipal.loop = false;

    let pasoHecho = false;
    const continuar = () => {
      if (pasoHecho) return;
      pasoHecho = true;
      if (timerRespaldo) clearTimeout(timerRespaldo);
      tocarSiguiente();
    };

    // Respaldo por si algún audio aún no existe o tarda en cargar
    timerRespaldo = setTimeout(continuar, 5000);

    audioPrincipal.addEventListener("ended", continuar);
    audioPrincipal.addEventListener("error", () => {
      if (timerRespaldo) clearTimeout(timerRespaldo);
      timerRespaldo = setTimeout(continuar, 1800);
    });

    audioPrincipal.play().catch(() => {});
  };

  tocarSiguiente();
}

function reproducirLinea(indice) {
  limpiarTodo();

  if (indice >= lineas.length) {
    mostrarPantallaFinal();
    return;
  }

  const linea = lineas[indice];
  let yaAvanzo = false;

  const avanzarHistoria = () => {
    if (yaAvanzo) return;
    yaAvanzo = true;
    indiceActual += 1;
    reproducirLinea(indiceActual);
  };

  if (linea.tipo === "final") {
    mostrarPantallaFinal(linea);
    return;
  }

  if (linea.tipo === "escena") {
    mostrarOjos(false);

    let imagenEscena = linea.imagen;
    let secuencia = [];
    let sonidoFinalEscena = linea.sonidoAlFinal;

    if (linea.aleatorio) {
      const n = obtenerNumeroAleatorio(configDescubrimiento.totalOpciones);
      imagenEscena = `${configDescubrimiento.carpetaImagenes}/${configDescubrimiento.prefijoImagen}${n}${configDescubrimiento.extImagen}`;

      const pj = configDescubrimiento.personajes?.[n];

      if (pj) {
        secuencia = [
          ...(pj.antes || []),
          ...(pj.principal || []),
          ...(pj.despues || []),
          ...(linea.audiosDespues || [])
        ];
        if (pj.sonidoAlFinal) {
          sonidoFinalEscena = pj.sonidoAlFinal;
        }
      } else {
        secuencia = [
          `${configDescubrimiento.carpetaAudios}/linea-10-${n}.mp3`,
          `${configDescubrimiento.carpetaAudios}/imagen-${n}.m4a`,
          `${configDescubrimiento.carpetaAudios}/linea-12-${n}.mp3`,
          `${configDescubrimiento.carpetaAudios}/linea-13-${n}.mp3`,
          ...(linea.audiosDespues || [])
        ];
      }
    } else {
      secuencia = Array.isArray(linea.audios)
        ? linea.audios
        : linea.audio
        ? [linea.audio]
        : [];
    }

    if (imgEscena && imagenEscena) {
      imgEscena.src = imagenEscena;
    }

    reproducirSecuenciaAudios(secuencia, () => {
      if (sonidoFinalEscena && sonidoFinalEscena.archivo) {
        const espera = sonidoFinalEscena.retraso || 0;
        timerFinEscena = setTimeout(() => {
          audioExtra = new Audio(sonidoFinalEscena.archivo);
          audioExtra.loop = false;

          let clicListo = false;
          const finConClic = () => {
            if (clicListo) return;
            clicListo = true;
            avanzarHistoria();
          };

          audioExtra.addEventListener("ended", finConClic);
          audioExtra.addEventListener("error", finConClic);
          audioExtra.play().catch(finConClic);
        }, espera);
      } else {
        avanzarHistoria();
      }
    });
  } else {
    mostrarOjos(true);
    visorMayor.style.top = linea.mayor.posicion;
    visorMenor.style.top = linea.menor.posicion;

    const tieneAudioPrincipal = Boolean(linea.audio);
    const extraConfig = linea.sonidoExtra;
    const esperarExtraParaAnimar = Boolean(extraConfig && extraConfig.animarDespuesDeExtra);

    const iniciarAnimacionesOjos = () => {
      if (animacionMayor) clearInterval(animacionMayor);
      if (animacionMenor) clearInterval(animacionMenor);
      animacionMayor = animarTiraFinita(visorMayor, tiraMayor, linea.mayor);
      animacionMenor = animarTiraFinita(visorMenor, tiraMenor, linea.menor);
    };

    if (!esperarExtraParaAnimar) {
      iniciarAnimacionesOjos();
    } else {
      tiraMayor.style.backgroundImage = `url("${linea.mayor.imagen}")`;
      tiraMayor.style.width = `${Math.max(1, linea.mayor.frames || 1) * 100}%`;
      tiraMayor.style.transform = "translateX(0%)";

      tiraMenor.style.backgroundImage = `url("${linea.menor.imagen}")`;
      tiraMenor.style.width = `${Math.max(1, linea.menor.frames || 1) * 100}%`;
      tiraMenor.style.transform = "translateX(0%)";
    }

    const lanzarSonidoExtra = (alTerminarExtra = null) => {
      if (!extraConfig || !extraConfig.archivo) {
        if (alTerminarExtra) alTerminarExtra();
        return;
      }

      const retraso = extraConfig.retraso || 0;
      timerExtra = setTimeout(() => {
        audioExtra = new Audio(extraConfig.archivo);
        audioExtra.loop = false;

        let extraListo = false;
        const terminarExtra = () => {
          if (extraListo) return;
          extraListo = true;
          if (alTerminarExtra) alTerminarExtra();
        };

        audioExtra.addEventListener("ended", terminarExtra);
        audioExtra.addEventListener("error", terminarExtra);
        audioExtra.play().catch(terminarExtra);
      }, retraso);
    };

    if (tieneAudioPrincipal) {
      reproducirSecuenciaAudios([linea.audio], () => {
        if (extraConfig && extraConfig.esperarFinAudio) {
          lanzarSonidoExtra(avanzarHistoria);
        } else {
          avanzarHistoria();
        }
      });

      if (!extraConfig || !extraConfig.esperarFinAudio) {
        lanzarSonidoExtra(null);
      }
    } else {
      if (extraConfig && extraConfig.archivo) {
        lanzarSonidoExtra(() => {
          if (esperarExtraParaAnimar) {
            iniciarAnimacionesOjos();
            const duracionMayor = (linea.mayor.frames || 1) * (linea.mayor.velocidad || 150);
            const duracionMenor = (linea.menor.frames || 1) * (linea.menor.velocidad || 150);
            const esperaTotal = Math.max(duracionMayor, duracionMenor) + 250;
            timerFinEscena = setTimeout(avanzarHistoria, esperaTotal);
          } else {
            avanzarHistoria();
          }
        });
      } else {
        const duracionMayor = (linea.mayor.frames || 1) * (linea.mayor.velocidad || 150);
        const duracionMenor = (linea.menor.frames || 1) * (linea.menor.velocidad || 150);
        timerFinEscena = setTimeout(avanzarHistoria, Math.max(duracionMayor, duracionMenor) + 250);
      }
    }
  }
}