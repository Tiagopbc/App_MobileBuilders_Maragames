import type { Confianca, Fase } from '../../types/domain';
import { dominioDuravel, licaoAprendida } from '../duravel';
import type { EstadoDaLicao } from '../licao';

const DIA = 24 * 60 * 60 * 1000;
const DIA_1 = Date.UTC(2026, 9, 6, 15);

const r = (fase: Fase, questionId: string, correta: boolean, confianca: Confianca, respondidaEm = DIA_1) => ({
    fase,
    questionId,
    topicId: questionId.split('_')[0],
    correta,
    confianca,
    respondidaEm,
});
const licao = (topicId: string, tipo: EstadoDaLicao['tipo']) => ({ topicId, ciclo: 'completo' as const, estado: { tipo } });

// A verificação de MDA, toda acertada com certeza.
const verificacao = [r('pos', 'mda_b1', true, 3), r('pos', 'mda_b2', true, 3), r('pos', 'mda_b3', true, 3)];
const revisao = (b1: [boolean, Confianca], b2: [boolean, Confianca], b3: [boolean, Confianca]) => [
    r('reteste', 'mda_b1', ...b1, DIA_1 + 7 * DIA),
    r('reteste', 'mda_b2', ...b2, DIA_1 + 7 * DIA),
    r('reteste', 'mda_b3', ...b3, DIA_1 + 7 * DIA),
];

describe('licaoAprendida', () => {
    it('pede 2 de 3 questões firmes na revisão', () => {
        expect(licaoAprendida(2, 3)).toBe(true);
        expect(licaoAprendida(1, 3)).toBe(false);
        expect(licaoAprendida(0, 0)).toBe(false);
    });
});

describe('dominioDuravel', () => {
    it('só conta como durável o acerto com certeza na revisão', () => {
        // Na revisão: certo com certeza, certo com dúvida, errado com certeza.
        const respostas = [...verificacao, ...revisao([true, 3], [true, 2], [false, 3])];
        const duravel = dominioDuravel(respostas, [licao('mda', 'concluida')]);

        expect(duravel.licoes).toEqual([{ topicId: 'mda', total: 3, firmesNaVerificacao: 3, firmesNaRevisao: 1, aprendida: false }]);
        expect(duravel).toMatchObject({ total: 3, firmesNaVerificacao: 3, firmesNaRevisao: 1, aprendidas: 0 });
    });

    it('com 2 das 3 firmes na revisão, a lição conta como aprendida', () => {
        const respostas = [...verificacao, ...revisao([true, 3], [true, 3], [true, 1])];

        expect(dominioDuravel(respostas, [licao('mda', 'concluida')]).aprendidas).toBe(1);
    });

    it('a revisão pela metade não aparece: a lição ainda não foi concluída', () => {
        const respostas = [...verificacao, r('reteste', 'mda_b1', true, 3, DIA_1 + 7 * DIA)];

        expect(dominioDuravel(respostas, [licao('mda', 'revisao')])).toEqual({
            licoes: [],
            total: 0,
            firmesNaVerificacao: 0,
            firmesNaRevisao: 0,
            aprendidas: 0,
        });
    });

    it('a lição sem revisão fica de fora da conta', () => {
        const respostas = [...verificacao, ...revisao([true, 3], [true, 3], [true, 3]), r('pos', 'gdd_b1', true, 3)];
        const duravel = dominioDuravel(respostas, [licao('mda', 'concluida'), licao('gdd', 'aguardando_revisao')]);

        expect(duravel.licoes.map((l) => l.topicId)).toEqual(['mda']);
    });
});
