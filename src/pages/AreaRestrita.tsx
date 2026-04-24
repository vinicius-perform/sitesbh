import { useEffect } from "react";

const MEMBERS_URL = "https://membros.sbharmonizacao.com.br/";

const AreaRestrita = () => {
  useEffect(() => {
    window.location.replace(MEMBERS_URL);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary text-primary-foreground p-8">
      <div className="text-center max-w-md">
        <div className="h-12 w-12 mx-auto mb-6 rounded-full border-2 border-accent border-t-transparent animate-spin" />
        <h1 className="font-serif text-2xl mb-2">Redirecionando...</h1>
        <p className="text-primary-foreground/70 text-sm">
          Você está sendo levado para a Área de Membros SBH.
        </p>
        <p className="mt-6 text-xs text-primary-foreground/50">
          Caso não seja redirecionado,{" "}
          <a href={MEMBERS_URL} className="text-accent underline">
            clique aqui
          </a>
          .
        </p>
      </div>
    </div>
  );
};

export default AreaRestrita;