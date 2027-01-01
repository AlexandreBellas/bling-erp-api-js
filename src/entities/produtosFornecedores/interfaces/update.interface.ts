import { IReplaceResponse } from './replace.interface'

export interface IUpdateParams {
  /**
   * ID do produto fornecedor
   */
  idProdutoFornecedor: number
}

export interface IUpdateBody {
  descricao?: string
  codigo?: string
  precoCusto?: number
  precoCompra?: number
  garantia?: number
  padrao?: boolean
}

export type IUpdateResponse = IReplaceResponse
