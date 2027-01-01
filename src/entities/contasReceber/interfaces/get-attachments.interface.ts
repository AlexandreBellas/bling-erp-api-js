export interface IGetAttachmentsParams {
  /**
   * ID da conta a receber
   */
  idContaReceber: number
}

export interface IGetAttachmentsResponse {
  data?: {
    /**
     * ID do anexo
     */
    id?: number
    nome?: string
    /**
     * Tamanho do arquivo em bytes
     */
    tamanho?: number
    dataInclusao?: string
    /**
     * Link temporário para download, válido por 1 hora
     */
    link?: string
  }[]
}
