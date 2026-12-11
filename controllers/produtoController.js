import { Produto } from '../models/Produto.js';

const LIMITE_NOME = 255;
const LIMITE_SKU = 10;

const MENSAGEM_ID_INVALIDO = 'ID de produto inválido.';
const MENSAGEM_NAO_ENCONTRADO = 'Produto não encontrado.';
const MENSAGEM_SKU_DUPLICADO = 'SKU já cadastrado.';
const MENSAGEM_DADOS_INVALIDOS =
    'Informe nome, SKU (até 10 caracteres), preço maior que zero e estoque inteiro maior ou igual a zero.';

