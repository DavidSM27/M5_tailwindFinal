import supra from '../assets/supra.jpg'
import skyline from '../assets/skyline.jpg'
import rx7 from '../assets/rx7.jpg'
import nsx from '../assets/nsx.jpg'

// Fotos de Wikimedia Commons: la licencia obliga a citar autor y enlace
const commons = 'https://commons.wikimedia.org/wiki/File:'

export const coches = [
  {
    id: 'supra',
    marca: 'Toyota',
    modelo: 'Supra A80',
    anio: 1993,
    cv: 330,
    precio: 85000,
    imagen: supra,
    foto: {
      autor: 'Ethan Llamas',
      licencia: 'CC BY-SA 4.0',
      url: `${commons}Toyota_Supra_A80_Turbo_yellow,_front_left,_01-27-2024.jpg`,
    },
    descripcion: 'Motor 2JZ-GTE, seis cilindros en línea y biturbo.',
  },
  {
    id: 'skyline',
    marca: 'Nissan',
    modelo: 'Skyline GT-R R34',
    anio: 1999,
    cv: 280,
    precio: 150000,
    imagen: skyline,
    foto: {
      autor: 'MrWalkr',
      licencia: 'CC BY-SA 4.0',
      url: `${commons}2001_Nissan_Skyline_GT-R_V-Spec_II_R34.jpg`,
    },
    descripcion: 'RB26DETT y tracción total ATTESA. «Godzilla».',
  },
  {
    id: 'rx7',
    marca: 'Mazda',
    modelo: 'RX-7 FD',
    anio: 1992,
    cv: 255,
    precio: 48000,
    imagen: rx7,
    foto: {
      autor: 'OWS Photography',
      licencia: 'CC BY 4.0',
      url: `${commons}Mazda_RX-7_(FD)_Washington_DC_Metro_Area,_USA_(1).jpg`,
    },
    descripcion: 'Motor rotativo 13B-REW biturbo y muy poco peso.',
  },
  {
    id: 'nsx',
    marca: 'Honda',
    modelo: 'NSX NA1',
    anio: 1990,
    cv: 274,
    precio: 110000,
    imagen: nsx,
    foto: {
      autor: 'Coolalabright',
      licencia: 'CC BY 4.0',
      url: `${commons}1991_Honda_NSX_(NA1)_Coupe.jpg`,
    },
    descripcion: 'V6 VTEC central y chasis de aluminio.',
  },
]
