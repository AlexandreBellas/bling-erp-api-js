import { IGetByProductsResponse } from '../interfaces/get-by-products.interface'

const getByProductsResponse: IGetByProductsResponse = {
  data: [
    {
      idProduto: 12345678,
      preco: 100,
      listasPrecos: [
        {
          id: 12345678,
          nome: 'Atacado SP',
          categoria: 2,
          precoLista: 90
        }
      ]
    }
  ]
}

export default getByProductsResponse
