import { IInputs, IOutputs } from "./generated/ManifestTypes";
import { HelloWorld, IHelloWorldProps, IUsuarioItem } from "./HelloWorld";
import * as React from "react";

export class GaleriaCards implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;

    constructor() {
        // Construtor vazio intencional para o ESLint
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        // 1. Pegamos a tabela inteira que vem do Power Apps
        const dataset = context.parameters.tabelaUsuarios;
        const listaUsuarios: IUsuarioItem[] = [];

        // 2. Só tentamos ler se os dados já terminaram de carregar da internet
        if (!dataset.loading) {

            // 3. O Loop do Dataset! O Power Apps nos dá uma lista com os IDs de cada linha
            dataset.sortedRecordIds.forEach((recordId) => {

                // Puxamos a linha inteira usando o ID dela
                const linha = dataset.records[recordId];

                const idsSelecionados = dataset.getSelectedRecordIds() || [];

                listaUsuarios.push({
                    id: recordId,
                    nome: linha.getFormattedValue("colunaNome") ?? "Sem Nome",
                    cargo: linha.getFormattedValue("colunaCargo") ?? "",
                    foto: linha.getFormattedValue("colunaFoto") ?? "",

                    // eslint-disable-next-line @typescript-eslint/prefer-includes
                    selected: idsSelecionados.indexOf(recordId) !== -1 // Mantemos o indexOf à prova de balas
                });
            });
        }

        // 4. Entregamos a lista pronta para o React (Agora com o evento de clique)
        const props: IHelloWorldProps = {
            itens: listaUsuarios,

            // Recebemos a lista pronta do React
            onCardClick: (idsClicados: string[]) => {
                console.log("IDs recebidos do React: ", idsClicados);

                if (idsClicados.length === 0) {
                    // Se a lista estiver vazia (desmarcou tudo), limpamos no Power Apps
                    context.parameters.tabelaUsuarios.clearSelectedRecordIds();
                } else {
                    // Se tiver itens, mandamos para o Power Apps
                    context.parameters.tabelaUsuarios.setSelectedRecordIds(idsClicados);
                }
            }
        };

        return React.createElement(HelloWorld, props);
    }

    public getOutputs(): IOutputs {
        return {}; // Num Dataset puro de visualização, não devolvemos nada
    }

    public destroy(): void {
        // Sem recursos pendentes
    }
}