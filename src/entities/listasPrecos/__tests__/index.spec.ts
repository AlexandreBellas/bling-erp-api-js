import { Chance } from 'chance'
import { ListasPrecos } from '..'
import { InMemoryBlingRepository } from '../../../repositories/bling-in-memory.repository'
import { IFindResponse } from '../interfaces/find.interface'
import { IGetByProductsResponse } from '../interfaces/get-by-products.interface'
import { IGetProductsResponse } from '../interfaces/get-products.interface'
import { IGetResponse } from '../interfaces/get.interface'
import { ICategoriaFiltro } from '../types/categoria-filtro.type'
import { ICategoria } from '../types/categoria.type'
import { ITipo } from '../types/tipo.type'
import findResponse from './find-response'
import getByProductsResponse from './get-by-products-response'
import getProductsResponse from './get-products-response'
import getResponse from './get-response'

const chance = Chance()

describe('ListasPrecos entity', () => {
  let repository: InMemoryBlingRepository
  let entity: ListasPrecos

  beforeEach(() => {
    repository = new InMemoryBlingRepository()
    entity = new ListasPrecos(repository)
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('should get successfully', async () => {
    const spy = jest.spyOn(repository, 'index')
    repository.setResponse(getResponse)
    const pagina = chance.natural()
    const limite = chance.natural()
    const tipo = chance.pickone([1, 2, 3]) as ITipo
    const categoria = chance.pickone([0, 1, 2, 3, 4, 5]) as ICategoria
    const dataInicio = '2026-01-01'
    const dataFim = '2026-12-31'
    const response = await entity.get({
      pagina,
      limite,
      tipo,
      categoria,
      dataInicio,
      dataFim
    })

    expect(spy).toHaveBeenCalledWith({
      endpoint: 'listas-precos',
      params: {
        pagina,
        limite,
        tipo,
        categoria,
        dataInicio,
        dataFim
      }
    })
    expect(response).toBe(getResponse)

    const typingResponseTest: IGetResponse = getResponse
    expect(typingResponseTest).toBe(getResponse)
  })

  it('should find successfully', async () => {
    const spy = jest.spyOn(repository, 'show')
    repository.setResponse(findResponse)
    const idListaPreco = chance.natural()
    const response = await entity.find({ idListaPreco })

    expect(spy).toHaveBeenCalledWith({
      endpoint: 'listas-precos',
      id: String(idListaPreco)
    })
    expect(response).toBe(findResponse)

    const typingResponseTest: IFindResponse = findResponse
    expect(typingResponseTest).toBe(findResponse)
  })

  it('should get products successfully', async () => {
    const spy = jest.spyOn(repository, 'show')
    repository.setResponse(getProductsResponse)
    const idListaPreco = chance.natural()
    const pagina = chance.natural()
    const limite = chance.natural()
    const response = await entity.getProducts({ idListaPreco, pagina, limite })

    expect(spy).toHaveBeenCalledWith({
      endpoint: 'listas-precos',
      id: `${idListaPreco}/produtos`,
      params: {
        pagina,
        limite
      }
    })
    expect(response).toBe(getProductsResponse)

    const typingResponseTest: IGetProductsResponse = getProductsResponse
    expect(typingResponseTest).toBe(getProductsResponse)
  })

  it('should get by products successfully', async () => {
    const spy = jest.spyOn(repository, 'index')
    repository.setResponse(getByProductsResponse)
    const idsProdutos = [chance.natural(), chance.natural()]
    const categoria = chance.pickone([1, 2, 3, 5]) as ICategoriaFiltro
    const idVinculo = chance.natural()
    const response = await entity.getByProducts({
      idsProdutos,
      categoria,
      idVinculo
    })

    expect(spy).toHaveBeenCalledWith({
      endpoint: 'listas-precos/produtos',
      params: {
        idsProdutos,
        categoria,
        idVinculo
      }
    })
    expect(response).toBe(getByProductsResponse)

    const typingResponseTest: IGetByProductsResponse = getByProductsResponse
    expect(typingResponseTest).toBe(getByProductsResponse)
  })
})
