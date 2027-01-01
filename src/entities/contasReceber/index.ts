import { Entity } from '../@shared/entity'
import {
  ICancelBankSlipsBody,
  ICancelBankSlipsResponse
} from './interfaces/cancel-bank-slips.interface'
import {
  ICreateAttachmentsBody,
  ICreateAttachmentsParams,
  ICreateAttachmentsResponse
} from './interfaces/create-attachments.interface'
import { ICreateBody, ICreateResponse } from './interfaces/create.interface'
import {
  IDeleteAttachmentParams,
  IDeleteAttachmentResponse
} from './interfaces/delete-attachment.interface'
import { IDeleteParams, IDeleteResponse } from './interfaces/delete.interface'
import {
  IDownloadBody,
  IDownloadParams,
  IDownloadResponse
} from './interfaces/download.interface'
import { IFindParams, IFindResponse } from './interfaces/find.interface'
import {
  IGetAttachmentsParams,
  IGetAttachmentsResponse
} from './interfaces/get-attachments.interface'
import {
  IGetBankSlipsParams,
  IGetBankSlipsResponse
} from './interfaces/get-bank-slips.interface'
import { IGetParams, IGetResponse } from './interfaces/get.interface'
import {
  IUpdateBody,
  IUpdateParams,
  IUpdateResponse
} from './interfaces/update.interface'

/**
 * Entidade para interação com Contas a Receber.
 *
 * @see https://developer.bling.com.br/referencia#/Contas%20a%20Receber
 */
export class ContasReceber extends Entity {
  /**
   * Remove uma conta a receber.
   *
   * @param {IDeleteParams} params Parâmetros da remoção.
   *
   * @returns {Promise<IDeleteResponse>} Não há retorno.
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Contas%20a%20Receber/delete_contas_receber__idContaReceber_
   */
  public async delete(params: IDeleteParams): Promise<IDeleteResponse> {
    return await this.repository.destroy({
      endpoint: 'contas/receber',
      id: String(params.idContaReceber)
    })
  }

  /**
   * Obtém contas a receber.
   *
   * @param {IGetParams} params Parâmetros da busca.
   *
   * @returns {Promise<IGetResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Contas%20a%20Receber/get_contas_receber
   */
  public async get(params?: IGetParams): Promise<IGetResponse> {
    return await this.repository.index({
      endpoint: 'contas/receber',
      params: {
        pagina: params?.pagina,
        limite: params?.limite,
        situacoes: params?.situacoes,
        tipoFiltroData: params?.tipoFiltroData,
        dataInicial: this.prepareStringOrDateParam(params?.dataInicial),
        dataFinal: this.prepareStringOrDateParam(params?.dataFinal),
        idsCategorias: params?.idsCategorias,
        idPortador: params?.idPortador,
        idContato: params?.idContato,
        idVendedor: params?.idVendedor,
        idFormaPagamento: params?.idFormaPagamento,
        boletoGerado: params?.boletoGerado
      }
    })
  }

  /**
   * Obtém uma conta a receber.
   *
   * @param {IFindParams} params Parâmetros da busca.
   *
   * @returns {Promise<IFindResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Contas%20a%20Receber/get_contas_receber__idContaReceber_
   */
  public async find(params: IFindParams): Promise<IFindResponse> {
    return await this.repository.show({
      endpoint: 'contas/receber',
      id: String(params.idContaReceber)
    })
  }

  /**
   * Obtém boletos de contas a receber.
   *
   * @param {IGetBankSlipsParams} params Parâmetros da busca.
   *
   * @returns {Promise<IGetBankSlipsResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Contas%20a%20Receber/get_contas_receber_boletos
   */
  public async getBankSlips(
    params: IGetBankSlipsParams
  ): Promise<IGetBankSlipsResponse> {
    return await this.repository.index({
      endpoint: 'contas/receber/boletos',
      params: {
        idOrigem: params.idOrigem,
        situacoes: params.situacoes
      }
    })
  }

  /**
   * Cria uma conta a receber.
   *
   * @param {ICreateBody} body O conteúdo para a criação.
   *
   * @returns {Promise<ICreateResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Contas%20a%20Receber/post_contas_receber
   */
  public async create(body: ICreateBody): Promise<ICreateResponse> {
    return await this.repository.store({
      endpoint: 'contas/receber',
      body
    })
  }

  /**
   * Cria o recebimento de uma conta a receber.
   *
   * @param {IDownloadParams & IDownloadBody} params O conteúdo para a criação.
   *
   * @returns {Promise<IDownloadResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Contas%20a%20Receber/post_contas_receber__idContaReceber__baixar
   */
  public async download(
    params: IDownloadParams & IDownloadBody
  ): Promise<IDownloadResponse> {
    const { idContaReceber, ...body } = params
    return await this.repository.store({
      endpoint: `contas/receber/${idContaReceber}/baixar`,
      body
    })
  }

  /**
   * Cancelar Boletos - Bling Conta.
   *
   * @param {ICancelBankSlipsBody} body Parâmetros do cancelamento.
   *
   * @returns {Promise<ICancelBankSlipsResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Contas%20a%20Receber/post_contas_receber_boletos_cancelar
   */
  public async cancelBankSlips(
    body: ICancelBankSlipsBody
  ): Promise<ICancelBankSlipsResponse> {
    return await this.repository.store({
      endpoint: 'contas/receber/boletos/cancelar',
      body
    })
  }

  /**
   * Altera uma conta a receber.
   *
   * @param {IUpdateParams & IUpdateBody} params Os parâmetros da atualização.
   *
   * @return {Promise<IUpdateResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Contas%20a%20Receber/put_contas_receber__idContaReceber_
   */
  public async update(
    params: IUpdateParams & IUpdateBody
  ): Promise<IUpdateResponse> {
    const { idContaReceber, ...body } = params

    return await this.repository.replace({
      endpoint: 'contas/receber',
      id: String(idContaReceber),
      body
    })
  }

  /**
   * Obtém os anexos de uma conta a receber.
   *
   * @param {IGetAttachmentsParams} params Parâmetros da busca.
   *
   * @returns {Promise<IGetAttachmentsResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Contas%20a%20Receber/get_contas_receber__idContaReceber__anexos
   */
  public async getAttachments(
    params: IGetAttachmentsParams
  ): Promise<IGetAttachmentsResponse> {
    return await this.repository.show({
      endpoint: 'contas/receber',
      id: `${params.idContaReceber}/anexos`
    })
  }

  /**
   * Anexa arquivos a uma conta a receber.
   *
   * Envia `multipart/form-data` no campo `arquivos[]`. Até 10 arquivos por requisição, de até 10 MB cada.
   *
   * @param {ICreateAttachmentsParams & ICreateAttachmentsBody} params Os parâmetros do anexo.
   *
   * @returns {Promise<ICreateAttachmentsResponse>}
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Contas%20a%20Receber/post_contas_receber__idContaReceber__anexos
   */
  public async createAttachments(
    params: ICreateAttachmentsParams & ICreateAttachmentsBody
  ): Promise<ICreateAttachmentsResponse> {
    const body = new FormData()
    for (const arquivo of params.arquivos) {
      body.append('arquivos[]', arquivo)
    }

    return await this.repository.store({
      endpoint: `contas/receber/${params.idContaReceber}/anexos`,
      body
    })
  }

  /**
   * Remove um anexo de uma conta a receber.
   *
   * @param {IDeleteAttachmentParams} params Parâmetros da remoção.
   *
   * @returns {Promise<IDeleteAttachmentResponse>} Não há retorno.
   * @throws {BlingApiException|BlingInternalException}
   *
   * @see https://developer.bling.com.br/referencia#/Contas%20a%20Receber/delete_contas_receber__idContaReceber__anexos__idAnexo_
   */
  public async deleteAttachment(
    params: IDeleteAttachmentParams
  ): Promise<IDeleteAttachmentResponse> {
    return await this.repository.destroy({
      endpoint: 'contas/receber',
      id: `${params.idContaReceber}/anexos/${params.idAnexo}`
    })
  }
}
