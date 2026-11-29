# Plano de testes — QA Portfolio

**Estado:** Planejado. Nenhum resultado foi executado ou aprovado automaticamente.

## Objetivo
Verificar se a landing page cumpre os requisitos de navegação, responsividade, acessibilidade básica e contato funcional.

## Escopo
- Cabeçalho, menu mobile e âncoras.
- Cards de especialidades e carrossel de projetos.
- Formulário: obrigatoriedade, formato de e-mail, limites e retorno de sucesso/erro.
- Compatibilidade desktop/mobile.
- Integração de envio via Netlify Function.

## Ambiente
- Produção: URL Netlify (preencher após publicação).
- Navegadores: Chrome e Firefox; mobile via ferramentas de desenvolvimento e, se possível, dispositivo físico.
- Dados: endereços próprios/autorizados. **Nunca usar o e-mail do professor para testes.**

## Critérios de saída
- Componentes exigidos visíveis em desktop e mobile.
- Links principais funcionando.
- Mensagem de sucesso somente após confirmação do serviço de envio.
- E-mail recebido na caixa de testes própria.
- Evidências anexadas em `qa/evidence/`.

## Riscos e limitações
- O serviço Resend exige configuração de domínio/remetente autorizado e variáveis de ambiente.
- A aceitação da paleta Olive & Cream depende da avaliação do professor quanto à fidelidade ao Figma.
- Testes automatizados E2E estão previstos para evolução posterior.
