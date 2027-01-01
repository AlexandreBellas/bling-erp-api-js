export default {
  data: {
    id: 12345678,
    alertas: [
      {
        code: 49,
        msg: 'Uma ou mais parcelas da venda possuem erros de validação',
        element: 'parcelas',
        namespace: 'VENDAS',
        collection: [
          {
            index: 1,
            code: 12,
            msg: 'Id da forma de pagamento inválido.',
            element: 'formaPagamento',
            namespace: 'VENDAS'
          }
        ]
      }
    ],
    rastreamento: {}
  }
}

export const updateRequestBody = {
  numeroLoja: 'Loja_123',
  contato: {
    id: 12345678
  },
  desconto: {
    valor: 15.45
  },
  itens: [
    {
      codigo: 'BLG-5',
      quantidade: 1,
      valor: 4.9,
      descricao: 'Produto do Bling'
    }
  ],
  parcelas: [
    {
      id: 12345678,
      valor: 123.45
    }
  ],
  transporte: {
    contato: {
      nome: 'Transportador'
    }
  }
}
