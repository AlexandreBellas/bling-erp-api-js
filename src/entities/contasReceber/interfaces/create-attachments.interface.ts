import { IDefaultErrorFieldsResponse } from '../../@shared/interfaces/error.interface'

export interface ICreateAttachmentsParams {
  /**
   * ID da conta a receber
   */
  idContaReceber: number
}

export interface ICreateAttachmentsBody {
  /**
   * Arquivos a anexar. Até 10 arquivos por requisição, de até 10 MB cada.
   */
  arquivos: Blob[]
}

export interface ICreateAttachmentsResponse {
  data?: {
    /**
     * ID do anexo criado
     */
    id?: number
    nome?: string
    /**
     * Tamanho do arquivo em bytes
     */
    tamanho?: number
  }[]
  /**
   * Presente na resposta `200` quando parte dos arquivos falha.
   */
  alertas?: IDefaultErrorFieldsResponse[]
}
