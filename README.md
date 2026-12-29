# Carlos Chaves

Portal pessoal responsivo para GitHub Pages. A linha da abertura acompanha a rolagem. O portal reúne vídeos, projetos e apresentação pessoal. Os itens iniciais são exemplos editáveis.

## Experimentar no computador

Abra `index.html` no navegador. Para editar, abra `editor.html` ou clique em **Editor de conteúdo** no rodapé. O editor guarda o rascunho no armazenamento local do navegador quando disponível.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub, por exemplo `carlos-chaves`. No plano Free, use um repositório público para Pages. Repositórios privados exigem um plano compatível.
2. Extraia o ZIP. Envie os arquivos extraídos para a **raiz** do repositório usando **Add file → Upload files**. `index.html`, `content.js` e `editor.html` devem ficar na raiz, junto dos arquivos CSS e JavaScript. Inclua também `.nojekyll`.
3. Confirme em **Commit changes**.
4. Abra **Settings → Pages**. Em **Build and deployment**, selecione **Deploy from a branch**. Escolha a branch `main` e a pasta `/(root)` e salve.
5. Aguarde a publicação. O endereço normalmente será `https://SEU-USUARIO.github.io/carlos-chaves/`. Confira o endereço exibido em **Settings → Pages**. A publicação pode levar alguns minutos.

## Adicionar um vídeo ou projeto

1. Abra o portal publicado e clique em **Editor de conteúdo** no rodapé.
2. Clique em **Adicionar vídeo** ou **Adicionar projeto**. Informe título, descrição e link HTTPS. Para vídeos, escolha a rede. A URL da capa é opcional e precisa apontar para uma imagem acessível publicamente.
3. Edite ou remova os exemplos que não quiser manter. Você também pode alterar a apresentação e informar links das suas redes.
4. Clique em **Baixar content.js**. No GitHub, abra o repositório e envie o arquivo baixado com **Add file → Upload files**, substituindo `content.js` na raiz. Confirme em **Commit changes**.
5. Aguarde o Pages republicar e recarregue o portal. Se necessário, confira a execução em **Actions**.

O editor funciona localmente e não acessa o GitHub. Uma alteração só aparece para visitantes depois do commit no repositório. Guarde uma cópia de `content.js` se quiser manter um backup. Para recuperar um rascunho em outro navegador, use **Importar content.js**.

## Arquivos

- `index.html` contém a página principal.
- `style.css` define o visual e a adaptação para celular.
- `app.js` controla a animação, os filtros e as interações.
- `content.js` reúne os textos, links, vídeos e projetos.
- `editor.html`, `editor.css` e `editor.js` formam o editor local.
- `.nojekyll` permite servir os arquivos diretamente pelo Pages.

## Observações

O GitHub Pages hospeda arquivos estáticos. Este pacote não inclui login administrativo, banco de dados ou publicação automática pelo editor. Para publicar diretamente de um painel autenticado, será necessário integrar um serviço de conteúdo ou backend com autorização própria. Nunca coloque senhas ou tokens do GitHub em `content.js`.

Documentação oficial do GitHub

- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
