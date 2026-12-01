import { IReplaceBody } from './replace.interface'

export interface IUpdateParams {
  /**
   * ID do contato
   */
  idContato: number
}

export type IUpdateBody = Partial<IReplaceBody>

export interface IUpdateResponse {
  data: {
    id: number
  }
}
