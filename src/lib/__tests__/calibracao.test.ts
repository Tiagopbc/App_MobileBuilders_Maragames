import type { Confianca, Fase } from '../../types/domain';
import {
    BONUS_POR_SEMANA_CALIBRADA,
    RESPOSTAS_POR_SEMANA,
    bonusDeCalibracao,
    semanasDeCalibracao,
    viesDaCalibracao,
    type EntradaDaCalibracao,
} from '../calibracao';
import type { EstadoDaLicao } from '../licao';

const HORA = 60 * 60 * 1000;
const DIA = 24 * HORA;
// Meio-dia de segunda, 05/10/2026, em São Luís (UTC−3), e a meia-noite em que essa semana começa.
const SEGUNDA = Date.UTC(2026, 9, 5, 15);
const INICIO_DA_SEMANA = Date.UTC(2026, 9, 5, 3);
const PROXIMA_SEGUNDA = INICIO_DA_SEMANA + 7 * DIA;

let numero = 0;
const r = (fase: Fase, correta: boolean, confianca: Confianca, respondidaEm: number, questionId = `gdd_p${++numero}`) => ({
    fase,
    questionId,
    topicId: questionId.split('_')[0],
    correta,
    confianca,
    respondidaEm,
});
// `n` respostas de prática com a mesma certeza, `certas` delas corretas.
const pratica = (n: number, certas: number, confianca: Confianca, respondidaEm = SEGUNDA) =>
    Array.from({ length: n }, (_, i) => r('pratica', i < certas, confianca, respondidaEm + i * 1000));

const semanas = (respostas: EntradaDaCalibracao['respostas'], agora = PROXIMA_SEGUNDA + HORA, licoes: EntradaDaCalibracao['licoes'] = []) =>
    semanasDeCalibracao({ respostas, licoes, agora });
const licao = (tipo: EstadoDaLicao['tipo']) => [{ topicId: 'mda', ciclo: 'completo' as const, estado: { tipo } }];

describe('viesDaCalibracao', () => {
    it('é a certeza média declarada menos o acerto', () => {
        // Tenho certeza declara 87,5%; 1 acerto em 2 é 50%.
        expect(viesDaCalibracao([r('pratica', true, 3, SEGUNDA), r('pratica', false, 3, SEGUNDA)])).toBeCloseTo(0.375);
        // Palpite declara 37,5% e acertou tudo: certeza de menos.
        expect(viesDaCalibracao([r('pratica', true, 1, SEGUNDA)])).toBeCloseTo(-0.625);
    });

    it('sem resposta, não há viés', () => {
        expect(viesDaCalibracao([])).toBeNull();
    });
});

describe('semanasDeCalibracao', () => {
    it('a semana em que a certeza combina com o acerto é calibrada, depois de fechar', () => {
        // 9 de 10 com Tenho certeza: 87,5% declarado, 90% de acerto.
        const [semana] = semanas(pratica(10, 9, 3));

        expect(semana).toMatchObject({ inicio: INICIO_DA_SEMANA, fim: PROXIMA_SEGUNDA, respostas: 10, fechada: true, calibrada: true });
        expect(semana.vies).toBeCloseTo(-0.025);
        expect(semana.acerto).toBeCloseTo(0.9);
        expect(semana.certezaMedia).toBeCloseTo(0.875);
    });

    it('antes de fechar, a semana não conta, por melhor que esteja; fecha logo depois da meia-noite de segunda', () => {
        expect(semanas(pratica(10, 9, 3), PROXIMA_SEGUNDA)[0].calibrada).toBe(false);
        const [semana] = semanas(pratica(10, 9, 3), PROXIMA_SEGUNDA - 1);

        expect(semana).toMatchObject({ fechada: false, calibrada: false });
    });

    it(`com menos de ${RESPOSTAS_POR_SEMANA} respostas, a semana não conta`, () => {
        expect(semanas(pratica(RESPOSTAS_POR_SEMANA - 1, 8, 3))[0].calibrada).toBe(false);
    });

    it('certeza demais não é calibrada: Tenho certeza em tudo, metade certa', () => {
        expect(semanas(pratica(10, 5, 3))[0].calibrada).toBe(false);
    });

    it('no limite exato da tolerância, a semana é calibrada, apesar do arredondamento', () => {
        // 5 com certeza e 5 com dúvida: 75% declarado; 6 certas: 60%. O viés é 0,15, o limite.
        const respostas = [...pratica(5, 5, 3), ...pratica(5, 1, 2, SEGUNDA + HORA)];

        expect(semanas(respostas)[0].calibrada).toBe(true);
    });

    it('certeza de menos também não: Palpite em tudo, tudo certo', () => {
        expect(semanas(pratica(10, 10, 1))[0].calibrada).toBe(false);
    });

    it('quem mistura os níveis com sinceridade é calibrado: certeza no que sabe, palpite no que não sabe', () => {
        // 6 com certeza, todas certas; 4 no palpite, 1 certa. Declarado 67,5%, acerto 70%.
        const respostas = [...pratica(6, 6, 3), ...pratica(4, 1, 1, SEGUNDA + HORA)];

        expect(semanas(respostas)[0].calibrada).toBe(true);
    });

    it('a semana vai de segunda a domingo, no fuso de São Luís', () => {
        // 23:30 de domingo em São Luís já é segunda no UTC, mas ainda é a semana anterior para o app.
        const domingoANoite = PROXIMA_SEGUNDA - 30 * 60 * 1000;
        const resultado = semanas([r('pratica', true, 3, domingoANoite), r('pratica', true, 3, PROXIMA_SEGUNDA + HORA)], PROXIMA_SEGUNDA + 7 * DIA);

        expect(resultado.map((s) => s.inicio)).toEqual([INICIO_DA_SEMANA, PROXIMA_SEGUNDA]);
    });

    it('o diagnóstico respondido numa semana entra na semana em que a verificação termina', () => {
        const respostas = [r('pre', true, 3, SEGUNDA, 'mda_a1'), r('pos', true, 3, SEGUNDA + 8 * DIA, 'mda_b1')];
        const resultado = semanas(respostas, PROXIMA_SEGUNDA + 7 * DIA, licao('aguardando_revisao'));

        expect(resultado).toHaveLength(1);
        expect(resultado[0]).toMatchObject({ inicio: PROXIMA_SEGUNDA, respostas: 2 });
    });

    it('um bloco sem feedback pela metade não entra: ele ainda não pode aparecer', () => {
        const respostas = [r('pre', true, 3, SEGUNDA, 'mda_a1'), r('pos', true, 3, SEGUNDA, 'mda_b1')];

        expect(semanas(respostas, PROXIMA_SEGUNDA, licao('verificacao'))).toEqual([]);
    });

    it('dentro da semana, a questão respondida duas vezes na mesma fase conta uma vez', () => {
        const respostas = [r('pratica', false, 3, SEGUNDA, 'gdd_x'), r('pratica', true, 3, SEGUNDA + HORA, 'gdd_x')];

        expect(semanas(respostas)[0]).toMatchObject({ respostas: 1, acerto: 1 });
    });
});

describe('bonusDeCalibracao', () => {
    it(`cada semana calibrada vale ${BONUS_POR_SEMANA_CALIBRADA} XP`, () => {
        expect(bonusDeCalibracao([{ calibrada: true }, { calibrada: false }, { calibrada: true }])).toBe(2 * BONUS_POR_SEMANA_CALIBRADA);
        expect(bonusDeCalibracao([])).toBe(0);
    });
});
