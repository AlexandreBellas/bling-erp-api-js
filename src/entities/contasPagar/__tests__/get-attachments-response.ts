import { IGetAttachmentsResponse } from '../interfaces/get-attachments.interface'

const getAttachmentsResponse: IGetAttachmentsResponse = {
  data: [
    {
      id: 12345678,
      nome: 'nfse-1234.pdf',
      tamanho: 20480,
      dataInclusao: '2026-11-26 18:30:00',
      link: 'https://example.com/anexo'
    }
  ]
}

export default getAttachmentsResponse
