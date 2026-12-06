# EmDia - CONTEXTO DO PROJETO (leia antes de qualquer tarefa)

> Expo SDK do projeto: **SDK 58**

## O que é o app
App de autocuidado em React Native (Expo + TypeScript + Expo Router) para registrar
o consumo de água e os remédios do dia. Lema: "Um cuidado de cada vez."
Trabalho de ADS (Webmobile). O app NÃO recomenda remédios, doses nem metas: apenas
registra o que a pessoa informa. Todos os dados são fictícios. Textos em português do Brasil.
Fontes da verdade: (1) guia do professor em docs/guia-professor.pdf e (2) este arquivo,
que traz as medidas reais do Figma. Se algo conflitar, vale o Figma (medidas) e o guia (regras).

## Regras para o agente de IA
- Crie/edite SOMENTE o(s) arquivo(s) citados na tarefa. Não mexa em outros arquivos.
- Não instale pacotes, não altere package.json, app.json nem src/theme.
- Não use Tailwind, NativeWind nem styled-components. Use StyleSheet.create e Flexbox.
- Cores, raios, espaçamentos e fontes vêm SEMPRE de src/theme (nada de cor "solta").
- Ícones somente via src/components/AppIcon.tsx.
- Imports relativos (ex.: ../theme). Nada de alias "@/".
- Código simples, com comentários curtos em português e tipos TypeScript nas props.
- Todo botão tem accessibilityRole="button" e accessibilityLabel. Área de toque >= 40 px.
- NÃO implemente a "barra de status" falsa (13:42, sinal, bateria) nem a barrinha escura
do indicador de início do iPhone: são só a moldura do Figma. As telas usam
SafeAreaView de react-native-safe-area-context.
- No final, explique em português simples o que cada parte do código faz.

## Cores (Figma) - ficam em src/theme/index.ts
background #F9FBFB | surface #FFFFFF | border #E5ECEE
textPrimary #193139 | textSecondary #667B82
green #137F77 | greenLight #EAF6F2 | greenSurface #F0F7F4
greenBadgeBg #DBEEE5 | greenBadgeText #266B50 | badgeNeutralBg #F0F4F4
blue #2375C9 | blueLight #EDF5FD | blueTrack #D5E6F8 | white #FFFFFF
spacing: xs 4, sm 8, md 12, lg 16, xl 24
radius: badge 6, symbol 10, symbolLg 11, button 12, tab 12, progress 10, card 18
typography (Inter): regular, medium, semibold, bold -> nomes de fonte em typography.*

## Medidas dos componentes (tela de referência: 390 x 844)
BOTÃO PRINCIPAL: linha, centralizado, gap 8, paddingHorizontal 16, radius 12, minHeight 44
(size sm: 40). Ícone 20 px + rótulo Inter semibold 14. Variantes: blue (fundo blue, texto
branco) | green (fundo green, branco) | softBlue (fundo blueLight, texto blue) |
softGreen (fundo greenLight, texto green).
CARTÃO ÁGUA DO DIA: fundo blueLight, radius 18, padding 18, gap 12 (coluna).
Linha título: ícone gota 22 blue + "Água de hoje" semibold 15 blue (gap 8).
Consumo: linha alinhada pela base, gap 5: "1.200" semibold 30 blue + "/ 2.000 ml" medium 14
textSecondary.
Barra: altura 7, radius 10, trilho blueTrack, preenchimento blue com largura = percentual.
Texto "60% da meta · faltam 800 ml": regular 12 textSecondary.
Botão "Registrar água" (blue, ícone plus) na largura toda.
ITEM REMÉDIO: fundo white, borda 1 border, radius 18, padding 14 horizontal / 12 vertical, gap 10.
Linha de info (gap 10): símbolo 34x34 fundo greenLight radius 11 com ícone pílula 20 green;
coluna (flex 1, gap 2): nome semibold 15 textPrimary; dose regular 12 textSecondary
("50 mg · 1 comprimido"); horário medium 12 green; etiqueta no canto superior direito.
Botão "Marcar como tomado" (green, ícone check, size sm) na largura toda, SOMENTE se pendente.
Tomado: fundo greenSurface, etiqueta Tomado, sem botão.
ETIQUETA: paddingH 7, paddingV 4, radius 6, medium 10. Pendente: fundo badgeNeutralBg, texto
textSecondary. Tomado: fundo greenBadgeBg, texto greenBadgeText.
ITEM REGISTRO DE ÁGUA: linha, gap 12, paddingVertical 10, alinhado ao centro: símbolo 32x32
fundo blueLight radius 10 com gota 18 blue; volume medium 14 textPrimary (flex 1);
horário regular 12 textSecondary.
BARRA INFERIOR: fundo white, borda superior 1 border, paddingTop 12, paddingBottom 8
(+ área segura), paddingHorizontal 24. Abas em linha, gap 8, altura 56, cada uma flex 1,
radius 12, coluna centralizada, gap 4: ícone 22 + rótulo medium 11. Inativa: textSecondary.
Ativa: Início = fundo greenLight + texto/ícone green; Água = fundo blueLight + blue;
Remédios = fundo greenLight + green. Ícones: home, droplet, pill.
CABEÇALHO INÍCIO: paddingHorizontal 24. Linha: "EmDia" semibold 16 green (esquerda) e
data "Ter, 18 nov" regular 12 textSecondary (direita). Depois "Olá, Marina" + ícone sol,
bold 28 textPrimary (marginTop 5), e "Um cuidado de cada vez." regular 14 textSecondary (marginTop
5).
CABEÇALHO DAS ABAS (Água, Remédios): título bold 28 textPrimary + subtítulo regular 14
textSecondary, marginTop 5, paddingHorizontal 24.
NOTA/RODAPÉ: linha, gap 10; ícone check 20 + texto regular 12 textSecondary (so no Inicio).
No Remédios o aviso é só texto regular 12 textSecondary, sem ícone.
Espaço entre blocos da tela: 16 a 18. Margem lateral das telas: 24.

## Telas
INÍCIO: cabeçalho, cartão Água de hoje, seção "Próximo remédio" (título semibold 16 +
o próximo item PENDENTE por horário; se não houver, mensagem de vazio), nota de rodape:
"Metas e horários informados por você. Seus registros, todos em um só lugar."
ÁGUA: cabeçalho ("Água" / "Sua hidratação, no seu ritmo."), resumo centralizado
("1.200 ml" semibold 28 blue, "de 2.000 ml" regular 12 textSecondary, "60% da meta"
regular 12 blue), seção "Registrar água" com 3 atalhos softBlue (+200 ml, +300 ml,
+500 ml, linha, gap 8, flex 1), seção "Histórico de hoje" (título + "4 registros" à direita)
e lista do mais recente para o mais antigo.
REMÉDIOS: cabeçalho ("Remédios" / "Hoje · 1 de 3 tomados"), lista ordenada por horário,
botão softGreen "Adicionar remédio" (abre o modal de cadastro) e o aviso:
"Dados fictícios. O EmDia não recomenda remédios ou doses; apenas registra o que você informa."
CADASTRO (modal, sem frame no Figma - seguir o mesmo estilo): campos Nome, Dose (ex.: 50 mg),
Quantidade (ex.: 1 comprimido), Horário (HH:MM) e botão "Salvar remédio".

## Estrutura de pastas
src/app/_layout.tsx | src/app/(tabs)/_layout.tsx, index.tsx, agua.tsx, remedios.tsx
src/app/novo-remedio.tsx (modal)
src/components/ AppIcon, PrimaryButton, StatusBadge, WaterCard, MedicineItem, WaterLogItem,
  ScreenHeader, HomeHeader, InfoNote, TextField, EmptyState, BottomTabBar
src/state/AppProvider.tsx, src/state/storage.ts | src/theme/index.ts | src/types.ts
src/utils/format.ts | src/data/seed.ts

## Tipos (src/types.ts)
type WaterLog = { id: string; volumeMl: number; time: string } // time = "HH:MM"
type Medicine = { id: string; name: string; dose: string; quantity: string; time: string; taken: boolean }

## Contratos dos componentes (nomes e props NÃO podem mudar)
AppIcon({ name: 'home'|'water'|'pill'|'plus'|'check'|'clock'|'sun', size?, color?, strokeWidth? })
PrimaryButton({ label, onPress, icon?: 'plus'|'check', variant?:
'blue'|'green'|'softBlue'|'softGreen',
  size?: 'md'|'sm', style?, accessibilityLabel?, disabled? })
StatusBadge({ status: 'pending'|'taken' })
WaterLogItem({ volumeMl: number, time: string })
WaterCard({ totalMl: number, goalMl: number, onAdd: () => void })
MedicineItem({ medicine: Medicine, onMarkTaken: (id: string) => void })
ScreenHeader({ title: string, subtitle: string })
HomeHeader({ name: string, dateLabel: string })
InfoNote({ text: string, showCheckIcon?: boolean })
TextField({ label, value, onChangeText, placeholder?, keyboardType?, maxLength?, error? })
EmptyState({ title: string, message: string, icon?: 'water'|'pill' })
Todos sao "export default function Nome(props)".

## Funções de utils/format.ts
formatMl(1200) -> "1.200" | getPercent(total, goal) -> inteiro 0..100
formatDateShort(date) -> "Ter, 18 nov" | formatDateLong(date) -> "Terça-feira, 18 de novembro"
getTodayKey(date?) -> "2025-11-18" | getCurrentTime(date?) -> "09:05"
isValidTime("08:30") -> true | maskTime("0830") -> "08:30"

## Dados de teste (src/data/seed.ts)
Água: 500 ml 12:00 | 200 ml 11:00 | 300 ml 09:00 | 200 ml 07:00 (total 1.200 ml, meta 2.000 ml)
Remédios: Vitamina D, 1.000 UI, 1 cápsula, 08:00, tomado | Losartana, 50 mg, 1 comprimido, 14:00,
pendente | Metformina, 500 mg, 1 comprimido, 20:00, pendente. Usuária: Marina.
