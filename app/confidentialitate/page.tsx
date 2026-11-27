import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { og } from "@/lib";
import { site } from "@/content/site";
import { T } from "@/components/T";

const title = "Politica de confidențialitate";
const description = "Cum folosește DriveLine Auto Tecuci datele trimise prin formulare (site demonstrativ, firmă fictivă). Text exemplu.";
export const metadata: Metadata = { title, description, alternates: { canonical: "./" }, openGraph: og(title, description, "./") };

export default function Page() {
  return (
    <Legal titlu="Confidențialitate">
      <h2>Ce date colectăm</h2>
      <p>Doar datele pe care ni le trimiți tu prin formularele de pe site: nume, telefon, data dorită pentru test drive, datele mașinii pe care vrei să ne-o vinzi (marcă, model, an, kilometraj, stare) și mesajul tău.</p>
      <h2>De ce le folosim</h2>
      <ul>
        <li>ca să te sunăm înapoi în legătură cu cererea ta (test drive, evaluare, finanțare);</li>
        <li>ca să pregătim o ofertă sau o evaluare pentru mașina ta.</li>
      </ul>
      <p>Temeiul: consimțământul tău, dat prin bifarea acordului din formular, și demersurile făcute la cererea ta înainte de un contract (art. 6 alin. (1) lit. a și b din GDPR).</p>
      <h2>Cui le transmitem</h2>
      <p>Formularele sunt trimise prin serviciul Formspree, care ne livrează mesajul pe e-mail. Dacă alegi WhatsApp, mesajul ajunge prin serviciul WhatsApp. Nu vindem și nu închiriem datele. Pentru finanțare, datele ajung la firma de leasing doar cu acordul tău.</p>
      <h2>Cât timp le păstrăm</h2>
      <p><T>{"Cât este nevoie pentru a răspunde cererii, apoi cel mult [de completat] luni, cu excepția datelor pe care legea ne obligă să le păstrăm (de exemplu, din contracte și facturi)."}</T></p>
      <h2>Drepturile tale</h2>
      <p>Poți cere acces la date, corectarea sau ștergerea lor, restricționarea prelucrării, portabilitatea și îți poți retrage oricând acordul, scriindu-ne la {site.email}. Ai dreptul să depui plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP).</p>
    </Legal>
  );
}
