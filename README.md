# EmDia

> Um cuidado de cada vez.

O **EmDia** é um aplicativo de autocuidado feito em React Native com Expo. Ele permite registrar o consumo de água e os remédios do dia.

O app **não recomenda remédios, doses nem metas**. Ele apenas registra o que a pessoa informa. Todos os dados usados no protótipo são fictícios.

## Funcionalidades por tela

### Início

- Exibe o cabeçalho com o nome do app, a data, a saudação e o lema.
- Mostra o cartão **Água de hoje**, com o total consumido, a meta, o progresso e o botão para registrar água.
- Exibe a seção **Próximo remédio** com o próximo item pendente por horário.
- Se não houver remédio pendente, mostra uma mensagem de vazio.
- Apresenta uma nota de rodapé com a mensagem:  
  **"Metas e horários informados por você. Seus registros, todos em um só lugar."**

### Água

- Exibe o cabeçalho **Água** e o subtítulo **"Sua hidratação, no seu ritmo."**
- Mostra o total do dia, a meta e o percentual alcançado.
- Permite registrar água por meio dos atalhos **+200 ml**, **+300 ml** e **+500 ml**.
- Exibe a seção **Histórico de hoje**, com a quantidade de registros.
- Lista os registros do mais recente para o mais antigo, mostrando volume e horário.

### Remédios

- Exibe o cabeçalho **Remédios** e o resumo **"Hoje · 1 de 3 tomados"**.
- Lista os remédios ordenados por horário.
- Permite marcar um remédio pendente como tomado.
- Mantém os remédios tomados com a etiqueta **Tomado** e sem botão de marcação.
- Oferece o botão **Adicionar remédio**, que abre o cadastro.
- Mostra o aviso:  
  **"Dados fictícios. O EmDia não recomenda remédios ou doses; apenas registra o que você informa."**

### Cadastro de remédio

- Abre como modal.
- Possui os campos **Nome**, **Dose**, **Quantidade** e **Horário**.
- O botão **Salvar remédio** cadastra o item informado.
- Usa o mesmo estilo visual das demais telas.

## Tecnologias

- React Native com Expo — SDK 58
- TypeScript
- Expo Router
- lucide-react-native
- AsyncStorage

## Como executar

### Pré-requisitos

- Node.js LTS instalado
- Git instalado
- VS Code instalado
- Expo Go instalado no celular
- Computador e celular conectados na mesma rede Wi-Fi

### Passo a passo

1. Clone o projeto:

   ```bash
   git clone https://github.com/Luis-Eduardo-Rodrigues/em-dia.git
   ```

2. Entre na pasta do projeto:

   ```bash
   cd em-dia
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o aplicativo:

   ```bash
   npx expo start
   ```

5. Abra o Expo Go no celular e leia o QR code mostrado no terminal.

Se o celular não conseguir conectar, execute:

```bash
npx expo start --tunnel
```

Depois, leia novamente o QR code com o Expo Go.

## Estrutura de pastas

```text
src/app/_layout.tsx
src/app/(tabs)/_layout.tsx
src/app/(tabs)/index.tsx
src/app/(tabs)/agua.tsx
src/app/(tabs)/remedios.tsx
src/app/novo-remedio.tsx

src/components/AppIcon.tsx
src/components/PrimaryButton.tsx
src/components/StatusBadge.tsx
src/components/WaterCard.tsx
src/components/MedicineItem.tsx
src/components/WaterLogItem.tsx
src/components/ScreenHeader.tsx
src/components/HomeHeader.tsx
src/components/InfoNote.tsx
src/components/TextField.tsx
src/components/EmptyState.tsx
src/components/BottomTabBar.tsx

src/state/AppProvider.tsx
src/state/storage.ts

src/theme/index.ts
src/types.ts
src/utils/format.ts
src/data/seed.ts
```

## Integrantes e contribuições

- **Luís** — base do projeto, estado, persistência, telas, cartão de água, item de remédio e cadastro.
- **Maria** — `PrimaryButton` e `StatusBadge`.
- **Keven** — `format.ts`, `seed.ts` e `WaterLogItem`.
- **Edmar** — `ScreenHeader`, `HomeHeader`, `InfoNote` e `TextField`.
- **Antonio** — README, `EmptyState`, testes, capturas e vídeo.

## Entregáveis

- Capturas das telas: `docs/capturas/` — **em breve**
- Vídeo de demonstração: **Link ou arquivo em breve**

## Contexto acadêmico

- Curso: Análise e Desenvolvimento de Sistemas (ADS)
- Disciplina: Webmobile
- Professor: Esp. Wellington Menezes
