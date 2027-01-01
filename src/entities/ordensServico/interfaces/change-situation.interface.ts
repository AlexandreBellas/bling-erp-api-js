export interface IChangeSituationParams {
  /**
   * ID da ordem de serviço
   */
  idOrdemServico: number
  /**
   * ID da situação da ordem de serviço
   */
  idSituacao: number
}

/**
 * `204` não tem corpo. `200` traz avisos quando a situação muda e uma ação
 * automática da transição falha.
 */
export type IChangeSituationResponse = null | {
  data?: {
    /**
     * Avisos das ações automáticas que não foram executadas.
     */
    alertas?: string[]
  }
}
