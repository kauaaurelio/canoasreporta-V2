# CanoasReporta V2: canal simplificado para registro de ocorrências urbanas

Aplicação web desenvolvida para reduzir o atrito no registro de problemas de infraestrutura urbana — como buracos em vias, falhas de iluminação pública e descarte irregular — conectando o relato do morador a uma interface direta e sem exigência de cadastro prévio.

**Aplicação em produção:** [canoasreportav2.netlify.app](https://canoasreportav2.netlify.app/)

**Projeto Inicial (escolar):** [canoasreporta.netlify.app/](https://canoasreporta.netlify.app/)

**Repositório Projeto Inicial:** [github.com/kauaaurelio/canoasreporta](https://github.com/kauaaurelio/canoasreporta)

---

## Contexto e evidências do problema

A eficiência da zeladoria urbana depende da rapidez com que falhas em campo chegam ao conhecimento do poder público. No entanto, levantamentos sobre governo digital no Brasil apontam barreiras concretas de acesso e usabilidade nos canais municipais:

* **Exigência de cadastro como barreira de entrada:** segundo a pesquisa *TIC Governo Eletrônico* (Cetic.br / NIC.br), **49% das prefeituras brasileiras exigem login ou cadastro** para o acesso a serviços online — proporção que sobe para **78% nos municípios com mais de 500 mil habitantes**. O estudo aponta que a fragmentação de sistemas e a obrigação de criar contas específicas dificultam o uso por parte da população.
* **Baixa oferta de canais digitais diretos:** de acordo com o mesmo levantamento, embora 91% das prefeituras mantenham presença digital, o **telefone segue como o principal meio disponibilizado para solicitação de serviços (85%)**, enquanto apenas **52% oferecem solicitação via website** e **20% contam com aplicativo próprio**.
* **Atrito na experiência do cidadão:** estudos sobre transformação digital no setor público brasileiro, como o relatório do Banco Interamericano de Desenvolvimento (BID), indicam que fluxos extensos e interfaces pouco intuitivas reduzem a conclusão de solicitações e aumentam a percepção de distanciamento entre cidadão e administração municipal.

Em municípios como Canoas, o encaminhamento formal de manifestações ocorre por canais institucionais como a plataforma Fala.Br, e-mail da Ouvidoria ou telefone. O **CanoasReporta** explora uma abordagem complementar: um formulário aberto, leve e responsivo, focado em eliminar etapas intermediárias para relatos rápidos de problemas cotidianos no bairro.

---

## Evolução do projeto

Este repositório representa a retomada e modernização de um **projeto escolar original**. O código inicial foi revisado e refatorado com **desenvolvimento assistido por IA**, aplicando práticas atuais de engenharia front-end para viabilizar a publicação em ambiente real na Netlify.

| Critério | Versão Escolar (Original) | Versão Atual (Refatorada) |

| **Envio de dados** | Submissão HTML padrão com redirecionamento para caminho local (`file:///...`) | Requisição assíncrona via `Fetch API` compatível com hospedagem em nuvem |

| **Confirmação** | Dependente de arquivo estático externo inacessível após o deploy | Tela de confirmação renderizada dinamicamente na própria página |

| **Controle de envios** | Sem restrição contra cliques repetidos ou envios em sequência | Cooldown de 3 minutos por navegador persistido via `localStorage` |

| **Feedback visual** | Ausência de indicação de carregamento durante o envio | Atraso visual controlado e bloqueio temporário do botão de submissão |

| **Privacidade do destino** | Endereço de e-mail exposto diretamente no HTML | Integração com FormSubmit utilizando identificador tokenizado |

| **Semântica e layout** | Atributos duplicados e script desconectado do documento | Estrutura padronizada (`index.html`, `style.css`, `index.js`) e responsiva |

---

## Arquitetura e decisões técnicas

O projeto foi mantido propositalmente sem frameworks pesados para garantir carregamento instantâneo e custo zero de infraestrutura:

* **Interface e responsividade (`index.html` e `style.css`):** formulário enxuto com campos obrigatórios para identificação, tipo de ocorrência, descrição detalhada e localização, alternando estados de exibição via manipulação de classes CSS.
* **Fluxo assíncrono (`index.js`):** interceptação do evento `submit` para envio em formato JSON ao endpoint AJAX do FormSubmit, evitando recarregamento de página.
* **Prevenção de abuso no front-end:** implementação de janela de espera de 180 segundos (`COOLDOWN_SECONDS`) armazenada no `localStorage`, acompanhada de cronômetro regressivo único na interface.
* **Deploy contínuo:** hospedagem estática na **Netlify** a partir da raiz do repositório.

---

## Estrutura do repositório

```text
├── index.html      # Marcação semântica do formulário e da tela de confirmação
├── style.css       # Estilização do layout, estados de feedback e responsividade
├── index.js        # Lógica de envio assíncrono, delay visual e controle de cooldown
└── LICENSE         # Licença MIT
```

---

## Execução local

```Bash

git clone [https://github.com/kauaaurelio/canoasreporta.git](https://github.com/kauaaurelio/canoasreporta.git)
cd canoasreporta
Abra o arquivo index.html no navegador ou utilize um servidor local (como a extensão Live Server no VS Code).
```

### Referências
Cetic.br / NIC.br. Pesquisa sobre o Uso das Tecnologias de Informação e Comunicação no Setor Público Brasileiro — TIC Governo Eletrônico 2023.

Banco Interamericano de Desenvolvimento (BID). Transformação digital dos governos brasileiros: Satisfação dos cidadãos com os serviços públicos digitais (2021).

### Aviso institucional
Este projeto possui caráter estritamente educacional e de portfólio, não mantendo vínculo oficial com a Prefeitura de Canoas ou com órgãos públicos municipais.

### Autor
Kauã Aurélio

LinkedIn: linkedin.com/in/kauaaurelio
