# Galeria de Cards Responsiva (PCF)

![Demonstração da Galeria](Demo_Galeria.jpg)

Um componente personalizado (Power Apps Component Framework) do tipo **Dataset** que substitui as galerias nativas do Canvas App por um Grid responsivo, renderizando registros do Dataverse ou SharePoint em cartões de estilo corporativo.

Este projeto resolve o desafio de criar galerias nativas perfeitamente responsivas e implementa o padrão **Optimistic UI (Interface Otimista)** via React `useState`, garantindo que o feedback visual de clique/seleção seja instantâneo para o usuário, sem depender do tempo de resposta do servidor.

## 🚀 Funcionalidades Principais

- **Design Responsivo Automático:** Os cartões se ajustam e quebram a linha baseados na largura disponível da tela (Flexbox Wrap), sem necessidade de fórmulas complexas matemáticas (`WrapCount`) no Power Apps.
- **Fluent UI Corporativo:** Utiliza os componentes oficiais `DocumentCard` e `Persona` da Microsoft para renderizar fotos, nomes e cargos com a identidade visual padrão do Microsoft 365.
- **Múltipla Seleção & Toggle:** Suporte nativo à seleção de um ou múltiplos cartões, atualizando a propriedade `.Selected` no Canvas App dinamicamente.
- **Tratamento Avançado de Dados:** Extração limpa dos dados usando `.getFormattedValue()` para evitar conflitos com colunas complexas (como Lookup e OptionSets).

## ⚙️ Como Configurar no Power Apps

Ao inserir o componente na tela, você precisará apontar sua base de dados e mapear as colunas correspondentes.

1. **Items:** Na propriedade `Items` do componente, informe a sua Tabela do Dataverse ou uma Coleção local.
2. **Mapeamento:** No painel de propriedades (à direita), localize a seção do Dataset e selecione as colunas do seu banco de dados para os seguintes slots:
   - `Coluna de Nome` (Texto)
   - `Coluna de Cargo` (Texto)
   - `Coluna de Foto (URL)` (Texto - Opcional)

> **💡 Dica Pro-Code (Code-First Mapping):** 
> Caso a interface do Studio não exiba os *dropdowns* de mapeamento ao usar Coleções Locais, você pode mapear via código diretamente na propriedade `Items` usando a fórmula:
> ```powerapps
> RenameColumns(SuaColecao; "NomeOriginal"; "colunaNome"; "CargoOriginal"; "colunaCargo")
> ```

## 🛠️ Tecnologias Utilizadas

- Power Apps Component Framework (Template: `dataset`)
- React (Functional Components & Hooks)
- TypeScript
- Fluent UI (@fluentui/react v8)

## 💻 Comandos de Desenvolvimento

Certifique-se de ter o Node.js e a Power Platform CLI instalados.

```bash
# Instalar todas as dependências do pacote
npm install

# Iniciar o ambiente de teste local (Sandbox)
npm start

# Compilar o código para produção
npm run build

# Autenticar no ambiente do Dataverse (Substitua pela sua URL)
pac auth create --url https://SUA_URL.crm.dynamics.com

# Fazer o deploy do componente para a nuvem
pac pcf push --publisher-prefix dev
