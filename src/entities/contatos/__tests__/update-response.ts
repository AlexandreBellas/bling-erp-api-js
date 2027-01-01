export default {
  data: {
    id: 12345678
  }
}

export const updateRequestBody = {
  nome: 'Contato',
  endereco: {
    geral: {
      municipio: 'Bento Gonçalves'
    }
  },
  tiposContato: [
    {
      id: 12345678,
      descricao: 'Fornecedor'
    }
  ]
}
