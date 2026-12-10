// Domínio durável: o que a pessoa ainda sabe, e sabe que sabe, 7 dias depois. Funções puras: sem
// React, sem Firebase, sem estado. Nada aqui é gravado: sai de `answers`.
//
// Acertar na verificação mede desempenho na hora; acertar na revisão, 7 dias depois, mede o que
// ficou (Roediger; Karpicke, 2006). Aqui a conta é mais exigente que o acerto simples do domínio
// (src/lib/dominio.ts): a questão só conta como dominada de forma durável quando a revisão foi
// acertada com "Tenho certeza", o quadrante Firme. Acerto sem certeza na revisão pode ser chute
// ou lembrança vaga, e o erro com certeza é o equívoco que ficou.

import type { Answer } from '../types/domain';
import { maisRecentePor } from './dominio';
import { respostasAVista, type Licao } from './licao';
import { quadranteDe } from './quadrante';

/**
 * A parte das questões da revisão que precisa estar Firme para a lição contar como aprendida. Com
 * 3 questões por revisão, são 2: um deslize não apaga a lição, e um acerto só não basta.
 */
export const FRACAO_PARA_APRENDIDA = 2 / 3;

/** Se a lição conta como aprendida: ao menos `FRACAO_PARA_APRENDIDA` das questões da revisão Firmes. */
export function licaoAprendida(firmesNaRevisao: number, questoesDaRevisao: number): boolean {
    // O desconto evita que 3 × 2/3 vire 2,0000000000000004 e peça 3.
    return questoesDaRevisao > 0 && firmesNaRevisao >= Math.ceil(questoesDaRevisao * FRACAO_PARA_APRENDIDA - 1e-9);
}

export type RespostaDoDuravel = Pick<Answer, 'fase' | 'questionId' | 'topicId' | 'correta' | 'confianca' | 'respondidaEm'>;

export interface DuravelDaLicao {
    topicId: string;
    total: number; // questões da revisão respondidas
    firmesNaVerificacao: number; // das mesmas questões, as acertadas com certeza na verificação
    firmesNaRevisao: number; // as acertadas com certeza na revisão: o domínio durável
    aprendida: boolean;
}

export interface DominioDuravel {
    licoes: DuravelDaLicao[]; // só as lições com a revisão concluída, na ordem de `licoes`
    total: number;
    firmesNaVerificacao: number;
    firmesNaRevisao: number;
    aprendidas: number;
}

/**
 * O domínio durável de cada lição com a revisão concluída, e a soma. Só entram as respostas que já
 * podem aparecer (`respostasAVista`): a revisão pela metade não conta. Cada questão conta uma vez
 * por fase, pela resposta mais recente; a verificação entra só nas questões que a revisão repetiu,
 * para o antes e o depois serem das mesmas questões.
 */
export function dominioDuravel(
    respostas: readonly RespostaDoDuravel[],
    licoes: readonly { topicId: string; ciclo: Licao['ciclo']; estado: Pick<Licao['estado'], 'tipo'> }[]
): DominioDuravel {
    const aVista = maisRecentePor(respostasAVista(respostas, licoes), (r) => `${r.fase}|${r.questionId}`);
    const firme = (r: RespostaDoDuravel | undefined) => r !== undefined && quadranteDe(r.correta, r.confianca) === 'firme';

    const porLicao = licoes.flatMap((licao): DuravelDaLicao[] => {
        const revisao = aVista.filter((r) => r.topicId === licao.topicId && r.fase === 'reteste');
        if (revisao.length === 0) return [];
        const naVerificacao = new Map(
            aVista.filter((r) => r.topicId === licao.topicId && r.fase === 'pos').map((r) => [r.questionId, r])
        );
        const firmesNaRevisao = revisao.filter(firme).length;
        return [
            {
                topicId: licao.topicId,
                total: revisao.length,
                firmesNaVerificacao: revisao.filter((r) => firme(naVerificacao.get(r.questionId))).length,
                firmesNaRevisao,
                aprendida: licaoAprendida(firmesNaRevisao, revisao.length),
            },
        ];
    });

    const soma = (campo: 'total' | 'firmesNaVerificacao' | 'firmesNaRevisao') => porLicao.reduce((s, l) => s + l[campo], 0);
    return {
        licoes: porLicao,
        total: soma('total'),
        firmesNaVerificacao: soma('firmesNaVerificacao'),
        firmesNaRevisao: soma('firmesNaRevisao'),
        aprendidas: porLicao.filter((l) => l.aprendida).length,
    };
}
