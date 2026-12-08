# Corretor de Provas

Cria a folha de rosto com QR Code e gabarito, e corrige a folha preenchida usando a câmera do celular ou a webcam do computador.

**App:** https://nickcbl.github.io/evita/

## Como funciona

1. Você cria o gabarito (aba **Criar**) ou importa um arquivo `.json`.
2. Imprime a folha de rosto.
3. O aluno preenche as bolinhas.
4. O app lê o QR Code (qual é a prova), localiza os quatro quadrados pretos e mede as bolinhas marcadas.
5. Você confere a nota, salva e exporta o CSV.

O QR Code leva só o identificador da prova e o número de questões. As respostas certas não estão na folha.

## Abas

| Aba | Para que serve |
|---|---|
| **Corrigir** | Ler as folhas pela câmera ou por foto |
| **Resultados** | Ver as folhas corrigidas e exportar o CSV |
| **Provas** | Importar, editar, baixar e excluir gabaritos; ajustes |
| **Criar** | Montar o gabarito e a folha de rosto |

## Criar uma prova

1. Na aba **Criar**, preencha a identificação e as instruções.
2. Defina o número de questões (1 a 45), de alternativas (2 a 5) e os pontos.
3. Informe as respostas. No preenchimento rápido, separe por espaço: `c a b v:acd`.
   - Múltipla escolha: uma letra.
   - V ou F (`v:`): todas as letras verdadeiras, ou `-` se todas forem falsas.
4. Toque em **Usar na correção**.
5. Use **Imprimir / salvar PDF** e imprima em **100%**, sem "ajustar à página".

## Corrigir

1. Na aba **Corrigir**, mostre à câmera o quadro do gabarito inteiro (QR e bolinhas).
2. A captura é automática. Também há os botões **Capturar**, **Foto** e **Galeria**.
3. Toque numa alternativa para corrigir uma leitura errada. Linhas em laranja pedem conferência.
4. Escreva o nome ou número do aluno (opcional; o app não lê a matrícula) e toque em **Salvar e próxima**.
5. Em **Resultados**, escolha a prova e use **Exportar CSV**.

**No computador:** escolha a webcam na lista, use **Espelhar** para facilitar o enquadramento e a barra de espaço para capturar. Mantenha a folha plana, bem iluminada e ocupando quase toda a imagem.

### Pontuação

- **Múltipla escolha:** acertou, ganha os pontos. Errada, em branco ou dupla marcação vale zero.
- **V ou F:** cada alternativa certa vale uma fração dos pontos. Questão toda em branco conta como tudo falso (pode ser mudado em **Provas → Ajustes**).
- **Anulada:** todos ganham os pontos.

## Gerenciar gabaritos

- **Anular ou corrigir:** **Provas → Editar**. As notas já salvas são recalculadas.
- **Excluir:** use **Excluir** em um gabarito, ou marque vários e toque em **Excluir selecionados**. Os resultados também são apagados e não há como desfazer.
- **Depois de imprimir:** não mude a quantidade nem a ordem das questões, nem o número de alternativas.

## Instalar no celular

É preciso internet na instalação. Depois o app funciona offline.

### Android (Chrome)

1. Abra https://nickcbl.github.io/evita/ no Chrome.
2. Toque no menu **⋮**.
3. Toque em **Instalar app** ou **Adicionar à tela inicial**.
4. Confirme, abra pelo ícone e permita o uso da câmera.

### iPhone (Safari)

1. Abra https://nickcbl.github.io/evita/ no Safari.
2. Toque em **Compartilhar**.
3. Toque em **Adicionar à Tela de Início** e confirme.
4. Abra pelo ícone e permita o uso da câmera.

> Ainda não testado em iPhone. Importe os gabaritos já dentro do app instalado, pois os dados dele podem ser separados dos do Safari.

## Onde ficam os dados

Gabaritos e resultados ficam **somente no aparelho e navegador usados**. Não há sincronização nem cópia na nuvem.

- Para levar um gabarito a outro aparelho: **Provas → .json** e depois **Importar gabarito**.
- Exporte o CSV para guardar as notas.
- Desinstalar o app ou limpar os dados do navegador pode apagar tudo.

> **Não envie arquivos `.json` de gabarito para este repositório.** Ele é público e os arquivos contêm as respostas.

## Atualizar o app

1. Substitua o `index.html` no repositório.
2. Aumente o número de `VERSAO` no `sw.js` (por exemplo, `corretor-v2` para `corretor-v3`).
3. No celular, abra o app com internet, espere alguns segundos, feche por completo e abra de novo.

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| `index.html` | O app inteiro |
| `sw.js` | Funcionamento offline e atualização |
| `manifest.webmanifest` | Dados de instalação |
| `icon-192.png`, `icon-512.png` | Ícones |

## Créditos

- Leitura de QR Code: [jsQR](https://github.com/cozmo/jsQR) (Apache-2.0)
- Geração de QR Code: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), de Kazuhiko Arase (MIT)
