# Projeto Calculadora - React

Projeto didático para praticar **componentes** e **useState** no React.

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura do projeto

```
src/
├── components/
│   ├── Input.jsx      # Componente de entrada de valor
│   └── Botao.jsx      # Componente de botão de operação
├── App.jsx            # Componente principal da calculadora
├── App.css            # Estilos da calculadora
├── index.css          # Estilos globais
└── main.jsx           # Ponto de entrada
```

## Conceitos abordados

- **useState** — gerenciamento de estado (`valor1`, `valor2`, `resultado`)
- **Componentes** — `Input` e `Botao` como componentes reutilizáveis
- **Props** — passagem de dados e funções entre componentes
- **Renderização condicional** — o resultado só aparece após uma operação

## Atividades

### Nível 1

1. Criar as funções `subtrair`, `multiplicar` e `dividir` no `App.jsx`
2. Adicionar um `<Botao />` para cada nova operação
3. Criar um botão "Limpar" que reseta os campos e o resultado
4. Tratar divisão por zero exibindo uma mensagem de erro

### Nível 2

5. Criar um estado com array para guardar o histórico de operações (ex: `5 + 3 = 8`)
6. Exibir o histórico na tela
7. Validar os campos — exibir mensagem se clicar em um botão sem preencher os valores

### Nível 3

8. Extrair o bloco de resultado para um componente `Resultado`
9. Criar um componente `Historico` que recebe o array e renderiza a lista
10. Adicionar operações extras: potência (`**`), resto da divisão (`%`)

## Tecnologias

- React 19
- Vite 8
