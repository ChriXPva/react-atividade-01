
export const CardProps = (props) => {
  return (
    <div className="card card-props">
      <h3>{props.titulo}</h3>
      <p>{props.descricao}</p>
      <small>Autor: {props.autor}</small>
    </div>
  );
};

export const CardChildren = ({ title, children }) => {
  return (
    <div className="card card-children">
      <h3>{title}</h3>
      <div className="conteudo-dinamico">
        {children} 
      </div>
    </div>
  );
};

export const MainContent = ({ tituloSecao, resumo }) => {
  return (
    <main className="main-wrapper">
      <header className="main-header">
        <h1>{tituloSecao}</h1>
        <p className="resumo-texto">{resumo}</p>
      </header>
      <div className="content-grid">
      </div>
    </main>
  );
};