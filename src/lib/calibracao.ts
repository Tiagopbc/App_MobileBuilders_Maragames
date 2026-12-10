// A calibração ao longo das semanas: o bônus de XP e a medalha de quem declara a certeza que de fato
// tem. Funções puras: sem React, sem Firebase, sem estado. Nada aqui é gravado: sai de `answers`.
//
// Por que por semana, e não por questão: numa resposta só não dá para saber se a certeza foi
// sincera, porque a pontuação de cada questão já é a regra de XP (src/lib/xp.ts). O que se vê é o
// conjunto: se, numa semana, a certeza média que a pessoa marcou bate com o quanto ela acertou.
// Uma resposta só não mexe nisso, e a semana só conta depois de fechada, então não há como
// acertar o bônus marcando a última questão de um jeito ou de outro.

import type { Answer, Confianca } from '../types/domain';
import { dataEmSaoLuis, diaDeCalendario, inicioDoDia } from './calendario';
import { maisRecentePor } from './dominio';
import { respostasAVista, type Licao } from './licao';

/**
 * A chance de acerto que cada nível declara: o meio da faixa em que ele rende mais XP. Palpite
 * vai do acaso de 4 alternativas (25%) até a virada da dúvida (50%); dúvida, de 50% a 75%;
 * certeza, de 75% a 100% (as viradas estão em src/lib/xp.ts). São os valores do desenho do estudo
 * (docs/estudo-da-certeza-sincera.md, seção 3.4).
 */
export const CHANCE_DECLARADA: Record<Confianca, number> = { 1: 0.375, 2: 0.625, 3: 0.875 };

/** Com menos respostas que isto numa semana, o acerto dela ainda é sorte demais para julgar a certeza. */
export const RESPOSTAS_POR_SEMANA = 10;

/**
 * A distância máxima entre a certeza média e o acerto para a semana contar como calibrada. Com 10
 * respostas, o acerto de quem é bem calibrado já varia uns 13 pontos para cima ou para baixo só
 * por sorte; 15 pontos deixam passar quem é sincero na maior parte das semanas.
 */
export const TOLERANCIA_DA_CALIBRACAO = 0.15;

/** O XP que cada semana calibrada soma ao total. */
export const BONUS_POR_SEMANA_CALIBRADA = 10;

/** Quantas semanas calibradas a medalha "Certeza sincera" pede. Não precisam ser seguidas. */
export const SEMANAS_PARA_A_MEDALHA = 3;

const SEMANA_EM_DIAS = 7;

export type RespostaDaCalibracao = Pick<Answer, 'fase' | 'questionId' | 'topicId' | 'correta' | 'confianca' | 'respondidaEm'>;

export interface SemanaDeCalibracao {
    inicio: number; // ms, a segunda-feira 00:00 em São Luís
    fim: number; // ms, a segunda seguinte 00:00: é quando a semana fecha e o bônus entra
    respostas: number;
    acerto: number | null; // de 0 a 1; null sem resposta
    certezaMedia: number | null; // a chance declarada média, de 0 a 1
    // certezaMedia − acerto. Positivo é certeza demais; negativo, de menos. Null sem resposta.
    vies: number | null;
    fechada: boolean;
    calibrada: boolean; // fechada, com respostas bastantes e |viés| dentro da tolerância
}

/** O dia de calendário da segunda-feira da semana de um dia (a semana do app começa na segunda). */
function segundaDe(dia: number): number {
    return dia - ((dataEmSaoLuis(inicioDoDia(dia)).diaDaSemana + 6) % 7);
}

/** O viés de calibração de um conjunto de respostas: a certeza média declarada menos o acerto. */
export function viesDaCalibracao(respostas: readonly Pick<Answer, 'correta' | 'confianca'>[]): number | null {
    if (respostas.length === 0) return null;
    const certeza = respostas.reduce((s, r) => s + CHANCE_DECLARADA[r.confianca], 0) / respostas.length;
    const acerto = respostas.filter((r) => r.correta).length / respostas.length;
    return certeza - acerto;
}

/**
 * O instante em que cada resposta passou a poder aparecer: a prática, na hora; o diagnóstico e a
 * verificação, no fim da verificação; a revisão, no fim da revisão. É o mesmo corte de
 * `respostasAVista`, com data: assim a resposta de um bloco sem feedback só entra na semana em que
 * o bloco termina, e nenhuma semana já fechada muda depois.
 */
function momentoAVista<R extends RespostaDaCalibracao>(aVista: readonly R[]): Map<R, number> {
    const fimDe = new Map<string, number>(); // `${topicId}|${fase}` -> a última resposta dessa fase
    for (const r of aVista) {
        const chave = `${r.topicId}|${r.fase}`;
        fimDe.set(chave, Math.max(fimDe.get(chave) ?? 0, r.respondidaEm));
    }
    return new Map(
        aVista.map((r) => {
            if (r.fase === 'pratica') return [r, r.respondidaEm];
            // O diagnóstico aparece junto com a verificação.
            const fase = r.fase === 'pre' ? 'pos' : r.fase;
            return [r, fimDe.get(`${r.topicId}|${fase}`) ?? r.respondidaEm];
        })
    );
}

export interface EntradaDaCalibracao {
    respostas: readonly RespostaDaCalibracao[]; // todas as do aluno
    licoes: readonly { topicId: string; ciclo: Licao['ciclo']; estado: Pick<Licao['estado'], 'tipo'> }[];
    agora: number; // ms; vem de fora para a função continuar pura
}

/**
 * As semanas com alguma resposta à vista, da mais antiga para a mais recente, com a calibração de
 * cada uma. Só entram as respostas que já podem aparecer, na semana em que passaram a poder
 * aparecer (`momentoAVista`). Dentro da semana, cada questão conta uma vez por fase, pela resposta
 * mais recente, como no acerto por confiança do Progresso.
 */
export function semanasDeCalibracao(entrada: EntradaDaCalibracao): SemanaDeCalibracao[] {
    const { respostas, licoes, agora } = entrada;
    const aVista = respostasAVista(respostas, licoes);
    const momento = momentoAVista(aVista);

    const porSemana = new Map<number, RespostaDaCalibracao[]>();
    for (const r of aVista) {
        const segunda = segundaDe(diaDeCalendario(momento.get(r)!));
        porSemana.set(segunda, [...(porSemana.get(segunda) ?? []), r]);
    }

    return [...porSemana.entries()]
        .sort(([a], [b]) => a - b)
        .map(([segunda, daSemana]) => {
            const contadas = maisRecentePor(daSemana, (r) => `${r.fase}|${r.questionId}`);
            const vies = viesDaCalibracao(contadas);
            const acerto = contadas.filter((r) => r.correta).length / contadas.length;
            const fim = inicioDoDia(segunda + SEMANA_EM_DIAS);
            // Fecha logo depois da meia-noite, e não nela: o total das 00:00 de segunda, de que o
            // "+N hoje" da home parte, ainda não tem o bônus, e ele aparece como ganho da segunda.
            const fechada = agora > fim;
            return {
                inicio: inicioDoDia(segunda),
                fim,
                respostas: contadas.length,
                acerto,
                certezaMedia: vies === null ? null : vies + acerto,
                vies,
                fechada,
                calibrada:
                    fechada && contadas.length >= RESPOSTAS_POR_SEMANA && vies !== null && Math.abs(vies) <= TOLERANCIA_DA_CALIBRACAO + 1e-9, // a folga cobre o arredondamento: 0,75 − 0,6 dá 0,15000000000000002
            };
        });
}

/** O XP que as semanas calibradas somam ao total. */
export function bonusDeCalibracao(semanas: readonly Pick<SemanaDeCalibracao, 'calibrada'>[]): number {
    return semanas.filter((s) => s.calibrada).length * BONUS_POR_SEMANA_CALIBRADA;
}
