export interface IReplaceParams {
  /**
   * ID do produto fornecedor
   */
  idProdutoFornecedor: number
}

export interface IReplaceBody {
  id?: number
  descricao?: string
  codigo?: string
  precoCusto?: number
  precoCompra?: number
  padrao?: boolean
  produto?: { id: number }
  fornecedor?: { id?: number }
  garantia?: number
}

export interface IReplaceResponse {
  data: { id: number }
}
