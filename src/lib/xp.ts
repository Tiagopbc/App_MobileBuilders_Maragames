// XP pela pontuação por certeza de Gardner-Medwin, com o erro adaptado pelo autor para 4 alternativas (item 14).
// Função pura: sem React, sem Firebase, sem estado. O XP nunca é gravado, é calculado de `answers`.

import type { Answer, Confianca, FormaPre } from '../types/domain';
import { bonusDeCalibracao, semanasDeCalibracao } from './calibracao';
import { diaDeCalendario, inicioDoDia } from './calendario';
import { licoesDoAluno, respostasAVista, type Licao, type QuestaoDaLicao } from './licao';

// Dúvida compensa a partir de 50% de chance de acerto e certeza a partir de 75%;
// abaixo disso, palpite rende mais e nunca perde ponto.
const XP_ACERTO: Record<Confianca, number> = { 1: 1, 2: 2, 3: 3 };
const XP_ERRO: Record<Confianca, number> = { 1: 0, 2: -1, 3: -4 };

/**
 * Chance de acerto a partir da qual cada nível rende mais em média: dúvida passa o palpite em
 * 50% (3p − 1 = p) e certeza passa a dúvida em 75% (7p − 4 = 3p − 1). Abaixo de 50%, palpite.
 */
export const VIRADA_DA_DUVIDA = 0.5;
export const VIRADA_DA_CERTEZA = 0.75;

/**
 * O nome da regra de XP em vigor, gravado em cada tentativa na criação (`attempts.regraDoXp`). O XP
 * é recalculado a cada leitura, então é este campo que diz, na análise, sob que regra a pessoa
 * respondeu. Mudou a pontuação ou o bônus, muda o nome.
 */
export const REGRA_DO_XP = 'certeza-123-014+semana-calibrada-v1';

export function xpDaResposta(correta: boolean, confianca: Confianca): number {
    return correta ? XP_ACERTO[confianca] : XP_ERRO[confianca];
}

/** Saldo do conjunto de respostas. Pode ser negativo: o piso do total exibido é decisão da tela (item 24). */
export function somarXp(respostas: readonly Pick<Answer, 'correta' | 'confianca'>[]): number {
    return respostas.reduce((saldo, r) => saldo + xpDaResposta(r.correta, r.confianca), 0);
}

/**
 * O total que a home mostra, ou null enquanto nada conta. Só entram as respostas que já podem
 * aparecer (`respostasAVista`): a prática sempre; o diagnóstico e a verificação quando a
 * verificação termina; a revisão quando a lição é concluída. Com um bloco sem feedback pela
 * metade, o total mudando a cada questão revelaria o acerto (itens 14 e 19). `respostas` vem da
 * mais antiga para a mais recente; cada questão conta uma vez por fase, pela resposta mais
 * recente, como no resultado do bloco. O piso em 0 vale só aqui, no acumulado. `bonus` é o XP das
 * semanas calibradas (`xpTotal`), que entra antes do piso.
 */
export function xpDasLicoes(
    respostas: readonly Pick<Answer, 'fase' | 'questionId' | 'topicId' | 'correta' | 'confianca'>[],
    licoes: readonly { topicId: string; ciclo: Licao['ciclo']; estado: Pick<Licao['estado'], 'tipo'> }[],
    bonus = 0
): number | null {
    const ultimaPorQuestao = new Map<string, Pick<Answer, 'correta' | 'confianca'>>();
    for (const r of respostasAVista(respostas, licoes)) ultimaPorQuestao.set(`${r.fase}|${r.questionId}`, r);
    if (ultimaPorQuestao.size === 0) return null;

    return Math.max(0, somarXp([...ultimaPorQuestao.values()]) + bonus);
}

/**
 * O total que a home, a carta e o Progresso mostram: o XP das lições (`xpDasLicoes`) mais o bônus
 * das semanas calibradas (src/lib/calibracao.ts). Null enquanto nada conta.
 */
export function xpTotal(
    respostas: readonly Pick<Answer, 'fase' | 'questionId' | 'topicId' | 'correta' | 'confianca' | 'respondidaEm'>[],
    licoes: readonly { topicId: string; ciclo: Licao['ciclo']; estado: Pick<Licao['estado'], 'tipo'> }[],
    agora: number
): number | null {
    return xpDasLicoes(respostas, licoes, bonusDeCalibracao(semanasDeCalibracao({ respostas, licoes, agora })));
}

export interface EntradaDoXpDeHoje {
    respostas: readonly Pick<Answer, 'fase' | 'questionId' | 'topicId' | 'correta' | 'confianca' | 'respondidaEm'>[]; // da mais antiga para a mais recente
    questoes: readonly QuestaoDaLicao[];
    topicos: readonly string[]; // ids, na ordem sugerida do conteúdo
    formaPre: FormaPre | null;
    agora: number; // ms; vem de fora para a função continuar pura
}

/**
 * O "+7 hoje" da home: quanto o total mostrado ganhou desde a meia-noite de hoje (fuso de São Luís).
 * É a diferença entre o total de agora e o total que a home mostrava às 00:00, os dois pela regra de
 * `xpTotal`, com o bônus da semana que fechou à meia-noite de segunda. Assim a soma dos dias fecha
 * com o total, e o diagnóstico respondido há dias só
 * entra no dia em que a verificação termina, quando passa a poder aparecer. Pode ser negativo.
 */
export function xpDeHoje(entrada: EntradaDoXpDeHoje): number {
    const { respostas, questoes, topicos, formaPre, agora } = entrada;
    const inicioDeHoje = inicioDoDia(diaDeCalendario(agora));

    const totalEm = (instante: number, ate: typeof respostas) => {
        const licoes = licoesDoAluno({ topicos, respostas: ate, questoes, formaPre, agora: instante });
        return xpTotal(ate, licoes, instante) ?? 0;
    };

    return totalEm(agora, respostas) - totalEm(inicioDeHoje, respostas.filter((r) => r.respondidaEm < inicioDeHoje));
}

