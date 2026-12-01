export interface IGetProductsParams {
  /**
   * ID da lista de preço
   */
  idListaPreco: number
  /**
   * N° da página da listagem
   */
  pagina?: number
  /**
   * Quantidade de registros que devem ser exibidos por página
   */
  limite?: number
}

export interface IGetProductsResponse {
  data?: {
    /**
     * ID do produto
     */
    id?: number
    /**
     * Código (SKU) do produto
     */
    codigo?: string
    /**
     * Preço de venda do produto no cadastro
     */
    preco?: number
    /**
     * Preço do produto com a lista aplicada
     */
    precoLista?: number
  }[]
  paginacao?: {
    /**
     * Total de produtos na lista
     */
    totalRegistros?: number
    /**
     * Quantidade de produtos retornados nesta página
     */
    registrosPagina?: number
  }
}
