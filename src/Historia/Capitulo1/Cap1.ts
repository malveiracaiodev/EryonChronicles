import type { Capitulo } from '../tipos'
import { cena01 } from './Cenas/Cena01'
import { cena02 } from './Cenas/Cena02'
import { cena03 } from './Cenas/Cena03'

export const cap1: Capitulo = {
  id: 'capitulo-01',
  numero: 1,
  titulo: 'O Despertar',
  descricao: 'Caleb desperta em uma ilha sem se lembrar do próprio passado.',
  resumo:
    'Sem memória e cercado por ruínas, Caleb descobre que a cidade onde acordou fica dentro de uma imensa cratera — e que algo dentro dele está despertando.',
  capa: 'media/mundo/ruinas-cratera.svg',
  cenas: [cena01, cena02, cena03],
}

export default cap1
