import { Entity } from '../@shared/entity'
import {
  IGetByProductsParams,
  IGetByProductsResponse
} from './interfaces/get-by-products.interface'
import {
  IGetProductsParams,
  IGetProductsResponse
} from './interfaces/get-products.interface'
import { IGetParams, IGetResponse } from './interfaces/get.interface'
import { IFindParams, IFindResponse } from './interfaces/find.interface'

/**
 * Entidade para interação com listas de preços.
 *
 * @see https://developer.bling.com.br/referencia#/Listas%20de%20Pre%C3%A7os
 */
export class ListasPrecos extends Entity {
  /**
   * Obtém listas de preços.
   *
   * @param {IGetParams} params Parâmetros da busca.
   *
   * @returns {Promise<IGetResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Listas%20de%20Pre%C3%A7os/get_listas_precos
   */
  public async get(params?: IGetParams): Promise<IGetResponse> {
    return await this.repository.index({
      endpoint: 'listas-precos',
      params: {
        pagina: params?.pagina,
        limite: params?.limite,
        tipo: params?.tipo,
        categoria: params?.categoria,
        dataInicio: this.prepareStringOrDateParam(params?.dataInicio),
        dataFim: this.prepareStringOrDateParam(params?.dataFim)
      }
    })
  }

  /**
   * Obtém uma lista de preço.
   *
   * @param {IFindParams} params Parâmetros da busca.
   *
   * @returns {Promise<IFindResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Listas%20de%20Pre%C3%A7os/get_listas_precos__idListaPreco_
   */
  public async find(params: IFindParams): Promise<IFindResponse> {
    return await this.repository.show({
      endpoint: 'listas-precos',
      id: String(params.idListaPreco)
    })
  }

  /**
   * Obtém os produtos de uma lista de preço.
   *
   * @param {IGetProductsParams} params Parâmetros da busca.
   *
   * @returns {Promise<IGetProductsResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Listas%20de%20Pre%C3%A7os/get_listas_precos__idListaPreco__produtos
   */
  public async getProducts(
    params: IGetProductsParams
  ): Promise<IGetProductsResponse> {
    return await this.repository.show({
      endpoint: 'listas-precos',
      id: `${params.idListaPreco}/produtos`,
      params: {
        pagina: params.pagina,
        limite: params.limite
      }
    })
  }

  /**
   * Obtém os preços dos produtos nas listas de preços.
   *
   * `idsProdutos` aceita no máximo 100 IDs distintos. `categoria` e `idVinculo`,
   * quando informados, devem ser enviados juntos.
   *
   * @param {IGetByProductsParams} params Parâmetros da busca.
   *
   * @returns {Promise<IGetByProductsResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Listas%20de%20Pre%C3%A7os/get_listas_precos_produtos
   */
  public async getByProducts(
    params: IGetByProductsParams
  ): Promise<IGetByProductsResponse> {
    return await this.repository.index({
      endpoint: 'listas-precos/produtos',
      params: {
        idsProdutos: params.idsProdutos,
        categoria: params.categoria,
        idVinculo: params.idVinculo
      }
    })
  }
}
