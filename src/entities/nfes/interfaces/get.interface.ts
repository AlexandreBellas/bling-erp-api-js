import IUF from '../../@shared/types/uf.type'
import { ISituacao } from '../types/situacao.type'
import { ITipo, ITipoFiltro } from '../types/tipo.type'

export interface IGetParams {
  /**
   * N° da página da listagem
   */
  pagina?: number
  /**
   * Quantidade de registros que devem ser exibidos por página
   */
  limite?: number
  /**
   * Número do pedido na loja
   */
  numeroLoja?: string
  /**
   * ID do contato do transportador
   */
  idTransportador?: number
  /**
   * Chave de acesso da NF-e
   */
  chaveAcesso?: number
  /**
   * Número da nota
   */
  numero?: number
  /**
   * Série da nota
   */
  serie?: number
  /**
   *
   */
  situacao?: ISituacao
  /**
   *
   */
  tipo?: ITipoFiltro
  /**
   * Data e hora inicial de emissão. Se omitida com dataEmissaoFinal, usa os últimos 30 dias a partir da data final; se ambas omitidas, últimos 30 dias.
   */
  dataEmissaoInicial?: string
  /**
   * Data e hora final de emissão. Intervalo máximo de 365 dias quando dataEmissaoInicial também for informada.
   */
  dataEmissaoFinal?: string
}

export interface IGetResponse {
  data: {
    id?: number
    tipo: ITipo
    situacao?: ISituacao
    numero: string
    chaveAcesso?: string
    dataEmissao?: string
    dataOperacao: string
    contato: {
      id?: number
      nome: string
      numeroDocumento: string
      ie?: string
      rg?: string
      telefone?: string
      email?: string
      endereco?: {
        endereco: string
        numero?: string
        complemento?: string
        bairro: string
        cep?: string
        municipio: string
        uf?: IUF
        pais?: string
      }
    }
    naturezaOperacao: { id: number }
    loja?: { id: number }
  }[]
}
