import { useRouter } from 'expo-router';

import { TelaDeBoasVindas } from '@/components/boas-vindas/tela-de-boas-vindas';
import { useLicoes } from '@/hooks/use-licoes';
import { useRecarregarAoFocar } from '@/hooks/use-recarregar-ao-focar';
import { conquistasDoAluno, medalhasGanhas } from '@/lib/conquistas';
import { licaoFeita } from '@/lib/licao';
import { useSession } from '@/lib/session';

// A primeira tela de quem já entrou: /. A home, com o "Olá" e o Para hoje, ficou em /home.
export default function BoasVindasScreen() {
    const router = useRouter();
    const { user, perfil } = useSession();

    // A carta da pessoa jogadora lê a sequência e o XP das mesmas respostas do Progresso.
    const formaPre = perfil?.formaPre ?? null;
    const { estado, recarregar } = useLicoes({ uid: user?.uid ?? '', formaPre });

    // Roda quando a tela ganha foco, inclusive na volta de uma lição.
    useRecarregarAoFocar(recarregar);

    const conquistas =
        estado.tipo === 'pronto'
            ? conquistasDoAluno({ licoes: estado.licoes, respostas: estado.respostas, questoes: estado.questoes, formaPre, semanas: estado.semanas })
            : [];
    const numeros =
        estado.tipo === 'pronto'
            ? {
                  sequencia: estado.sequencia,
                  xp: estado.xp ?? 0,
                  medalhas: { ganhas: medalhasGanhas(conquistas), total: conquistas.length },
              }
            : null;
    // O convite para o Como jogar é de quem ainda não terminou nenhuma lição. Enquanto as lições carregam
    // não se sabe (null); se não puderam ser lidas, vale o botão ? do topo, que está sempre à mão.
    const primeiraVez = estado.tipo === 'carregando' ? null : estado.tipo === 'pronto' ? !estado.licoes.some(licaoFeita) : false;

    return (
        <TelaDeBoasVindas
            apelido={perfil?.apelido ?? ''}
            numeros={numeros}
            primeiraVez={primeiraVez}
            // Troca a boas-vindas pela home: a home vira a base, e o gesto de voltar não a reabre.
            aoJogar={() => router.replace('/home')}
            aoAbrirRegras={() => router.push('/regras')}
            aoAbrirConquistas={() => router.push('/conquistas')}
        />
    );
}
