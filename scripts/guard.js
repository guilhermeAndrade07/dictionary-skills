// O Iconify 2.1.0 tenta inicializar caches persistentes ao carregar.
// Bloqueia somente esse acesso durante a inicialização, sem ler ou apagar
// dados existentes, e restaura os descritores originais após desativar o cache.
(() => {
  const library = document.getElementById('iconify-library');
  const descriptors = ['localStorage','sessionStorage'].map(key => [key,Object.getOwnPropertyDescriptor(window,key)]);
  const restore = () => {
    const component = customElements.get('iconify-icon');
    component?.disableCache?.('all');
    descriptors.forEach(([key,descriptor]) => {
      if (descriptor) Object.defineProperty(window,key,descriptor);
      else delete window[key];
    });
  };
  descriptors.forEach(([key]) => Object.defineProperty(window,key,{configurable:true,get:() => undefined}));
  library.addEventListener('load',restore,{once:true});
  library.addEventListener('error',restore,{once:true});
})();
