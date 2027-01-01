import { Entity } from '../@shared/entity'
import { ICreateBody, ICreateResponse } from './interfaces/create.interface'
import {
  IDownloadDocumentParams,
  IDownloadDocumentResponse
} from './interfaces/download-document.interface'
import { IDeleteParams, IDeleteResponse } from './interfaces/delete.interface'
import { IFindParams, IFindResponse } from './interfaces/find.interface'
import { IGetParams, IGetResponse } from './interfaces/get.interface'
import {
  IPostAccountsParams,
  IPostAccountsResponse
} from './interfaces/post-accounts.interface'
import {
  IPostStockToDepositParams,
  IPostStockToDepositResponse
} from './interfaces/post-stock-to-deposit.interface'
import {
  IPostStockParams,
  IPostStockResponse
} from './interfaces/post-stock.interface'
import {
  IReverseAccountsParams,
  IReverseAccountsResponse
} from './interfaces/reverse-accounts.interface'
import {
  IReverseStockParams,
  IReverseStockResponse
} from './interfaces/reverse-stock.interface'
import { ISendParams, ISendResponse } from './interfaces/send.interface'
import {
  IUpdateBody,
  IUpdateParams,
  IUpdateResponse
} from './interfaces/update.interface'

/**
 * Entidade para interação com notas fiscais eletrônicas.
 *
 * @see https://developer.bling.com.br/referencia#/Notas%20Fiscais%20Eletr%C3%B4nicas
 */
export class Nfes extends Entity {
  /**
   * Remove múltiplas notas fiscais.
   *
   * @param {IDeleteParams} params Parâmetros da remoção.
   *
   * @returns {Promise<IDeleteResponse>} Retorno da deleção.
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Notas%20Fiscais%20Eletr%C3%B4nicas/delete_nfe
   */
  public async delete(params: IDeleteParams): Promise<IDeleteResponse> {
    return await this.repository.destroy({
      endpoint: 'nfe',
      id: '',
      params: {
        idsNotas: params.idsNotas
      }
    })
  }

  /**
   * Obtém notas fiscais.
   *
   * Sem `dataEmissaoInicial` e `dataEmissaoFinal`, a listagem considera somente notas emitidas nos últimos 30 dias.
   *
   * @param {IGetParams} params Parâmetros da busca.
   *
   * @returns {Promise<IGetResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Notas%20Fiscais%20Eletr%C3%B4nicas/get_nfe
   */
  public async get(params?: IGetParams): Promise<IGetResponse> {
    return await this.repository.index({
      endpoint: 'nfe',
      params: {
        pagina: params?.pagina,
        limite: params?.limite,
        numeroLoja: params?.numeroLoja,
        idTransportador: params?.idTransportador,
        chaveAcesso: params?.chaveAcesso,
        numero: params?.numero,
        serie: params?.serie,
        situacao: params?.situacao,
        tipo: params?.tipo,
        dataEmissaoInicial: this.prepareStringOrDateParam(
          params?.dataEmissaoInicial
        ),
        dataEmissaoFinal: this.prepareStringOrDateParam(
          params?.dataEmissaoFinal
        )
      }
    })
  }

  /**
   * Obtém uma nota fiscal.
   *
   * @param {IFindParams} params Parâmetros da busca.
   *
   * @returns {Promise<IFindResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Notas%20Fiscais%20Eletr%C3%B4nicas/get_nfe__idNotaFiscal_
   */
  public async find(params: IFindParams): Promise<IFindResponse> {
    return await this.repository.show({
      endpoint: 'nfe',
      id: String(params.idNotaFiscal)
    })
  }

  /**
   * Cria uma nota fiscal.
   *
   * @param {ICreateBody} body O conteúdo para a criação.
   *
   * @returns {Promise<ICreateResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Notas%20Fiscais%20Eletr%C3%B4nicas/post_nfe
   */
  public async create(body: ICreateBody): Promise<ICreateResponse> {
    return await this.repository.store({
      endpoint: 'nfe',
      body
    })
  }

  /**
   * Envia uma nota fiscal.
   *
   * @param {ISendParams} params O conteúdo para a criação.
   *
   * @returns {Promise<ISendResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Notas%20Fiscais%20Eletr%C3%B4nicas/post_nfe__idNotaFiscal__enviar
   */
  public async send(params: ISendParams): Promise<ISendResponse> {
    return await this.repository.store({
      endpoint: `nfe/${params.idNotaFiscal}/enviar`,
      body: {},
      params: {
        enviarEmail: params.enviarEmail
      }
    })
  }

  /**
   * Lança as contas de uma nota fiscal.
   *
   * @param {IPostAccountsParams} params O conteúdo para o lançamento.
   *
   * @returns {Promise<IPostAccountsResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Notas%20Fiscais%20Eletr%C3%B4nicas/post_nfe__idNotaFiscal__lancar_contas
   */
  public async postAccounts(
    params: IPostAccountsParams
  ): Promise<IPostAccountsResponse> {
    return await this.repository.store({
      endpoint: `nfe/${params.idNotaFiscal}/lancar-contas`,
      body: {}
    })
  }

  /**
   * Estorna as contas de uma nota fiscal.
   *
   * @param {IReverseAccountsParams} params O conteúdo para o estorno.
   *
   * @returns {Promise<IReverseAccountsResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Notas%20Fiscais%20Eletr%C3%B4nicas/post_nfe__idNotaFiscal__estornar_contas
   */
  public async reverseAccounts(
    params: IReverseAccountsParams
  ): Promise<IReverseAccountsResponse> {
    return await this.repository.store({
      endpoint: `nfe/${params.idNotaFiscal}/estornar-contas`,
      body: {}
    })
  }

  /**
   * Lança o estoque de uma nota fiscal no depósito padrão.
   *
   * @param {IPostStockParams} params O conteúdo para o lançamento.
   *
   * @returns {Promise<IPostStockResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Notas%20Fiscais%20Eletr%C3%B4nicas/post_nfe__idNotaFiscal__lancar_estoque
   */
  public async postStock(
    params: IPostStockParams
  ): Promise<IPostStockResponse> {
    return await this.repository.store({
      endpoint: `nfe/${params.idNotaFiscal}/lancar-estoque`,
      body: {}
    })
  }

  /**
   * Lança o estoque de uma nota fiscal especificando o depósito.
   *
   * @param {IPostStockToDepositParams} params O conteúdo para o lançamento.
   *
   * @returns {Promise<IPostStockToDepositResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Notas%20Fiscais%20Eletr%C3%B4nicas/post_nfe__idNotaFiscal__lancar_estoque__idDeposito_
   */
  public async postStockToDeposit(
    params: IPostStockToDepositParams
  ): Promise<IPostStockToDepositResponse> {
    return await this.repository.store({
      endpoint: `nfe/${params.idNotaFiscal}/lancar-estoque/${params.idDeposito}`,
      body: {}
    })
  }

  /**
   * Estorna o estoque de uma nota fiscal.
   *
   * @param {IReverseStockParams} params O conteúdo para o estorno.
   *
   * @returns {Promise<IReverseStockResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Notas%20Fiscais%20Eletr%C3%B4nicas/post_nfe__idNotaFiscal__estornar_estoque
   */
  public async reverseStock(
    params: IReverseStockParams
  ): Promise<IReverseStockResponse> {
    return await this.repository.store({
      endpoint: `nfe/${params.idNotaFiscal}/estornar-estoque`,
      body: {}
    })
  }

  /**
   * Altera uma nota fiscal.
   *
   * @param {IUpdateParams & IUpdateBody} params Os parâmetros da atualização.
   *
   * @return {Promise<IUpdateResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Notas%20Fiscais%20Eletr%C3%B4nicas/put_nfe__idNotaFiscal_
   */
  public async update(
    params: IUpdateParams & IUpdateBody
  ): Promise<IUpdateResponse> {
    const { idNotaFiscal, ...body } = params

    return await this.repository.replace({
      endpoint: 'nfe',
      id: String(idNotaFiscal),
      body
    })
  }

  /**
   * Obtém o DANFE ou o XML de uma NF-e pela chave de acesso.
   *
   * @param {IDownloadDocumentParams} params Parâmetros da busca.
   *
   * @returns {Promise<IDownloadDocumentResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Notas%20Fiscais%20Eletr%C3%B4nicas/get_nfe_documento__chaveAcesso_
   */
  public async downloadDocument(
    params: IDownloadDocumentParams
  ): Promise<IDownloadDocumentResponse> {
    return await this.repository.show({
      endpoint: 'nfe/documento',
      id: params.chaveAcesso,
      params: {
        formato: params.formato
      }
    })
  }
}
