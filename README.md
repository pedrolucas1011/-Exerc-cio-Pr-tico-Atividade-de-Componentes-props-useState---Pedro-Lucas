# Projeto Calculadora - React

Projeto didático para praticar **componentes** e **useState** no React.

## Como baixar e rodar

### 1. Baixar o projeto

- Acesse: https://github.com/JefersonQueiroga/pi-projeto-calculadora
- Clique no botao verde **Code** e depois em **Download ZIP**
- Extraia o ZIP em uma pasta de sua preferencia

### 2. Abrir o terminal

- Abra a pasta extraida no **explorador de arquivos**
- Clique na **barra de endereco**, digite `cmd` e pressione **Enter** (isso abre o terminal ja dentro da pasta)

### 3. Instalar e rodar

```powershell
npm install
npm run dev
```

- Abra o navegador no endereco que aparecer no terminal (ex: `http://localhost:5173`)

## Estrutura do projeto

```
src/
├── components/
│   ├── Input.jsx      # Componente de entrada de valor
│   └── Botao.jsx      # Componente de botao de operacao
├── App.jsx            # Componente principal da calculadora
├── App.css            # Estilos da calculadora
├── index.css          # Estilos globais
└── main.jsx           # Ponto de entrada
```

## Conceitos abordados

- **useState** — gerenciamento de estado (`valor1`, `valor2`, `resultado`)
- **Componentes** — `Input` e `Botao` como componentes reutilizaveis
- **Props** — passagem de dados e funcoes entre componentes
- **Renderizacao condicional** — o resultado so aparece apos uma operacao

## Atividades

### Nivel 1

1. Criar as funcoes `subtrair`, `multiplicar` e `dividir` no `App.jsx`
2. Adicionar um `<Botao />` para cada nova operacao
3. Criar um botao "Limpar" que reseta os campos e o resultado
4. Tratar divisao por zero exibindo uma mensagem de erro

### Nivel 2

5. Criar um estado com array para guardar o historico de operacoes (ex: `5 + 3 = 8`)
6. Exibir o historico na tela
7. Validar os campos — exibir mensagem se clicar em um botao sem preencher os valores

### Nivel 3

8. Extrair o bloco de resultado para um componente `Resultado`
9. Criar um componente `Historico` que recebe o array e renderiza a lista
10. Adicionar operacoes extras: potencia (`**`), resto da divisao (`%`)

## Tecnologias

- React 19
- Vite 8
