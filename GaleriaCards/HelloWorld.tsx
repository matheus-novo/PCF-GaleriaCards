import * as React from 'react';
import { DocumentCard, Persona, PersonaSize, Stack, Text } from '@fluentui/react';

export interface IUsuarioItem {
  id: string;
  nome: string;
  cargo: string;
  foto: string;
  selected: boolean;
}

export interface IHelloWorldProps {
  itens: IUsuarioItem[];
  onCardClick: (idsSelecionados: string[]) => void; // CONTRATO MUDOU: Agora enviamos uma lista (Array)
}

export const HelloWorld: React.FC<IHelloWorldProps> = ({ itens, onCardClick }) => {

  // 1. A NOVA MEMÓRIA: Agora ela começa como uma lista vazia []
  const [selecionadosLocal, setSelecionadosLocal] = React.useState<string[]>([]);

  return (
    <Stack horizontal wrap tokens={{ childrenGap: 16 }} style={{ padding: 10 }}>
      {itens.length === 0 && <Text variant="large">Nenhum dado encontrado.</Text>}

      {itens.map((item) => {

        // 2. Verificamos se o ID do card atual está dentro da nossa lista de memória
        // eslint-disable-next-line @typescript-eslint/prefer-includes
        const isSelected = item.selected || selecionadosLocal.indexOf(item.id) !== -1;

        return (
          <DocumentCard
            key={item.id}
            onClick={() => {
              let novaListaDeIds: string[] = [];

              // 3. A Lógica de Toggle (Liga/Desliga)
              // eslint-disable-next-line @typescript-eslint/prefer-includes
              if (selecionadosLocal.indexOf(item.id) !== -1) {
                // Se já estava selecionado, usamos o filter para REMOVER o ID clicado da lista
                novaListaDeIds = selecionadosLocal.filter(id => id !== item.id);
              } else {
                // Se não estava, usamos o Spread (...) para MANTER os antigos e ADICIONAR o novo
                novaListaDeIds = [...selecionadosLocal, item.id];
              }

              // 4. Atualizamos a tela na mesma hora
              setSelecionadosLocal(novaListaDeIds);

              // 5. Mandamos a lista pronta para o index.ts
              onCardClick(novaListaDeIds);
            }}
            styles={{
              root: {
                width: 260, padding: 16, cursor: 'pointer',
                backgroundColor: isSelected ? '#e3f2fd' : '#ffffff',
                borderColor: isSelected ? '#0078d4' : '#edebe9',
                borderWidth: isSelected ? 2 : 1
              }
            }}
          >
            <Persona imageUrl={item.foto} text={item.nome} secondaryText={item.cargo} size={PersonaSize.size72} />
          </DocumentCard>
        );
      })}
    </Stack>
  );
};