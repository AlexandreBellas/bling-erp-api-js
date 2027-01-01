import { ICategoria } from '../types/categoria.type'
import { ICategoriaFiltro } from '../types/categoria-filtro.type'

export interface IGetByProductsParams {
  /**
   * IDs dos produtos. A API aceita no máximo 100 IDs distintos.
   */
  idsProdutos: number[]
  /**
   * `1` Contato `2` Vendedor `3` Forma de pagamento `5` Loja.
   * Informar junto com `idVinculo`.
   */
  categoria?: ICategoriaFiltro
  /**
   * ID do contato, vendedor, forma de pagamento ou loja.
   * Informar junto com `categoria`.
   */
  idVinculo?: number
}

export interface IGetByProductsResponse {
  data?: {
    idProduto?: number
    /**
     * Preço de venda do produto no cadastro
     */
    preco?: number
    /**
     * Listas de preços que se aplicam ao produto
     */
    listasPrecos?: {
      /**
       * ID da lista de preço
       */
      id?: number
      /**
       * Nome da lista de preço
       */
      nome?: string
      /**
       * `0` Nenhuma `1` Contato `2` Vendedor `3` Forma de pagamento `4` Região `5` Loja
       */
      categoria?: ICategoria
      /**
       * Preço do produto com esta lista aplicada
       */
      precoLista?: number
    }[]
  }[]
}
