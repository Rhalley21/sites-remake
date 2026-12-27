/** Sites demonstrativos desenhados em HTML: a marca "Café Aurora" é fictícia. */
export function MiniSite({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={`mini new ${mobile ? "is-mobile" : ""}`}>
      <div className="mini-bar"><b>Café Aurora</b><span>{mobile ? "☰" : "Cardápio   Sobre   Visite"}</span></div>
      <div className="mini-hero">
        <strong>Café fresco, do grão à xícara</strong>
        <p>Torra da casa, pães do dia e mesa para trabalhar.</p>
        <i>Pedir pelo WhatsApp</i>
      </div>
      <div className="mini-cards"><span>Espressos</span><span>Padaria</span><span>Grãos</span></div>
    </div>
  );
}

export function OldSite({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={`mini old ${mobile ? "is-mobile" : ""}`}>
      <div className="old-title">*** BEM-VINDO AO SITE DO CAFÉ AURORA ***</div>
      <div className="old-menu">Home | Quem Somos | Produtos | Fotos | Recados | Links | Contato</div>
      <div className="old-body">
        <div className="old-side">NOVIDADES!!!<br />Clique aqui<br />Visitas: 004821</div>
        <div>
          <p>Somos uma empresa que preza pela qualidade e pelo bom atendimento aos nossos clientes e amigos. Nosso estabelecimento oferece diversos produtos, conforme a disponibilidade do dia. Para mais informações sobre horários, favor consultar a página de recados.</p>
          <div className="old-img">imagem não carregada</div>
          <p>Site melhor visualizado em 800x600.</p>
        </div>
      </div>
    </div>
  );
}
