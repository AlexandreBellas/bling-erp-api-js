import { IGetProductsResponse } from '../interfaces/get-products.interface'

const getProductsResponse: IGetProductsResponse = {
  data: [
    {
      id: 12345678,
      codigo: 'COKE-01',
      preco: 100,
      precoLista: 90
    }
  ],
  paginacao: {
    totalRegistros: 200,
    registrosPagina: 100
  }
}

export default getProductsResponse
