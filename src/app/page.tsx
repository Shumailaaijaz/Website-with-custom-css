
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <main>
        <h1>Welcome to Homeopathic Care</h1>
        <p>Your path to natural healing and wellness.</p>
        <p>
          Homeopathic Health covers all sorts of different health-related topics because it’s slightly different from the conventional definition of health.
          My homeopathic definition of health is not just an absence of dis-ease. Your ‘Vital Force’ should be solid and robust.
        </p>
        <div className="caseStudy">
        <h3>Case Study</h3>
        <h4>Memory Loss Improved</h4>
        <Image className='caseStudy img'
        src="/Memory-case-study.jpg"
        width={600}
        height={400}
        alt="Memory loss patient Image"
        />
        <p>
        </p>
        Presenting condition: 52-year-old male with short-term memory loss which is presenting as forgetting the location of physical items, events in the calendar, and difficulty with technology.
        <p>
    Brief history: This has been present for over 1 year but worse in the last 6 months and noticeably so since no longer working.
  </p>
  <p>
    Main remedy given: Alumina
  </p>
  <h5>After 1st Prescription:</h5>
  <p>
    Still struggling with memory issues, especially conversations with strangers, e.g., in a social setting. Slight improvement with technology issues. Still misplaced physical items. Chalazion present on eyelids still with no improvement. Blood pressure has come down a lot with the herbal tincture and daily walking.
  </p>
  <h5>After 2nd Prescription:</h5>
  <p>
    Memory improved a little. Previously was 8/10, now down to 4/10. He feels more connected to his family and is able to run errands without memory issues affecting this. Eyes have improved, and self-confidence too. Doing crosswords much quicker now.
  </p>
  <h5>After 3rd Prescription:</h5>
  <p>
    Able to fix physical items. Eyes are better, and blood pressure continues to be stable and not high. Suggested a daily task list to bring some routine to his life. Also recommended omega-3 again for brain connectivity.
  </p>
  <h5>After 4th Prescription:</h5>
  <p>
    Memory better! Daily structure helping him to focus and be motivated too. Still issues with the perception of time and numbers. Decreased size and number of chalazions on eyes.
  </p>
  <h5>After 5th Prescription:</h5>
  <p>
    Just came back from a holiday abroad. Self-confidence was low, and self-doubt was high. Chalazions have got worse on holiday, possibly due to the heat. Perception of time and dates is still an issue. Sleep is now very good. 6-month reflection: Memory was 9/10 before and now is 4/10. Eye issue was 8/10 and now 2/10.
  </p>
  <div className="Summary">
    <h5>Summary:</h5>
    <p>
      This man was very forgetful, and this was affecting the whole family. The eye issue clearly indicated a liver issue, as in Chinese medicine, the opening to the liver energy is the eyes. This client had 6 months of treatment but decided to discontinue at the present time.
    </p>
  </div>
</div>
        <Image className='caseStudy img'
          src="/IBS-sleep-migraines.jpg" // Ensure the image is in the public folder
          width={600} // Set the width of the image
          height={400} // Set the height of the image
          alt="IBS patient image"
        />


         <h1>Case Study: IBS with Migraines and Sleep Deprivation</h1>
         <h2>Presenting Condition</h2>
         <p>
          IBS with migraines and sleep deprivation. Low-fat yogurt, bananas, and cooked green cabbage result in rushing to the toilet early in the morning to avoid an accident.
         </p>

         <h2>Brief History</h2>
         <p>
          IBS started about 1 year ago, but poor sleep and migraines have been present for years.
         </p>

         <h3>Relevant Timeline Incidents</h3>
         <ul>
          <li>
            <strong>30 years:</strong> Part-time work at a construction company after becoming a mum. They didn’t support her to improve her qualifications, so she paid for a health and safety course herself. They still didn’t offer her a full-time job, despite her 19 years of service. She left, which was very upsetting and traumatic.
          </li>
          <li>
            <strong>38 years:</strong> Started a new job that was more supportive and offered her a full-time position. However, it was more stressful, and she felt thrown into the "deep end." She had low self-confidence and was not assertive.
          </li>
          <li>
            <strong>39 years:</strong> Started Slimming World, and the low-fat and low-sugar options exacerbated her diarrhoea symptoms.
          </li>
        </ul>

        <h3>Migraines</h3>
        <p>
          Suffered for at least 15 years. Occur 2-3 times a month, with visual disturbances. She is "knocked out of action" for 2-3 days if she doesn’t take sumatriptan. She is not keen to take these tablets.
        </p>

        <h3>Sleep</h3>
        <p>
          Sleep has been terrible for years! She wakes up 3-4 times a night and stays awake for up to 30 minutes each time.
        </p>

        <h2>Relevant Family History</h2>
        <ul>
          <li>Brother used to suffer from IBS.</li>
          <li>Father suffers from anxiety and depression.</li>
        </ul>

        <h2>Current Medication</h2>
        <ul>
          <li>Sumatriptan 100mg as needed for migraines.</li>
          <li>Gederel contraceptive pill (contains synthetic oestrogen and progesterone).</li>
        </ul>

        <h2>Main Remedy Given</h2>
        <p><strong>Lycopodium</strong></p>

        <h2>After 1st Prescription</h2>
        <ul>
          <li>
            <strong>Bowel Movements:</strong> Previously Type 6 (very loose and watery) with abdominal cramps every day. Now: Type 4 with no cramps and normal firm stools. She can now eat full-fat yogurt and cooked green cabbage without diarrhoea symptoms.
          </li>
          <li>
            <strong>Migraines:</strong> Only 1 migraine this month, and she didn’t need to take the prescribed medication. Pain rating decreased from 8/10 to 4/10. Less intense and shorter duration.
          </li>
          <li>
            <strong>Sleep:</strong> "My sleep is amazing! I have so much more energy, and my energy dip (2-4 pm) is not as bad." Sleep quality improved from 4/10 to 8/10. Only waking 1-2 times for the toilet and falling back asleep quickly.
          </li>
          <li>
            <strong>Confidence:</strong> She feels more confident in work situations, especially those involving conflict or confrontation. Historically, she would avoid them due to low confidence. Now, she says, "Bring it on!" Her decision-making has also improved.
          </li>
        </ul>

        <h2>After 2nd Prescription</h2>
        <ul>
          <li>
            <strong>Bowel Movements:</strong> Can now eat bananas without abdominal cramps or diarrhoea. Stools remain firm, daily, and with no IBS symptoms.
          </li>
          <li>
            <strong>Sleep:</strong> Sleep remains good, only waking once to use the toilet.
          </li>
          <li>
            <strong>Migraines:</strong> Had 2 bad headaches this month, both around busy times (e.g., seeing Santa with her child). Pain intensity decreased further to 2/10 (from 4/10 last month).
          </li>
          <li>
            <strong>Contraception:</strong> Had a "breakthrough bleed" after stopping the pill pack. She feels better overall and is considering the copper coil as an alternative. She was unaware that synthetic oestrogen in the contraceptive pill can cause migraines.
          </li>
          <li>
            <strong>Confidence:</strong> Her increased confidence has continued, and her family members have noticed a positive change in her. She says, "You’ve changed my life!"
          </li>
        </ul>

        <h2>Summary</h2>
        <p>
          This lady had been suffering from migraines, sleep issues, and IBS diarrhoea for years. As a busy working mum, she didn’t want to keep suffering. All her symptoms improved vastly after only 1 prescription. The knowledge about her contraception choice was also key to identifying the trigger for her migraines. She couldn’t be happier!
        </p>
        <h1 className='About' id='About'></h1>
        <Link href="/about">
        <button style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Learn More About Us
        </button>
      </Link>
      
      </main>
    </div>
  );
}