# Camila Mendes | QA Portfolio

Landing page profissional de Quality Assurance, com identidade **Olive & Cream**, desenvolvida com **React + Vite** e **Netlify Functions**.

## Recursos
- Estrutura responsiva: hero, especialidades, projetos em carrossel, sobre, contato e footer.
- Menu mobile, links de navegação e formulário com validação HTML.
- Função serverless para encaminhar mensagens pelo serviço Resend.
- Documentação de QA em `qa/` com plano e cenários **ainda não executados**.

## Executar localmente
```bash
npm install
npm run dev
```

## Deploy no Netlify
1. Crie um repositório no GitHub e publique este projeto.
2. Importe o repositório no Netlify. O build usa `npm run build` e publica `dist`.
3. Configure as variáveis de ambiente no Netlify:
   - `RESEND_API_KEY`: chave privada do Resend.
   - `CONTACT_FROM_EMAIL`: remetente de domínio validado no Resend, por exemplo `Portfolio <contato@seudominio.com>`.
   - `CONTACT_TO_EMAIL`: e-mail que receberá os contatos.
4. Faça o deploy. **Para testar, configure `CONTACT_TO_EMAIL` com seu próprio e-mail** e confirme o recebimento. Não use o e-mail do professor para testes.
5. Após validar, configure o destinatário final autorizado, se necessário, e publique novamente.

**Importante:** a mensagem de sucesso do formulário significa que o serviço aceitou a solicitação; confirme o recebimento na caixa de entrada. O formulário não enviará e-mails enquanto as variáveis não estiverem configuradas. Para testar funções localmente, utilize o Netlify CLI (`npx netlify dev`) e configure variáveis em ambiente local sem versionar segredos.

## QA
- `qa/test-plan/PLANO-DE-TESTES.md`
- `qa/test-cases/CASOS-DE-TESTE.md`
- `qa/bug-reports/README.md`
- `qa/evidence/README.md`

## Estrutura da disciplina
O professor solicitou `primeirobi/atv1..atv4` e `segundobi/nome_projeto_lp`. Coloque **esta pasta do projeto** em `segundobi/qa-portfolio/` no repositório da disciplina. Não crie atividades do primeiro bimestre vazias para simular entregas.

## Antes de entregar
- Verifique todos os componentes contra o Figma, inclusive a eventual seção de preços exigida na referência.
- Confirme com o professor a aceitação da troca da paleta lilás pela Olive & Cream.
- Execute e documente os casos de teste.
- Publique o GitHub e o Netlify; teste o formulário com sua caixa própria.

Projeto acadêmico e portfólio pessoal de Camila Mendes.


## Formação e certificação

A seção **Formação & Certificações** apresenta Engenharia de Software (UNIPAR, 2025–2028),
Análise e Desenvolvimento de Sistemas (PUCPR, 2020–2022), Psicologia (UNIPAR, 2014–2018)
e certificação ISTQB® CTFL (BSTQB, 16/11/2026).
A pós-graduação em Psicologia Infantil não está incluída, conforme solicitado.

O certificado está disponível em `public/certificado-ctfl-camila-mendes.pdf`.
As credenciais do Resend devem permanecer em `.env` (não versionado) ou nas configurações do Netlify.
