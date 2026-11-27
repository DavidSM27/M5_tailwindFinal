import supra from '../assets/supra.svg'
import skyline from '../assets/skyline.svg'
import rx7 from '../assets/rx7.svg'
import nsx from '../assets/nsx.svg'

export const coches = [
  {
    id: 'supra',
    marca: 'Toyota',
    modelo: 'Supra A80',
    anio: 1993,
    cv: 330,
    precio: 85000,
    imagen: supra,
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
    descripcion: 'V6 VTEC central y chasis de aluminio.',
  },
]
