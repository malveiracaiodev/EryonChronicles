import type { Capitulo } from '../tipos'
import { cena01 } from './Cenas/Cena01'

export const cap1: Capitulo = {
  id: 'capitulo-01',
  numero: 1,
  titulo: 'O Despertar',
  descricao:
    'Caleb desperta em uma ilha sem se lembrar do próprio passado.',

  cenas: [cena01],
}

export default cap1
