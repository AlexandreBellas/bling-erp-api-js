/**
 * Categoria usada no filtro de `GET /listas-precos/produtos`.
 *
 * Difere de `ICategoria`: não inclui `0` Nenhuma nem `4` Região.
 *
 * - `1`: Contato
 * - `2`: Vendedor
 * - `3`: Forma de pagamento
 * - `5`: Loja
 */
export type ICategoriaFiltro = 1 | 2 | 3 | 5
