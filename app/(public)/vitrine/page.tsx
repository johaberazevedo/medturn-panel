import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { WHATSAPP_SUPPORT } from "@/lib/support-chat/knowledge";
import { Closing, DemoLink, ExperienceProvider, Header, Hero } from "./_components/Experience";
import { Demonstration } from "./_components/Demonstration";
import { Coverage } from "./_components/Coverage";
import { Icon } from "./_components/Icon";
import { images } from "./_lib/services";
import s from "./page.module.css";

const plans = [
  { name: "Essencial", price: "999", day: 4, night: 2 },
  { name: "Avançado", price: "1.499", day: 6, night: 4 },
] as const;

export default async function VitrinePage() {
  // O primeiro HTML já contém o exemplo indicado pelo link comercial.
  await connection();
  return (
    <ExperienceProvider whatsapp={WHATSAPP_SUPPORT}>
      <div id="inicio" className={s.vitrine}>
        <a href="#conteudo" className={s.skip}>Pular para o conteúdo</a>
        <Header />
        <main id="conteudo">
          <Hero />
          <section className={s.proof} id="prova-social" aria-label="Experiência hospitalar">
            <div className={`${s.wrap} ${s.credibility}`}>
              <div className={s.metric}><strong aria-label="Mais de 8.500"><span>+</span>8.500</strong><p>plantões gerenciados</p></div>
              <p className={s.origin}>Desenvolvido por um <b>médico anestesiologista.</b><br />Utilizado diariamente por múltiplas equipes hospitalares.</p>
              <div className={s.clients} role="group" aria-label="Exemplos de hospitais onde equipes utilizam o MedTurn">
                <Image unoptimized src={images + "/hgvc.webp"} width={620} height={190} alt="Hospital Geral de Vitória da Conquista" />
                <Image unoptimized src={images + "/afranio.webp"} width={620} height={139} alt="Complexo Hospitalar de Vitória da Conquista, Hospital Afrânio Peixoto" />
                <Image unoptimized src={images + "/esau.webp"} width={620} height={143} alt="Hospital Municipal Esaú Matos" />
              </div>
            </div>
          </section>
          <Demonstration />
          <section className={`${s.units} ${s.dark}`} id="unidades" aria-labelledby="hospital-title">
            <div className={`${s.wrap} ${s.unitGrid}`}>
              <div className={s.unitText}>
                <p className={s.eyebrow}>Unidades operacionais</p>
                <h2 id="hospital-title">Um hospital.<br /><em>Diferentes operações.</em></h2>
                <p className={s.lead}>Cada serviço pode ter sua própria unidade operacional, com equipe, escala e permissões de acesso independentes.</p>
                <p className={s.example}>Duas UTIs podem funcionar como unidades independentes. Já os diferentes setores de uma emergência podem ser organizados em uma única escala, utilizando etiquetas personalizadas.</p>
              </div>
              <figure className={s.building}>
                <Image unoptimized src={images + "/hospital.webp"} width={1230} height={1506} alt="Ilustração de um hospital com quatro operações independentes" />
                <ul aria-label="Exemplos de serviços"><li>Anestesiologia</li><li>Cirurgia geral</li><li>UTI adulto</li><li>Emergência</li></ul>
              </figure>
            </div>
            <span id="multihospital" className={s.anchor} />
            <div className={`${s.wrap} ${s.group}`} id="grupos">
              <div className={s.problem}>
                <p className={s.eyebrow}>Grupos médicos</p>
                <h2>E se o mesmo médico estiver escalado em <em>dois hospitais no mesmo turno?</em></h2>
              </div>
              <div className={s.resolution}>
                <p className={s.lead}>O MedTurn identifica automaticamente os conflitos e os sinaliza para quem administra as duas unidades, permitindo ajustar a cobertura antes do plantão.</p>
                <p>Uma mesma empresa pode administrar equipes em diferentes hospitais e reunir suas unidades operacionais em um único contrato.</p>
                <DemoLink className={s.link} kind="grupo">Agendar demonstração para o grupo</DemoLink>
              </div>
            </div>
          </section>
          <section id="implantacao" className={s.start} aria-labelledby="start-title">
            <div className={s.wrap}>
              <h2 id="start-title">Comece por uma equipe. <em>Expanda no seu ritmo.</em></h2>
              <ol className={s.steps}>
                <li><h3>Dimensionar</h3><p>Identificamos os serviços, a cobertura necessária por turno e a quantidade de profissionais vinculados a cada unidade.</p></li>
                <li><h3>Configurar</h3><p>Configuramos o ambiente, organizamos os acessos e orientamos sua equipe na utilização do MedTurn e na montagem da primeira escala.</p></li>
                <li><h3>Expandir</h3><p>Amplie a cobertura, inclua novos profissionais ou contrate outras unidades conforme sua operação crescer.</p></li>
              </ol>
            </div>
          </section>
          <span id="precos" className={s.anchor} />
          <section id="planos" className={s.planos} aria-labelledby="pricing-title">
            <div className={s.wrap}>
              <div className={s.pricingHead}>
                <div><p className={s.eyebrow}>Planos e investimento</p><h2 id="pricing-title">Qual é o tamanho<br /><em>da sua operação?</em></h2></div>
                <p className={s.lead}><strong>Em qualquer plano, sua equipe tem acesso a todas as funcionalidades do MedTurn.</strong> O investimento acompanha o número de unidades operacionais, a cobertura por turno e a quantidade de profissionais vinculados a cada unidade.</p>
              </div>
              <div className={s.plans}>
                {plans.map(({ name, price, day, night }) => (
                  <article className={s.plan} key={name}>
                    <h3>{name}</h3>
                    <p className={s.price}><small>R$</small> {price}<small>/mês</small></p>
                    <ul>
                      <li>1 unidade operacional</li>
                      <li>Até 100 profissionais vinculados</li>
                      <li>Até <b>{day} médicos</b> por turno diurno</li>
                      <li>Até <b>{night} médicos</b> à noite</li>
                    </ul>
                  </article>
                ))}
                <article className={s.plan}>
                  <h3>Multiunidade</h3>
                  <p className={s.custom}>Sob proposta</p>
                  <ul>
                    <li>De 2 a 5 unidades operacionais</li>
                    <li>Cobertura personalizada por unidade</li>
                    <li>Equipes e acessos independentes</li>
                    <li>Contratação conjunta</li>
                  </ul>
                </article>
                <article className={s.plan}>
                  <h3>Enterprise</h3>
                  <p className={s.custom}>Sob proposta</p>
                  <ul>
                    <li>6 ou mais unidades ou operações específicas</li>
                    <li>Dimensionamento personalizado</li>
                    <li>Cobertura e profissionais por unidade</li>
                    <li>Proposta adaptada à estrutura do grupo</li>
                  </ul>
                </article>
              </div>
              <Coverage plans={plans} />
              <div className={s.quote}>
                <div>
                  <h3>Sua escala tem outra configuração?</h3>
                  <p>Podemos dimensionar a cobertura diurna e noturna conforme a rotina da sua equipe, incluindo configurações intermediárias e a possibilidade de ampliar o número de profissionais vinculados.</p>
                </div>
                <Link className={`${s.btn} ${s.deep}`} href="/solicitar-implantacao" prefetch={false} target="_blank" rel="noopener noreferrer">Solicitar proposta personalizada <Icon name="out" /></Link>
              </div>
            </div>
          </section>
          <span id="faq" className={s.anchor} />
          <section id="duvidas" className={s.duvidas} aria-labelledby="faq-title">
            <div className={`${s.wrap} ${s.faq}`}>
              <div><p className={s.eyebrow}>Perguntas frequentes</p><h2 id="faq-title">Antes de <em>começar.</em></h2></div>
              <div className={s.questions}>
                <details>
                  <summary>Posso começar com um único serviço?</summary>
                  <p>Sim. A contratação é por unidade operacional. Você pode começar pela Anestesiologia, por exemplo. Para incluir outra equipe com escala e acessos próprios, como a Cirurgia geral, é possível contratar uma nova unidade no mesmo hospital.</p>
                </details>
                <details>
                  <summary>Quem entra no limite de profissionais da unidade?</summary>
                  <p>Todos os profissionais vinculados, incluindo médicos, administração médica e coordenação de enfermagem. Quem participa de mais de uma unidade conta em cada uma delas. É possível ampliar esse limite sob proposta.</p>
                </details>
                <details>
                  <summary>Posso personalizar a cobertura da minha equipe?</summary>
                  <p>Sim. A capacidade diurna vale separadamente para a manhã e para a tarde. A cobertura noturna pode ser diferente.</p>
                  <p>Na contratação, podemos avaliar outras distribuições conforme a rotina do seu serviço. A configuração acordada permanece fixa durante a vigência do contrato. Alterações posteriores dependem de uma nova negociação comercial.</p>
                </details>
                <details>
                  <summary>Quem confirma a troca de plantão?</summary>
                  <p>O colega precisa aceitar a oferta e a administração médica precisa aprovar a troca. Até a aprovação, o plantão continua com quem o anunciou. A coordenação de enfermagem pode consultar a escala atualizada.</p>
                </details>
                <details>
                  <summary>Um médico pode participar de diferentes equipes?</summary>
                  <p>Sim. Com uma única conta, o médico pode participar de diferentes unidades operacionais e consultar seus plantões, respeitando os vínculos e as permissões de cada unidade.</p>
                </details>
                <details>
                  <summary>O MedTurn funciona em iPhone e Android?</summary>
                  <p>O MedTurn possui aplicativo para iPhone. Em dispositivos Android, o acesso é realizado pelo navegador. A plataforma também pode ser utilizada em tablets e computadores.</p>
                </details>
                <details>
                  <summary>Como funciona a confirmação de presença?</summary>
                  <p>O check-in é um registro auxiliar e declaratório. A unidade pode exigir a confirmação nas proximidades do hospital cadastrado. Uma pendência precisa ser verificada e, por si só, não indica ausência. O recurso não substitui os controles oficiais de ponto ou jornada.</p>
                </details>
                <details>
                  <summary>Como a equipe começa a usar a plataforma?</summary>
                  <p>Conversamos sobre a rotina do serviço, organizamos os vínculos e as permissões de acesso e orientamos a administração médica para que ela monte e acompanhe a própria escala.</p>
                </details>
                <details>
                  <summary>Posso conhecer o MedTurn antes de contratar?</summary>
                  <p>Sim. Realizamos uma demonstração personalizada para entender a rotina do seu serviço e apresentar como o MedTurn pode atender às necessidades da sua equipe.</p>
                  <DemoLink className={s.link} />
                </details>
              </div>
            </div>
          </section>
          <Closing />
        </main>
        <footer className={s.dark}>
          <div className={`${s.wrap} ${s.footerInner}`}>
            <a href="#inicio" className={s.brand} aria-label="MedTurn, ir ao início"><Image unoptimized src={images + "/marca.webp"} width={216} height={209} alt="" />MedTurn</a>
            <div>
              <Link href="/terms" prefetch={false} target="_blank" rel="noopener noreferrer">Termos de uso</Link>
              <Link href="/privacy" prefetch={false} target="_blank" rel="noopener noreferrer">Privacidade</Link>
              <Link href="/login" prefetch={false} target="_blank" rel="noopener noreferrer">Entrar <Icon name="out" /></Link>
            </div>
          </div>
        </footer>
      </div>
    </ExperienceProvider>
  );
}
