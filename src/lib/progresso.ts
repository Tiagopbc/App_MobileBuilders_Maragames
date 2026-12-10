// Os números da tela de Progresso (Fase 5 do plano), calculados das respostas que já podem
// aparecer (`respostasAVista`, em src/lib/licao.ts). Funções puras: sem React, sem Firebase,
// sem estado. Nada aqui é gravado.

import type { Answer, Confianca, Fase } from '../types/domain';
import { maisRecentePor } from './dominio';
import { quadranteDe, semQuadrantes, type Quadrante } from './quadrante';
import { ORDEM_DE_REVISAO, semAcertoPorConfianca, type Taxa } from './resultado';
import { VIRADA_DA_CERTEZA, VIRADA_DA_DUVIDA } from './xp';

/** Com menos respostas que isto, um percentual engana: o Progresso avisa e o relatório mostra só a contagem. */
export const AMOSTRA_MINIMA = 10;

type RespostaDoResumo = Pick<Answer, 'fase' | 'questionId' | 'correta' | 'confianca' | 'respondidaEm'>;

export interface ResumoDasRespostas {
    quadrantes: Record<Quadrante, number>; // uma vez por questão: o que o aluno sabe agora
    porConfianca: Record<Confianca, Taxa>; // a calibração: acerto em cada nível declarado
}

/**
 * Resume um conjunto de respostas. No quadrante, cada questão conta uma vez, pela resposta mais
 * recente em qualquer fase, como no domínio (item 14). No acerto por confiança, cada declaração
 * conta: a questão da verificação que volta na revisão entra duas vezes, porque são duas vezes
 * em que o aluno disse quanto confiava. Dentro da mesma fase, vale a resposta mais recente.
 */
export function resumoDasRespostas(respostas: readonly RespostaDoResumo[]): ResumoDasRespostas {
    const resumo: ResumoDasRespostas = {
        quadrantes: semQuadrantes(),
        porConfianca: semAcertoPorConfianca(),
    };

    for (const r of maisRecentePor(respostas, (x) => x.questionId)) resumo.quadrantes[quadranteDe(r.correta, r.confianca)] += 1;
    for (const r of maisRecentePor(respostas, (x) => `${x.fase}|${x.questionId}`)) {
        resumo.porConfianca[r.confianca].total += 1;
        if (r.correta) resumo.porConfianca[r.confianca].acertos += 1;
    }
    return resumo;
}

/** Com menos respostas que isto num nível, o acerto dele ainda não diz nada sobre a certeza. */
export const AMOSTRA_MINIMA_POR_NIVEL = 5;

export type LeituraDaCalibracao = 'certeza_alta_demais' | 'acerta_mais_do_que_marca' | 'calibrada';

/**
 * O que o acerto por confiança diz da pessoa, em uma frase da tela (docs/embasamento-da-pontuacao-por-certeza.md).
 * Usa as viradas do XP: a certeza que acerta menos de 75% está alta demais, e o palpite que acerta
 * 50% ou mais, ou a dúvida que acerta 75% ou mais, mostram que a pessoa sabe mais do que marca.
 * A certeza alta demais vem primeiro, porque o erro com certeza é o que mais precisa de atenção.
 * Só conta nível com pelo menos `AMOSTRA_MINIMA_POR_NIVEL` respostas; sem nenhum, devolve null.
 */
export function leituraDaCalibracao(porConfianca: Record<Confianca, Taxa>): LeituraDaCalibracao | null {
    const acerto = (nivel: Confianca) => {
        const { acertos, total } = porConfianca[nivel];
        return total >= AMOSTRA_MINIMA_POR_NIVEL ? acertos / total : null;
    };
    const [palpite, duvida, certeza] = [acerto(1), acerto(2), acerto(3)];

    if (certeza !== null && certeza < VIRADA_DA_CERTEZA) return 'certeza_alta_demais';
    if ((palpite !== null && palpite >= VIRADA_DA_DUVIDA) || (duvida !== null && duvida >= VIRADA_DA_CERTEZA)) {
        return 'acerta_mais_do_que_marca';
    }
    return palpite === null && duvida === null && certeza === null ? null : 'calibrada';
}

export interface PassoFeito {
    fase: Fase;
    em: number; // ms da última resposta da fase
    respostas: number;
}

/** Os passos em que o aluno já respondeu algo no tópico, na ordem em que aconteceram. */
export function historicoDoTopico(
    respostas: readonly Pick<Answer, 'fase' | 'topicId' | 'respondidaEm'>[],
    topicId: string
): PassoFeito[] {
    const porFase = new Map<Fase, PassoFeito>();
    for (const r of respostas) {
        if (r.topicId !== topicId) continue;
        const passo = porFase.get(r.fase) ?? { fase: r.fase, em: 0, respostas: 0 };
        passo.em = Math.max(passo.em, r.respondidaEm);
        passo.respostas += 1;
        porFase.set(r.fase, passo);
    }
    return [...porFase.values()].sort((a, b) => a.em - b.em);
}

export interface RevisaoDoTopico {
    topicId: string;
    quadrantes: Record<Quadrante, number>; // uma vez por questão, pela resposta mais recente
}

/**
 * Os tópicos com resposta, do mais fraco para o mais forte: mais pontos cegos primeiro; no
 * empate, mais lacunas; depois, mais frágeis. É a ordem de revisão do resultado do bloco (item
 * 27): o erro com certeza é o equívoco a corrigir antes. `topicos` vem na ordem sugerida do
 * conteúdo, que desempata o resto; tópico sem resposta fica de fora.
 */
export function revisaoPorTopico(
    respostas: readonly (RespostaDoResumo & Pick<Answer, 'topicId'>)[],
    topicos: readonly string[]
): RevisaoDoTopico[] {
    return topicos
        .flatMap((topicId): RevisaoDoTopico[] => {
            const doTopico = respostas.filter((r) => r.topicId === topicId);
            return doTopico.length === 0 ? [] : [{ topicId, quadrantes: resumoDasRespostas(doTopico).quadrantes }];
        })
        // `sort` é estável: no empate completo, fica a ordem sugerida.
        .sort((a, b) => {
            for (const q of ORDEM_DE_REVISAO) {
                if (a.quadrantes[q] !== b.quadrantes[q]) return b.quadrantes[q] - a.quadrantes[q];
            }
            return 0;
        });
}

export interface VereditoDoProgresso {
    total: number; // as questões com resposta à vista, uma vez cada
    firmes: number;
    pontosCegos: number;
    poucas: boolean; // abaixo da amostra mínima: os números mudam rápido
}

/** A frase de abertura do Progresso, calculada dos quadrantes que o resumo já contou. */
export function vereditoDoProgresso(quadrantes: Record<Quadrante, number>): VereditoDoProgresso {
    const total = quadrantes.firme + quadrantes.fragil + quadrantes.lacuna + quadrantes.ponto_cego;
    return { total, firmes: quadrantes.firme, pontosCegos: quadrantes.ponto_cego, poucas: total < AMOSTRA_MINIMA };
}
