import { Chance } from 'chance'
import { ContasReceber } from '..'
import { InMemoryBlingRepository } from '../../../repositories/bling-in-memory.repository'
import cancelBankSlipsResponse, {
  cancelBankSlipRequest
} from './cancel-bank-slips-response'
import createAttachmentsResponse from './create-attachments-response'
import createResponse, { createRequestBody } from './create-response'
import deleteAttachmentResponse from './delete-attachment-response'
import deleteResponse from './delete-response'
import downloadResponse, { downloadRequestBody } from './download-response'
import findResponse from './find-response'
import getAttachmentsResponse from './get-attachments-response'
import getBankSlipsResponse from './get-bank-slips-response'
import getResponse from './get-response'
import updateResponse, { updateRequestBody } from './update-response'
import { IGetResponse } from '../interfaces/get.interface'
import { IFindResponse } from '../interfaces/find.interface'
import { IGetBankSlipsResponse } from '../interfaces/get-bank-slips.interface'
import { ICreateResponse } from '../interfaces/create.interface'
import { IDownloadResponse } from '../interfaces/download.interface'

const chance = Chance()

describe('Contas a receber entity', () => {
  let repository: InMemoryBlingRepository
  let entity: ContasReceber

  beforeEach(() => {
    repository = new InMemoryBlingRepository()
    entity = new ContasReceber(repository)
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('should delete successfully', async () => {
    const idContaReceber = chance.natural()
    const spy = jest.spyOn(repository, 'destroy')
    repository.setResponse(deleteResponse)

    const response = await entity.delete({ idContaReceber })

    expect(spy).toHaveBeenCalledWith({
      endpoint: 'contas/receber',
      id: String(idContaReceber)
    })
    expect(response).toBe(deleteResponse)
    const typingResponseTest: null = deleteResponse
    expect(typingResponseTest).toBe(deleteResponse)
  })

  it('should get successfully', async () => {
    const spy = jest.spyOn(repository, 'index')
    repository.setResponse(getResponse)

    const response = await entity.get()

    expect(spy).toHaveBeenCalledWith({
      endpoint: 'contas/receber',
      params: {
        limite: undefined,
        pagina: undefined,
        situacoes: undefined,
        tipoFiltroData: undefined,
        dataInicial: undefined,
        dataFinal: undefined,
        idsCategorias: undefined,
        idPortador: undefined,
        idContato: undefined,
        idVendedor: undefined,
        idFormaPagamento: undefined,
        boletoGerado: undefined
      }
    })
    expect(response).toBe(getResponse)
    const typingResponseTest: IGetResponse = getResponse
    expect(typingResponseTest).toBe(getResponse)
  })

  it('should forward every filter on get', async () => {
    const spy = jest.spyOn(repository, 'index')
    repository.setResponse(getResponse)
    const params = {
      pagina: chance.natural(),
      limite: chance.natural(),
      situacoes: [1, 2] as (1 | 2)[],
      tipoFiltroData: 'V' as const,
      idsCategorias: [chance.natural(), chance.natural()],
      idPortador: chance.natural(),
      idContato: chance.natural(),
      idVendedor: chance.natural(),
      idFormaPagamento: chance.natural(),
      boletoGerado: chance.pickone([0, 1] as (0 | 1)[])
    }

    await entity.get({
      ...params,
      dataInicial: '2024-01-01',
      dataFinal: '2024-01-31'
    })

    expect(spy).toHaveBeenCalledWith({
      endpoint: 'contas/receber',
      params: {
        ...params,
        dataInicial: '2024-01-01',
        dataFinal: '2024-01-31'
      }
    })
    const sent = spy.mock.calls[0][0].params as Record<string, unknown>
    expect(Object.keys(sent).filter((k) => sent[k] === undefined)).toEqual([])
  })

  it('should find successfully', async () => {
    const spy = jest.spyOn(repository, 'show')
    const idContaReceber = chance.natural()
    repository.setResponse(findResponse)

    const response = await entity.find({ idContaReceber })

    expect(spy).toHaveBeenCalledWith({
      endpoint: 'contas/receber',
      id: String(idContaReceber)
    })
    expect(response).toBe(findResponse)
    const typingResponseTest: IFindResponse = findResponse
    expect(typingResponseTest).toBe(findResponse)
  })

  it('should get bank slips successfully', async () => {
    const spy = jest.spyOn(repository, 'index')
    const idOrigem = chance.natural()
    repository.setResponse(getBankSlipsResponse)

    const response = await entity.getBankSlips({
      idOrigem
    })

    expect(spy).toHaveBeenCalledWith({
      endpoint: 'contas/receber/boletos',
      params: {
        idOrigem,
        situations: undefined
      }
    })
    expect(response).toBe(getBankSlipsResponse)
    const typingResponseTest: IGetBankSlipsResponse = getBankSlipsResponse
    expect(typingResponseTest).toBe(getBankSlipsResponse)
  })

  it('should create successfully', async () => {
    const spy = jest.spyOn(repository, 'store')
    repository.setResponse(createResponse)

    const response = await entity.create(createRequestBody)

    expect(spy).toHaveBeenCalledWith({
      endpoint: 'contas/receber',
      body: createRequestBody
    })
    expect(response).toBe(createResponse)
    const typingResponseTest: ICreateResponse = createResponse
    expect(typingResponseTest).toBe(createResponse)
  })

  it('should download successfully', async () => {
    const idContaReceber = chance.natural()
    const spy = jest.spyOn(repository, 'store')
    repository.setResponse(downloadResponse)

    const response = await entity.download({
      idContaReceber,
      ...downloadRequestBody
    })

    expect(spy).toHaveBeenCalledWith({
      endpoint: `contas/receber/${idContaReceber}/baixar`,
      body: downloadRequestBody
    })
    expect(response).toBe(downloadResponse)
    const typingResponseTest: IDownloadResponse = downloadResponse
    expect(typingResponseTest).toBe(downloadResponse)
  })

  it('should cancel bank slips successfully', async () => {
    const spy = jest.spyOn(repository, 'store')
    repository.setResponse(cancelBankSlipsResponse)

    const response = await entity.cancelBankSlips(cancelBankSlipRequest)

    expect(spy).toHaveBeenCalledWith({
      endpoint: 'contas/receber/boletos/cancelar',
      body: cancelBankSlipRequest
    })
    expect(response).toBe(cancelBankSlipsResponse)
    const typingResponseTest: null = cancelBankSlipsResponse
    expect(typingResponseTest).toBe(cancelBankSlipsResponse)
  })

  it('should update successfully', async () => {
    const spy = jest.spyOn(repository, 'replace')
    const idContaReceber = chance.natural()
    repository.setResponse(updateResponse)

    const response = await entity.update({
      idContaReceber,
      ...updateRequestBody
    })

    expect(spy).toHaveBeenCalledWith({
      endpoint: 'contas/receber',
      id: String(idContaReceber),
      body: updateRequestBody
    })
    expect(response).toBe(updateResponse)
    const typingResponseTest: null = updateResponse
    expect(typingResponseTest).toBe(updateResponse)
  })

  it('should get attachments successfully', async () => {
    const spy = jest.spyOn(repository, 'show')
    const idContaReceber = chance.natural()
    repository.setResponse(getAttachmentsResponse)

    const response = await entity.getAttachments({ idContaReceber })

    expect(spy).toHaveBeenCalledWith({
      endpoint: 'contas/receber',
      id: `${idContaReceber}/anexos`
    })
    expect(response).toBe(getAttachmentsResponse)
  })

  it('should create attachments successfully', async () => {
    const spy = jest.spyOn(repository, 'store')
    const idContaReceber = chance.natural()
    const arquivo = new Blob(['pdf'], { type: 'application/pdf' })
    repository.setResponse(createAttachmentsResponse)

    const response = await entity.createAttachments({
      idContaReceber,
      arquivos: [arquivo]
    })

    expect(spy).toHaveBeenCalledTimes(1)
    const options = spy.mock.calls[0]?.[0]
    expect(options?.endpoint).toBe(`contas/receber/${idContaReceber}/anexos`)
    expect(options?.body).toBeInstanceOf(FormData)
    const uploaded = (options?.body as FormData).getAll('arquivos[]')
    expect(uploaded).toHaveLength(1)
    expect(uploaded[0]).toBeInstanceOf(Blob)
    expect((uploaded[0] as Blob).size).toBe(arquivo.size)
    expect((uploaded[0] as Blob).type).toBe(arquivo.type)
    expect(response).toBe(createAttachmentsResponse)
  })

  it('should delete attachment successfully', async () => {
    const spy = jest.spyOn(repository, 'destroy')
    const idContaReceber = chance.natural()
    const idAnexo = chance.natural()
    repository.setResponse(deleteAttachmentResponse)

    const response = await entity.deleteAttachment({
      idContaReceber,
      idAnexo
    })

    expect(spy).toHaveBeenCalledWith({
      endpoint: 'contas/receber',
      id: `${idContaReceber}/anexos/${idAnexo}`
    })
    expect(response).toBe(deleteAttachmentResponse)
  })
})
