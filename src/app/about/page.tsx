import Link from 'next/link';
import '@/styles/about.css';
export default function About() {
  return (
     <div className="about">
      <section id="about-section">
      <h1>What is Homeopathy?</h1>
      <p>
        Homeopathy is an alternative medical practice that was developed in the late 1700s. Homeopathy is generally based on two main principles:
      </p>
      <ul>
        <li>
          That a substance that causes symptoms in a healthy person can be used in diluted form to treat symptoms and illnesses, a principle known as <strong>“like-cures-like”</strong>.
        </li>
        <li>
          The more diluted the substance, the more potent it is, which is known as the <strong>“law of infinitesimals”</strong>.
        </li>
      </ul>

      <h2>How Homeopathy Works</h2>
      <p>
        Historically, homeopathic products have been identified through <strong>“provings”</strong>, in which substances are administered to healthy individuals in concentrations that cause symptoms. Symptoms experienced by individuals are recorded to indicate possible therapeutic uses for the substances. In other words, if a substance causes a particular symptom, individuals experiencing that symptom would be treated with a diluted solution made from that substance.
      </p>

      <h2>Ingredients in Homeopathic Products</h2>
      <p>
        Homeopathic products are labeled as containing a wide range of substances that are highly diluted. These substances can include ingredients derived from:
      </p>
      <ul>
        <li>Plants</li>
        <li>Healthy or diseased animal or human sources</li>
        <li>Minerals and chemicals</li>
        <li>Known poisons or toxins</li>
      </ul>
      <p>Examples of these substances include:</p>
      <ul>
        <li>Nux vomica (the source of strychnine)</li>
        <li>Belladonna (deadly nightshade)</li>
        <li>Mercurius solubilis (mercury)</li>
        <li>Plumbum aceticum (lead)</li>
      </ul>

      <h2>How to Identify a Homeopathic Product</h2>
      <p>
        Homeopathic products are often marketed as natural, safe, and effective alternatives to FDA-approved prescription and nonprescription products. However, it is important to note that homeopathic products marketed in the U.S. have not been reviewed by the FDA for safety and effectiveness. Additionally, there have been multiple situations in which homeopathic products have posed a significant risk to patients in recent years.
      </p>
      <p>
        Homeopathic products are often placed on store shelves next to nonprescription (over-the-counter) drugs, which have been reviewed by the FDA for safety and effectiveness. This may make it difficult for consumers to identify the products as homeopathic.
      </p>
      <p>
        The best way to identify a homeopathic product is by looking for specific information on the label. Homeopathic products generally include:
      </p>
      <ul>
        <li>The word <strong>“Homeopathic”</strong></li>
        <li>Ingredients often listed in the Latin or scientific names of their sources instead of their common names</li>
        <li>The ingredients listed in terms of dilution, such as <strong>1X, 6X, 2C</strong></li>
      </ul>
      <Link href="/">
        <button style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Let see some case study
        </button>
      </Link>
      </section>
    </div>
  );
}