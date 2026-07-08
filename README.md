# Projeto Calculadora - React

Projeto didatico para praticar **componentes** e **useState** no React.

---

## Passo a passo para baixar e rodar no Windows

### Opcao A — Baixar via Git (recomendado)

**1. Abra o terminal**

- Pressione as teclas `Windows + R`
- Digite `cmd` e pressione **Enter**

**2. Navegue ate a pasta onde quer salvar o projeto**

Por exemplo, para ir ate a pasta Documentos:

```
cd %USERPROFILE%\Documents
```

> Voce pode escolher qualquer outra pasta. O comando acima e apenas um exemplo.

**3. Clone o repositorio**

```
git clone https://github.com/JefersonQueiroga/pi-projeto-calculadora.git
```

Esse comando vai criar uma pasta chamada `pi-projeto-calculadora` com todos os arquivos do projeto.

**4. Entre na pasta do projeto**

```
cd pi-projeto-calculadora
```

**5. Instale as dependencias**

```
npm install
```

> Aguarde ate terminar. Esse comando baixa tudo que o projeto precisa para funcionar.

**6. Rode a aplicacao**

```
npm run dev
```

**7. Abra no navegador**

Apos rodar o comando acima, vai aparecer algo assim no terminal:

```
  Local:   http://localhost:5173/
```

Copie esse endereco e cole no navegador (Chrome, Edge, etc).

---

### Opcao B — Baixar via ZIP (sem precisar do Git)

**1. Acesse o repositorio**

- Abra o navegador e va ate: https://github.com/JefersonQueiroga/pi-projeto-calculadora

**2. Baixe o ZIP**

- Clique no botao verde **<> Code**
- Clique em **Download ZIP**

**3. Extraia o ZIP**

- Va ate a pasta onde o ZIP foi baixado (geralmente `Downloads`)
- Clique com o botao direito no arquivo `.zip`
- Selecione **Extrair tudo...**
- Escolha onde quer salvar e clique em **Extrair**

**4. Abra o terminal dentro da pasta do projeto**

- Abra a pasta extraida no **Explorador de Arquivos**
- Entre na pasta `pi-projeto-calculadora-main`
- Clique na **barra de endereco** (onde mostra o caminho da pasta)
- Digite `cmd` e pressione **Enter**

> Isso abre o terminal ja dentro da pasta correta.

**5. Instale as dependencias**

```
npm install
```

**6. Rode a aplicacao**

```
npm run dev
```

**7. Abra no navegador**

Copie o endereco que apareceu no terminal (ex: `http://localhost:5173/`) e cole no navegador.

---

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
