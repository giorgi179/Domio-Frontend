export type LegalDocumentKey = 'terms' | 'privacy' | 'cookies';
export type LegalLanguage = 'ka' | 'en' | 'ru';

export interface LegalDocumentSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  tableHeaders?: string[];
  tableRows?: string[][];
  links?: { label: string; url: string }[];
}

export interface LegalDocument {
  revisedOn: string;
  sections: LegalDocumentSection[];
}

const revisionDates: Record<LegalLanguage, string> = {
  ka: '30 ნოემბერი 2026',
  en: '30 November 2026',
  ru: '30 ноября 2026'
};

export const legalDocuments: Record<
  LegalDocumentKey,
  Record<LegalLanguage, LegalDocument>
> = {
  terms: {
    ka: {
      revisedOn: revisionDates.ka,
      sections: [
        {
          title: '1. ზოგადი დებულებები',
          paragraphs: [
            'Domio არის უძრავი ქონების აღმოჩენისა და განცხადებების პლატფორმა საქართველოში. ვებსაიტი მომხმარებლებს აძლევს გასაყიდი და გასაქირავებელი ქონების დათვალიერების, ძიებისა და გაფილტვრის, დეტალების ნახვისა და განცხადებაში მითითებულ აგენტთან დაკავშირების საშუალებას. ეს პირობები არ ქმნის უძრავი ქონების ნასყიდობის, ქირავნობის ან საბროკერო ხელშეკრულებას.',
            'პლატფორმის ოპერატორის იურიდიული სახელი, საიდენტიფიკაციო ნომერი და რეგისტრირებული მისამართი: [INFORMATION REQUIRED]. ანგარიშის შექმნისას მომხმარებელს პირობების მიღება ცალკე მონიშნული ველით მოეთხოვება.'
          ]
        },
        {
          title: '2. განმარტებები და როლები',
          bullets: [
            'პლატფორმა — Domio-ს ვებსაიტი, პროგრამული უზრუნველყოფა და უძრავი ქონების აღმოჩენის ფუნქციები.',
            'მომხმარებელი — ჩვეულებრივი მომხმარებელი, რომელსაც შეუძლია განცხადებების დათვალიერება, ძიება/გაფილტვრა, დეტალების ნახვა და აგენტთან დაკავშირება. მომხმარებელს არ შეუძლია განცხადების დამოუკიდებლად შექმნა, გამოქვეყნება ან მართვა.',
            'აგენტი — ანგარიში, რომელსაც პლატფორმის მიერ მინიჭებული უფლებამოსილების ფარგლებში შეუძლია განცხადებების მართვა და დაინტერესებულ პირებთან კომუნიკაცია.',
            'ადმინისტრატორი — უფლებამოსილი პირი, რომელსაც მინიჭებული ადმინისტრაციული უფლებების ფარგლებში შეუძლია განცხადებებისა და ანგარიშების მართვა.',
            'განცხადება — უძრავი ქონების შესახებ გამოქვეყნებული აღწერა, ფასი, მახასიათებლები, ფოტოები და საკონტაქტო ინფორმაცია.',
            'სერვისები — პლატფორმის მეშვეობით ხელმისაწვდომი ძიების, დათვალიერების, ანგარიშისა და კომუნიკაციის ფუნქციები.'
          ]
        },
        {
          title: '3. მომხმარებლის ანგარიში',
          paragraphs: [
            'რეგისტრაციისთვის საჭიროა მოთხოვნილი ინფორმაციის ზუსტად მიწოდება და ელფოსტის დადასტურება. მომხმარებელი პასუხისმგებელია ანგარიშზე წვდომის მონაცემების დაცვასა და საკუთარ ანგარიშზე განხორციელებულ მოქმედებებზე; ეჭვმიტანილი უნებართვო წვდომის შესახებ დაუყოვნებლივ უნდა შეგვატყობინოს.',
            'Domio-ს შეუძლია შეზღუდოს ან შეწყვიტოს ანგარიშზე წვდომა, თუ ეს საჭიროა კანონის, ამ პირობების, სხვა პირების უფლებების ან პლატფორმის უსაფრთხოების დასაცავად. გადაწყვეტილება უნდა იყოს დასაბუთებული და შეესაბამებოდეს მოქმედ კანონს.'
          ]
        },
        {
          title: '4. მომხმარებლის უფლებები და პასუხისმგებლობები',
          paragraphs: [
            'მომხმარებელს შეუძლია დაათვალიეროს ხელმისაწვდომი განცხადებები, გამოიყენოს ძიება და ფილტრები, გაეცნოს ფასს/ფოტოებს/აღწერას და დაუკავშირდეს განცხადებაში მითითებულ აგენტს. მომხმარებელი ვალდებულია მიაწოდოს ზუსტი ინფორმაცია, პატივი სცეს სხვათა უფლებებს და პლატფორმა გამოიყენოს კანონიერად.',
            'ჩვეულებრივ მომხმარებელს არ აქვს უძრავი ქონების განცხადების დამოუკიდებლად შექმნის, გამოქვეყნების ან მართვის უფლება. ასეთი მოქმედება დასაშვებია მხოლოდ შესაბამისი უფლებამოსილების მქონე აგენტისთვის ან ადმინისტრატორისთვის.'
          ]
        },
        {
          title: '5. აგენტის პასუხისმგებლობები',
          paragraphs: [
            'აგენტს შეუძლია განცხადების მართვა მხოლოდ მოქმედი ანგარიშითა და პლატფორმის მიერ მინიჭებული უფლებებით. აგენტი პასუხისმგებელია საკუთარ უფლებამოსილებებში შემავალი ინფორმაციის კანონიერებასა და სიზუსტეზე, მათ შორის აღწერაზე, ფასზე, ფოტოებზე, ქონების მახასიათებლებსა და ხელმისაწვდომობაზე.',
            'აგენტმა მომხმარებელთან კომუნიკაციისას უნდა იმოქმედოს კეთილსინდისიერად, არ წარმოადგინოს შეცდომაში შემყვანი ინფორმაცია და დაიცვას საქართველოს მოქმედი კანონმდებლობა. Domio არ ადასტურებს აგენტის პროფესიულ ლიცენზიას ან განცხადებაში მითითებულ საკუთრების უფლებას, თუ ეს ცალკე და აშკარად არ არის მითითებული.'
          ]
        },
        {
          title: '6. ადმინისტრატორის უფლებები',
          paragraphs: [
            'უფლებამოსილ ადმინისტრატორს შეუძლია შექმნას, გამოაქვეყნოს, შეცვალოს ან წაშალოს განცხადებები; მართოს მომხმარებლებისა და აგენტების ანგარიშები; შეაჩეროს წვდომა დასაბუთებული საჭიროებისას; და მიიღოს პლატფორმის უსაფრთხოებისა და ფუნქციონირების უზრუნველსაყოფად საჭირო ზომები. ეს უფლებები გამოიყენება მინიჭებული წვდომის, მოქმედი კანონისა და ანგარიშვალდებულების პრინციპების შესაბამისად.'
          ]
        },
        {
          title: '7. განცხადებები და უძრავი ქონების ინფორმაცია',
          paragraphs: [
            'განცხადების ინფორმაციას აწვდის მისი გამოქვეყნების უფლებამოსილების მქონე პირი. ინფორმაცია არ უნდა იყოს მცდარი ან შეცდომაში შემყვანი. ფასი და ხელმისაწვდომობა შეიძლება შეიცვალოს; Domio-ს შეუძლია წაშალოს მოძველებული, არაზუსტი ან წესების დამრღვევი განცხადება.',
            'პლატფორმაზე განცხადების არსებობა არ ადასტურებს საკუთრების უფლებას, ქონების მდგომარეობას, დოკუმენტების ნამდვილობას ან განცხადებაში აღწერილი პირობების შესრულებას. მომხმარებელმა მნიშვნელოვანი ინფორმაცია უშუალოდ შესაბამის მხარესთან უნდა გადაამოწმოს.'
          ]
        },
        {
          title: '8. მომხმარებელსა და აგენტს შორის კომუნიკაცია',
          paragraphs: [
            'Domio აჩვენებს განცხადებაში მითითებულ საკონტაქტო მონაცემებს; აგენტის ტელეფონის ბმული ხელმისაწვდომია, როცა ნომერი გამოქვეყნებულია. მიმდინარე ელფოსტის ბმული Domio-ს საერთო მისამართზე ხსნის მომხმარებლის mail აპლიკაციას; წერილი იგზავნება მხოლოდ მომხმარებლის ინიციატივით. დაკავშირება ან წერილის გაგზავნა თავისთავად არ ქმნის ყიდვის, ქირავნობის ან საბროკერო შეთანხმებას.',
            'Domio არ მონაწილეობს მხარეთა შორის ცალკე დადებულ გარიგებაში, თუ კონკრეტული ფუნქცია ამას მკაფიოდ არ ითვალისწინებს. თითოეული მხარე თავად ამოწმებს მეორე მხარის მონაცემებსა და შეთანხმების პირობებს.'
          ]
        },
        {
          title: '9. გარიგების გარანტიის არარსებობა',
          paragraphs: [
            'Domio არის ქონების აღმოჩენის პლატფორმა და არა გარიგების მხარე ან გარანტორი. განცხადება არ იძლევა გარანტიას, რომ ქონება კვლავ ხელმისაწვდომია, განცხადების ავტორს აქვს მისი განკარგვის უფლება ან ქონება შეესაბამება აღწერას. გარიგების პირობები განისაზღვრება შესაბამის მხარეებს შორის ცალკე შეთანხმებით.'
          ]
        },
        {
          title: '10. აკრძალული მოქმედებები',
          bullets: [
            'თაღლითური, ყალბი ან შეცდომაში შემყვანი ინფორმაციის მიწოდება ან გამოქვეყნება.',
            'სხვა პირის ანგარიშზე უნებართვო წვდომა, პიროვნების მითვისება ან ანგარიშის უსაფრთხოების გვერდის ავლა.',
            'შევიწროება, მუქარა, დისკრიმინაცია ან სხვა პირის უფლებების დარღვევა.',
            'უკანონო მიზნებისთვის გამოყენება, მავნე კოდის გავრცელება ან პლატფორმის მუშაობის შეფერხების მცდელობა.',
            'სხვისი ტექსტის, ფოტოს ან ბრენდის კოპირება შესაბამისი უფლების გარეშე.'
          ]
        },
        {
          title: '11. ინტელექტუალური საკუთრება და მომხმარებლის მასალა',
          paragraphs: [
            'Domio-ს ბრენდი, ვებსაიტის დიზაინი, პროგრამული უზრუნველყოფა და Domio-ს მიერ შექმნილი მასალა დაცულია შესაბამისი უფლებებით. მათი კოპირება ან კომერციული გამოყენება ნებართვის გარეშე დაუშვებელია.',
            'განცხადების ავტორმა უნდა ატვირთოს მხოლოდ ის ტექსტი და ფოტოები, რომელთა გამოყენების უფლებაც აქვს, და არ უნდა დაარღვიოს მესამე პირის უფლებები. ატვირთული მასალის Domio-ს მიერ ჩვენების/ჰოსტინგის ლიცენზიის ზუსტი ფარგლები, ვადა და შეწყვეტის წესი: [INFORMATION REQUIRED — დაადასტუროს ოპერატორმა და იურისტმა].'
          ]
        },
        {
          title: '12. სერვისის ხელმისაწვდომობა',
          paragraphs: [
            'Domio ცდილობს შეინარჩუნოს სერვისის ხელმისაწვდომობა, თუმცა ტექნიკური მოვლის, განახლების, ქსელის ან მესამე მხარის შეფერხების გამო წვდომა შეიძლება დროებით შეიზღუდოს. პლატფორმა არ იძლევა უწყვეტი ან უშეცდომო მუშაობის გარანტიას.'
          ]
        },
        {
          title: '13. პასუხისმგებლობის ფარგლები',
          paragraphs: [
            'Domio არ აკონტროლებს განცხადების ყველა წყაროს და არ იძლევა მის სიზუსტეზე, ქონების მდგომარეობაზე ან მხარეთა ქცევაზე გარანტიას. პასუხისმგებლობა განისაზღვრება მოქმედი საქართველოს კანონმდებლობით; ეს პირობები არ ზღუდავს პასუხისმგებლობას ან მომხმარებლის უფლებას იმ ნაწილში, რომლის შეზღუდვაც კანონით დაუშვებელია.'
          ]
        },
        {
          title: '14. პირობების ცვლილება',
          paragraphs: [
            'განახლებული პირობები გამოქვეყნდება ამ გვერდზე განახლების თარიღის მითითებით. არსებითი ცვლილების შემთხვევაში Domio გამოიყენებს გონივრულ შეტყობინებას ან, კანონით მოთხოვნისას, ხელახალ თანხმობას. ცვლილების ძალაში შესვლის თარიღი: [INFORMATION REQUIRED — განისაზღვროს გამოქვეყნებისას].'
          ]
        },
        {
          title: '15. მოქმედი სამართალი და დავები',
          paragraphs: [
            'პირობები განიმარტება საქართველოს კანონმდებლობის შესაბამისად. დავა განიხილება საქართველოს კანონმდებლობით დადგენილი წესით და კომპეტენტური ორგანოს/სასამართლოს მიერ. მომხმარებლის სავალდებულო უფლებები არ იზღუდება.'
          ],
          links: [
            { label: 'საქართველოს სამოქალაქო კოდექსი — Matsne', url: 'https://matsne.gov.ge/ka/document/view/31702' },
            { label: 'საქართველოს კანონი „მომხმარებლის უფლებების დაცვის შესახებ“ — Matsne', url: 'https://matsne.gov.ge/ka/document/view/5420598' }
          ]
        },
        {
          title: '16. საკონტაქტო ინფორმაცია',
          paragraphs: [
            'იურიდიული პირის/ოპერატორის სრული სახელი, საიდენტიფიკაციო ნომერი და მისამართი: [INFORMATION REQUIRED]. იურიდიული და კონფიდენციალურობის საკითხებზე მითითებული ელფოსტა — hello@domio.ge [INFORMATION REQUIRED — დაადასტუროს მისამართის მოქმედება]. ამჟამინდელი ზოგადი საკონტაქტო ელფოსტა: Giorgimeshveliani03@gmail.com. ტელეფონი: +995 597 04 00 55; +995 574 15 18 50.'
          ]
        }
      ]
    },
    en: {
      revisedOn: revisionDates.en,
      sections: [
        { title: '1. General provisions', paragraphs: ['Domio is a real-estate discovery and listing platform in Georgia. It lets visitors browse, search and filter properties, view listing details, and contact the agent using details shown on a listing. These terms do not create a sale, lease, or brokerage agreement.', 'Operator legal name, identification number, and registered address: [INFORMATION REQUIRED]. Registration requires a separate affirmative acceptance of these terms.'] },
        { title: '2. Definitions and roles', bullets: ['Platform: the Domio website, software, and property-discovery features.', 'User: a regular customer who can browse, search/filter, view details, and contact an agent. A User cannot independently create, publish, or manage listings.', 'Agent: an account authorized by the platform to manage listings within assigned permissions and communicate with interested customers.', 'Administrator: an authorized person who manages listings and accounts within assigned administrative permissions.', 'Property Listing: a property description, price, features, photographs, and contact details published on the Platform.', 'Services: the Platform’s search, browsing, account, and communication features.'] },
        { title: '3. User accounts', paragraphs: ['Registration requires accurate requested information and email verification. Users must protect their credentials and promptly report suspected unauthorized access.', 'Domio may restrict or terminate access when reasonably necessary to comply with law, these terms, third-party rights, or platform security. Any action remains subject to applicable law.'] },
        { title: '4. User permissions and responsibilities', paragraphs: ['Users may browse available listings, search and filter properties, view prices/photos/descriptions, and contact the listed Agent. Users must provide accurate information, respect others’ rights, and use the Platform lawfully.', 'Regular Users are not permitted to independently create, publish, or manage property listings. Those actions are limited to Agents or Administrators with the relevant authorization.'] },
        { title: '5. Agent responsibilities', paragraphs: ['An Agent may manage listings only through an active account and permissions granted by the Platform. Within their actual responsibilities, Agents are responsible for the legality and accuracy of listing descriptions, prices, photographs, property details, and availability.', 'Agents must communicate honestly and comply with applicable Georgian law. Domio does not verify an Agent’s professional licence or a listing’s ownership claims unless expressly stated.'] },
        { title: '6. Administrator rights', paragraphs: ['Authorized Administrators may create, publish, edit, or remove listings; manage User and Agent accounts; suspend access where justified; and take measures needed to maintain platform security and operation. They must act within assigned permissions and applicable law.'] },
        { title: '7. Listings and property information', paragraphs: ['Listings are supplied by persons authorized to publish them and must not be false or misleading. Prices and availability can change; Domio may remove outdated, inaccurate, or non-compliant listings.', 'A listing does not verify ownership, property condition, document authenticity, or the truth of every statement. Customers should verify material information directly with the relevant party.'] },
        { title: '8. Contact between Users and Agents', paragraphs: ['Domio displays the contact details included in a listing; an Agent phone link is available when a number is published. The current email link opens the visitor’s mail application addressed to Domio’s general contact, and a message is sent only if the visitor chooses to send it. Contacting someone or sending an email does not itself create a purchase, rental, or brokerage agreement.', 'Domio is not a party to a separate transaction unless a specific feature expressly says otherwise. Each party is responsible for checking the other party’s information and agreeing transaction terms.'] },
        { title: '9. No guarantee of transactions', paragraphs: ['Domio is a property-discovery platform, not a transaction party or guarantor. A listing does not guarantee that a property remains available, that its author may dispose of it, or that it matches its description. Any transaction is governed by a separate agreement between the relevant parties.'] },
        { title: '10. Prohibited activities', bullets: ['Providing or publishing fraudulent, false, or misleading information.', 'Unauthorized account access, impersonation, or bypassing account security.', 'Harassment, threats, discrimination, or infringement of another person’s rights.', 'Illegal use, distribution of malicious code, or attempts to disrupt the Platform.', 'Copying another person’s text, photographs, or brand without permission.'] },
        { title: '11. Intellectual property and submitted content', paragraphs: ['Domio’s brand, website design, software, and original Domio content are protected by applicable rights. Copying or commercial use without permission is prohibited.', 'Listing authors may submit only content and photographs they are entitled to use and must not infringe third-party rights. The exact scope, duration, and termination of Domio’s licence to host/display submitted content: [INFORMATION REQUIRED — operator and counsel to confirm].'] },
        { title: '12. Service availability', paragraphs: ['Domio seeks to keep the Service available, but maintenance, updates, network issues, or third-party interruptions may temporarily limit access. Continuous or error-free operation is not guaranteed.'] },
        { title: '13. Limitation of liability', paragraphs: ['Domio does not control every listing source and does not guarantee listing accuracy, property condition, or the conduct of transaction parties. Liability is governed by Georgian law; these terms do not exclude liability or consumer rights that cannot legally be excluded or limited.'] },
        { title: '14. Changes to these terms', paragraphs: ['Updated terms will be published on this page with a revision date. For material changes, Domio will provide reasonable notice or seek renewed acceptance where required by law. Effective date of this version: [INFORMATION REQUIRED — set when published].'] },
        { title: '15. Governing law and disputes', paragraphs: ['These terms are governed by the laws of Georgia. Disputes are handled under Georgian law by the competent authority or court. Mandatory consumer rights remain unaffected.'], links: [{ label: 'Civil Code of Georgia — Matsne', url: 'https://matsne.gov.ge/ka/document/view/31702' }, { label: 'Law of Georgia on the Protection of Consumer Rights — Matsne', url: 'https://matsne.gov.ge/ka/document/view/5420598' }] },
        { title: '16. Contact information', paragraphs: ['Operator legal name, identification number, and address: [INFORMATION REQUIRED]. Legal/privacy contact requested for this policy: hello@domio.ge [INFORMATION REQUIRED — confirm this mailbox is active]. Current general contact email: Giorgimeshveliani03@gmail.com. Phone: +995 597 04 00 55; +995 574 15 18 50.'] }
      ]
    },
    ru: {
      revisedOn: revisionDates.ru,
      sections: [
        { title: '1. Общие положения', paragraphs: ['Domio — платформа для поиска недвижимости и объявлений в Грузии. Она позволяет просматривать, искать и фильтровать объекты, изучать сведения об объявлении и связываться с указанным агентом. Эти условия сами по себе не создают договор купли-продажи, аренды или брокерский договор.', 'Юридическое наименование оператора, идентификационный номер и адрес регистрации: [INFORMATION REQUIRED]. При регистрации требуется отдельное явное принятие условий.'] },
        { title: '2. Определения и роли', bullets: ['Платформа — сайт Domio, программное обеспечение и функции поиска недвижимости.', 'Пользователь — обычный клиент, который может просматривать, искать/фильтровать объекты, изучать детали и связываться с агентом. Пользователь не может самостоятельно создавать, публиковать или управлять объявлениями.', 'Агент — аккаунт, которому платформа предоставила разрешение управлять объявлениями в пределах назначенных прав и общаться с заинтересованными клиентами.', 'Администратор — уполномоченное лицо, управляющее объявлениями и аккаунтами в пределах административных прав.', 'Объявление — опубликованные описание объекта, цена, характеристики, фотографии и контакты.', 'Услуги — функции поиска, просмотра, аккаунта и связи на платформе.'] },
        { title: '3. Аккаунты пользователей', paragraphs: ['Для регистрации необходимо предоставить точные запрошенные данные и подтвердить электронную почту. Пользователь обязан защищать данные входа и незамедлительно сообщить о подозрении на несанкционированный доступ.', 'Domio может ограничить или прекратить доступ, если это обоснованно необходимо для соблюдения закона, условий, прав третьих лиц или безопасности платформы. Все меры применяются с учётом действующего законодательства.'] },
        { title: '4. Права и обязанности пользователя', paragraphs: ['Пользователь может просматривать объявления, искать и фильтровать объекты, изучать цены, фотографии и описания, а также связываться с указанным агентом. Пользователь обязан предоставлять точные сведения, уважать права других лиц и использовать платформу законно.', 'Обычный пользователь не вправе самостоятельно создавать, публиковать или управлять объявлениями. Это разрешено только агентам или администраторам с соответствующими полномочиями.'] },
        { title: '5. Обязанности агента', paragraphs: ['Агент может управлять объявлениями только через активный аккаунт и в пределах разрешений платформы. В рамках своих фактических обязанностей агент отвечает за законность и точность описания, цены, фотографий, сведений об объекте и его доступности.', 'Агент должен общаться добросовестно и соблюдать законодательство Грузии. Domio не подтверждает профессиональную лицензию агента или право собственности, если прямо не указано иное.'] },
        { title: '6. Права администратора', paragraphs: ['Уполномоченные администраторы могут создавать, публиковать, изменять и удалять объявления; управлять аккаунтами; при наличии оснований приостанавливать доступ; и принимать меры для безопасности и работы платформы. Действия ограничены выданными правами и законом.'] },
        { title: '7. Объявления и сведения о недвижимости', paragraphs: ['Сведения предоставляются лицами, уполномоченными публиковать объявления, и не должны быть ложными или вводящими в заблуждение. Цены и доступность могут меняться; Domio может удалить устаревшие, неточные или нарушающие правила объявления.', 'Наличие объявления не подтверждает право собственности, состояние объекта, подлинность документов или достоверность каждого утверждения. Клиенту следует самостоятельно проверить существенные сведения.'] },
        { title: '8. Связь между пользователями и агентами', paragraphs: ['Domio показывает контакты, указанные в объявлении; ссылка на телефон агента доступна, если номер опубликован. Текущая ссылка электронной почты открывает почтовое приложение посетителя и адресует письмо общему контакту Domio; письмо отправляется только по инициативе посетителя. Связь или отправка письма сами по себе не создают договор купли-продажи, аренды или брокерский договор.', 'Domio не является стороной отдельной сделки, если конкретная функция прямо не предусматривает обратное. Стороны самостоятельно проверяют сведения и согласовывают условия сделки.'] },
        { title: '9. Отсутствие гарантии сделки', paragraphs: ['Domio — платформа поиска недвижимости, а не сторона или гарант сделки. Объявление не гарантирует, что объект всё ещё доступен, автор вправе им распоряжаться или объект соответствует описанию. Сделка регулируется отдельным соглашением её сторон.'] },
        { title: '10. Запрещённые действия', bullets: ['Предоставление или публикация мошеннических, ложных или вводящих в заблуждение сведений.', 'Несанкционированный доступ, выдача себя за другое лицо или обход защиты аккаунта.', 'Преследование, угрозы, дискриминация или нарушение прав других лиц.', 'Незаконное использование, распространение вредоносного кода или попытки нарушить работу платформы.', 'Копирование чужих текстов, фотографий или бренда без разрешения.'] },
        { title: '11. Интеллектуальная собственность и загруженные материалы', paragraphs: ['Бренд Domio, дизайн сайта, программное обеспечение и оригинальные материалы Domio защищены законом. Копирование и коммерческое использование без разрешения запрещено.', 'Автор объявления может отправлять только материалы и фотографии, которыми вправе пользоваться, и не должен нарушать права третьих лиц. Точный объём, срок и прекращение лицензии Domio на хранение/показ материалов: [INFORMATION REQUIRED — подтвердить оператору и юристу].'] },
        { title: '12. Доступность сервиса', paragraphs: ['Domio стремится поддерживать доступность сервиса, однако обслуживание, обновления, сетевые проблемы или сбои третьих лиц могут временно ограничить доступ. Непрерывная работа без ошибок не гарантируется.'] },
        { title: '13. Ограничение ответственности', paragraphs: ['Domio не контролирует каждый источник объявлений и не гарантирует точность сведений, состояние объекта или поведение сторон сделки. Ответственность определяется законодательством Грузии; условия не исключают ответственность и права потребителей, которые нельзя ограничить по закону.'] },
        { title: '14. Изменения условий', paragraphs: ['Обновлённые условия будут опубликованы на этой странице с датой редакции. При существенных изменениях Domio предоставит разумное уведомление или запросит повторное принятие, если того требует закон. Дата вступления этой версии в силу: [INFORMATION REQUIRED — установить при публикации].'] },
        { title: '15. Применимое право и споры', paragraphs: ['К условиям применяется законодательство Грузии. Споры рассматриваются компетентным органом или судом в установленном законодательством Грузии порядке. Обязательные права потребителя сохраняются.'], links: [{ label: 'Гражданский кодекс Грузии — Matsne', url: 'https://matsne.gov.ge/ka/document/view/31702' }, { label: 'Закон Грузии «О защите прав потребителей» — Matsne', url: 'https://matsne.gov.ge/ka/document/view/5420598' }] },
        { title: '16. Контакты', paragraphs: ['Юридическое наименование оператора, идентификационный номер и адрес: [INFORMATION REQUIRED]. Контакт по юридическим вопросам и конфиденциальности: hello@domio.ge [INFORMATION REQUIRED — подтвердить активность адреса]. Текущая общая почта: Giorgimeshveliani03@gmail.com. Телефоны: +995 597 04 00 55; +995 574 15 18 50.'] }
      ]
    }
  },
  privacy: {
    ka: {
      revisedOn: revisionDates.ka,
      sections: [
        { title: '1. შესავალი და მონაცემთა კონტროლერი', paragraphs: ['ეს პოლიტიკა აღწერს Domio-ს ვებსაიტზე პერსონალური მონაცემების დამუშავებას. საიტის ოპერატორის/მონაცემთა კონტროლერის იურიდიული სახელი, საიდენტიფიკაციო ნომერი და მისამართი: [INFORMATION REQUIRED]. პოლიტიკა ვრცელდება ანგარიშზე, განცხადებებზე, მხარდაჭერასა და ვებსაიტის გამოყენებაზე.'] },
        { title: '2. რა მონაცემებს ვამუშავებთ', bullets: ['რეგისტრაცია და ანგარიში: სახელი, გვარი, ელფოსტა, პაროლის ჰეში, ანგარიშის როლი/აქტიურობა და ვერიფიკაციის/ავთენტიფიკაციის მონაცემები. Google Sign-In-ის არჩევისას მუშავდება Google-ის ანგარიშის იდენტიფიკატორი, სახელი, ელფოსტა და პროფილის ფოტო. Facebook ავტორიზაციის API კოდში არსებობს, თუმცა ვებსაიტის ღილაკი გამორთულია; production-ში მისი გამოყენების სტატუსი: [INFORMATION REQUIRED].', 'ტელეფონი და პროფილი: ტელეფონის ნომერი შეიძლება დაემატოს ანგარიშს, თუმცა რეგისტრაციის ფორმაში სავალდებულო არ არის. აგენტის პროფილი შეიძლება შეიცავდეს ბიოგრაფიას, კომპანიის სახელსა და ლიცენზიის ნომერს. აგენტის სახელი და ტელეფონი შეიძლება გამოჩნდეს საჯარო განცხადებაში.', 'განცხადებები: უძრავი ქონების აღწერა, ფასი, მისამართი/მდებარეობა, მახასიათებლები, ფოტოები და აგენტის/მფლობელის დაკავშირებული მონაცემები.', 'კომუნიკაცია: აპში მხარდაჭერის საუბრის თემა, შეტყობინება, გამომგზავნის სახელი, გვარი, ელფოსტა და როლი. ტელეფონის ან გარე მესიჯინგის ბმულით კომუნიკაციას შესაბამისი პროვაიდერი ამუშავებს და აპი მას Domio-ს API-ში არ აგზავნის. Domio-ს მისამართზე მომხმარებლის მიერ ნებაყოფლობით გაგზავნილი წერილის შინაარსსა და გამომგზავნის მონაცემებს Domio იღებს.', 'გადახდასთან დაკავშირებული ჩანაწერები: აგენტის საფულის შევსების მოთხოვნის თანხა, ვალუტა, მითითებული პროვაიდერი, სტატუსი და პროვაიდერის რეფერენსი. კოდის შემოწმებით ბარათის ნომრის შენახვა არ დასტურდება; რეალური გადახდის პროცესორი/ბარათის მონაცემების ნაკადი: [INFORMATION REQUIRED].', 'ტექნიკური/მესამე მხარის მონაცემები: ავტორიზაციის განახლებისას შეიძლება შეინახოს IP მისამართი; ბრაუზერი Google Identity, Google Fonts, Cloudinary ან Unsplash რესურსებთან კავშირისას მათ ტექნიკურ მონაცემებს გადასცემს. User-agent-ისა და პროვაიდერების შენახვის ვადების ზუსტი ჩამონათვალი: [INFORMATION REQUIRED].'] },
        { title: '3. მონაცემების გამოყენების მიზნები', paragraphs: ['მონაცემებს ვიყენებთ ანგარიშის შექმნისა და ავტორიზაციისთვის, ელფოსტის დადასტურებისთვის, განცხადებებისა და პლატფორმის ფუნქციების მიწოდებისთვის, აგენტთან/მომხმარებელთან შესაბამისი კომუნიკაციისთვის, მხარდაჭერისთვის, უსაფრთხოებისა და თაღლითობის პრევენციისთვის, ასევე საფულის მოთხოვნებისა და ოპერაციების აღრიცხვისთვის.'] },
        { title: '4. დამუშავების სამართლებრივი საფუძვლები', paragraphs: ['საფუძველი განისაზღვრება კონკრეტული მიზნის მიხედვით და შეიძლება მოიცავდეს: მომხმარებლის მოთხოვნით ხელშეკრულების დადებამდე ზომებს ან ხელშეკრულების შესრულებას (ანგარიში/მოთხოვნილი ფუნქციები); კანონით დაკისრებული ვალდებულების შესრულებას, თუ კონკრეტული ჩანაწერისთვის ვრცელდება; და ლეგიტიმურ ინტერესს, მაგალითად ანგარიშისა და სისტემის უსაფრთხოებასა და თაღლითობის პრევენციას, ინტერესთა დაბალანსების გათვალისწინებით. თანხმობა გამოიყენება იქ, სადაც ის კონკრეტული დამუშავების შესაბამისი საფუძველია, მათ შორის optional cookies/trackers-ის ჩართვისას, თუ ისინი მომავალში დაემატება. ყველა ოპერაციის საფუძვლებისა და შეფასებების საბოლოო დოკუმენტაცია: [INFORMATION REQUIRED — ოპერატორის/იურისტის დასადასტურებელია].'], links: [{ label: 'საქართველოს კანონი „პერსონალურ მონაცემთა დაცვის შესახებ“ — Matsne', url: 'https://matsne.gov.ge/ka/document/view/5827307' }] },
        { title: '5. მონაცემთა გაზიარება', paragraphs: ['შესაბამისი მონაცემები მუშავდება ჰოსტინგისა და მონაცემთა ბაზის მომწოდებლების (Render და Neon), ელფოსტის ვერიფიკაციის სერვისის (Brevo), სურათების საცავის/დამუშავების სერვისის (Cloudinary) და მომხმარებლის მიერ არჩეული Google Sign-In-ის საშუალებით. ვებსაიტი ასევე ითხოვს Google Fonts-ს, ხოლო ზოგიერთ სურათზე იყენებს Unsplash-ის რესურსს. მომწოდებლების ხელშეკრულებები, ქვე-დამმუშავებლები და კონკრეტული მონაცემთა ნაკადები: [INFORMATION REQUIRED].', 'გამოქვეყნებული განცხადების მონაცემები, მათ შორის ქონების დეტალები/ფოტოები და აგენტის სახელი და ტელეფონი, საჯაროდ ჩანს საიტის სტუმრებისთვის. ქონების შეკითხვა ეგზავნება შესაბამის განცხადებასთან დაკავშირებულ აგენტს. მხარდაჭერის შეტყობინებაზე წვდომა აქვთ შესაბამის უფლებამოსილ მხარდაჭერის/ადმინისტრაციის თანამშრომლებს. მონაცემები შეიძლება გაიცეს კანონით მოთხოვნისას ან უფლებებისა და უსაფრთხოების დასაცავად.'] },
        { title: '6. შენახვა და წაშლა', paragraphs: ['მონაცემები ინახება მიზნის მისაღწევად საჭირო პერიოდით და მოქმედი სამართლებრივი ვალდებულებების გათვალისწინებით. ანგარიშების, წაშლილი განცხადებების, მხარდაჭერის მიმოწერის, გადახდის/საფულის ჩანაწერებისა და სარეზერვო ასლების კონკრეტული ვადები და წაშლის პროცედურა: [INFORMATION REQUIRED]. ბრაუზერის localStorage/sessionStorage ჩანაწერებზე მომხმარებელს შეუძლია გავლენა იქონიოს შესაბამისი პარამეტრის/მონაცემის წაშლით.'] },
        { title: '7. უსაფრთხოება', paragraphs: ['გამოყენებულია გონივრული ტექნიკური და ორგანიზაციული ზომები. კოდში პაროლები ჰეშდება, განახლების ტოკენები ჰეშირებული სახით ინახება, ხოლო ანგარიშის ზოგი ფუნქცია როლით კონტროლდება. ეს ზომები უსაფრთხოების სრულ გარანტიას არ წარმოადგენს; მომხმარებელმა უნდა დაიცვას პაროლი და დაუყოვნებლივ შეგვატყობინოს საეჭვო წვდომის შესახებ.'] },
        { title: '8. Cookies, localStorage და sessionStorage', paragraphs: ['აპლიკაციის კოდში first-party cookie-ის შექმნა ან analytics/marketing tracker არ გამოვლენილა. ბრაუზერში გამოიყენება localStorage/sessionStorage — ეს cookie-ები არ არის. `auth_session` და `auth_user_role` ინახავს ანგარიშის სესიის/როლის მონაცემებს; `auth_pending_email` დროებით ვერიფიკაციას; `app_language` ინახება მხოლოდ functional თანხმობის შემთხვევაში; `domio_cookie_consent` ინახავს არჩევანსა და პოლიტიკის ვერსიას.', 'Google Identity Services იტვირთება მხოლოდ მაშინ, როცა მომხმარებელი ხსნის შესვლის/რეგისტრაციის ნაკადს. Google-ის მიერ ამ ნაკადში შესაძლო cookie-ების სახელები, მიზნები და ვადები აქედან დამოუკიდებლად ვერ დასტურდება: [INFORMATION REQUIRED]. Analytics და marketing ინტეგრაცია ამჟამად აღმოჩენილი არ არის და ამ კატეგორიების თანხმობა მათ არ ააქტიურებს. დეტალები იხილეთ ქუქი-ფაილების პოლიტიკაში.'] },
        { title: '9. თქვენი უფლებები', paragraphs: ['საქართველოს კანონით გათვალისწინებული პირობებისა და გამონაკლისების ფარგლებში შეგიძლიათ მოითხოვოთ ინფორმაცია და წვდომა თქვენს მონაცემებზე, ასლი, გასწორება/განახლება, წაშლა, დამუშავების შეზღუდვა, მონაცემთა პორტირება ან დამუშავების წინააღმდეგობა. თუ დამუშავება თანხმობას ეფუძნება, შეგიძლიათ თანხმობა მომავალში გააუქმოთ; ეს არ აუქმებს მანამდე კანონიერ დამუშავებას. უფლების განხორციელება შეიძლება შეიზღუდოს კანონით განსაზღვრულ შემთხვევებში; ასევე შეგიძლიათ მიმართოთ კანონით უფლებამოსილ ზედამხედველ ორგანოს ან სასამართლოს.', 'მოთხოვნა გამოგზავნეთ hello@domio.ge-ზე [INFORMATION REQUIRED — მისამართის დადასტურება], ან ამჟამინდელ ზოგად მისამართზე Giorgimeshveliani03@gmail.com; მიუთითეთ ანგარიშის ელფოსტა და მოთხოვნის ტიპი. პასუხის სამართლებრივი ვადები და იდენტობის უსაფრთხო გადამოწმების წესი უნდა დაადასტუროს ოპერატორმა/იურისტმა.'] },
        { title: '10. საერთაშორისო გადაცემა', paragraphs: ['Render, Neon, Brevo, Cloudinary, Google და Unsplash შეიძლება ამუშავებდნენ ტექნიკურ ან ანგარიშთან დაკავშირებულ მონაცემებს საქართველოს ფარგლებს გარეთ. მონაცემთა ფაქტობრივი მდებარეობა, მიმღები ქვეყნები, გადაცემის საფუძველი და საჭირო გარანტიები: [INFORMATION REQUIRED — გადაამოწმოს თითოეული მომწოდებლის კონფიგურაციითა და ხელშეკრულებით].'] },
        { title: '11. ბავშვთა კონფიდენციალურობა', paragraphs: ['საიტი არ არის სპეციალურად ბავშვებისთვის განკუთვნილი; რეგისტრაციის ფორმა ასაკს/დაბადების თარიღს არ აგროვებს და ასაკის ავტომატური შემოწმება კოდში არ დასტურდება. მინიმალური ასაკი და არასრულწლოვნის წარმომადგენლის ჩართულობის წესი: [INFORMATION REQUIRED — განსაზღვროს ოპერატორმა და იურისტმა]. თუ არასრულწლოვნის მონაცემი დაუშვებლად მოგვაწოდეს, გთხოვთ დაგვიკავშირდეთ.'] },
        { title: '12. პოლიტიკის ცვლილებები', paragraphs: ['განახლებული ვერსია გამოქვეყნდება ამ გვერდზე ახალი თარიღით. არსებითი ცვლილებისას, როცა კანონი მოითხოვს, ხელახლა მოვითხოვთ თანხმობას ან გამოვიყენებთ შესაბამის შეტყობინებას.'] },
        { title: '13. ოპერატორი და კონტაქტი', paragraphs: ['მონაცემთა კონტროლერის იურიდიული სახელი, საიდენტიფიკაციო ნომერი, მისამართი და მონაცემთა დაცვის პასუხისმგებელი პირის საკონტაქტო ინფორმაცია: [INFORMATION REQUIRED]. კონფიდენციალურობის მოთხოვნებისთვის: hello@domio.ge [INFORMATION REQUIRED — დაადასტუროს მისამართის მოქმედება]. ზოგადი ელფოსტა: Giorgimeshveliani03@gmail.com; ტელეფონები: +995 597 04 00 55; +995 574 15 18 50. ეს ტექსტი იურიდიულად სერტიფიცირებული არ არის და საჭიროებს საქართველოში მოქმედ კანონმდებლობასთან კვალიფიციურ გადამოწმებას.'] }
      ]
    },
    en: {
      revisedOn: revisionDates.en,
      sections: [
        { title: '1. Introduction and data controller', paragraphs: ['This policy describes personal-data processing on Domio. The operator/data controller’s legal name, identification number, and address are [INFORMATION REQUIRED]. It covers accounts, listings, support, and use of the website.'] },
        { title: '2. Personal data we process', bullets: ['Registration/account: first and last name, email, password hash, account role/status, and verification/authentication data. If Google Sign-In is chosen, Google account ID, name, email, and profile image are processed. A Facebook sign-in API exists in backend code, but its website button is disabled; production use: [INFORMATION REQUIRED].', 'Phone and profile: a phone number may be added to an account but is not required by the registration form. Agent profiles may include biography, company name, and licence number. An Agent’s name and phone may appear on public listings.', 'Listings: property description, price, address/location, features, photographs, and associated Agent/owner details.', 'Communications: in-app support subject and messages, sender name, surname, email, and role. A phone or external messaging link connects through that provider; the app code does not submit that communication to Domio’s API. If a visitor voluntarily emails Domio, the email content and sender details are received.', 'Payment-related records: Agent wallet top-up amount, currency, selected provider, status, and provider reference. Source code does not show card-number storage; actual payment processor/card-data flow: [INFORMATION REQUIRED].', 'Technical/third-party data: an IP address may be stored when refreshing authentication tokens. A browser connects to Google Identity, Google Fonts, Cloudinary, or Unsplash resources and may disclose technical connection data. Exact user-agent and provider retention details: [INFORMATION REQUIRED].'] },
        { title: '3. How we use data', paragraphs: ['We use data to create and authenticate accounts, verify email, provide listings and platform features, support relevant customer/Agent communication, respond to support requests, protect security and prevent fraud, and record wallet requests and transactions.'] },
        { title: '4. Legal grounds', paragraphs: ['The applicable ground depends on the purpose and may include steps requested before a contract or performance of a contract (accounts and requested features); compliance with a legal obligation where one applies to a particular record; and legitimate interests such as account/system security and fraud prevention, subject to balancing users’ rights. Consent is used where it is the appropriate ground, including optional cookies/trackers if introduced in the future. Final documentation of the grounds and assessments for each activity: [INFORMATION REQUIRED — operator/counsel to confirm].'], links: [{ label: 'Law of Georgia on Personal Data Protection — Matsne', url: 'https://matsne.gov.ge/ka/document/view/5827307' }] },
        { title: '5. Data sharing', paragraphs: ['Relevant data is processed through hosting/database providers (Render and Neon), the email-verification service (Brevo), image storage/processing (Cloudinary), and Google Sign-In when chosen by the user. The site also requests Google Fonts and uses Unsplash resources for some images. Provider contracts, subprocessors, and exact data flows: [INFORMATION REQUIRED].', 'Published listing information, including property details/photos and the Agent’s name and phone, is visible to site visitors. The listing phone link connects the visitor to the published Agent number when available. The current email link opens an email to Domio’s general contact; it does not submit a message through the app API. Authorized support/administration staff can access support conversations created in the app. Data may be disclosed when legally required or to protect rights and security.'] },
        { title: '6. Storage and retention', paragraphs: ['Data is retained for as long as needed for its purpose and applicable legal obligations. Exact periods and deletion procedures for accounts, removed listings, support messages, wallet/payment records, and backups: [INFORMATION REQUIRED]. Users can remove browser localStorage/sessionStorage records through the relevant browser controls.'] },
        { title: '7. Security', paragraphs: ['Reasonable technical and organizational measures are used. The code hashes passwords, stores refresh tokens as hashes, and applies role-based access to some account functions. These measures cannot guarantee complete security. Users should protect passwords and report suspected unauthorized access promptly.'] },
        { title: '8. Cookies, localStorage, and sessionStorage', paragraphs: ['No first-party cookie creation or analytics/marketing tracker was found in the application code. The browser does use localStorage/sessionStorage, which are not cookies: `auth_session` and `auth_user_role` hold session/role data; `auth_pending_email` supports temporary verification; `app_language` is stored only with Functional consent; and `domio_cookie_consent` stores the choice and policy version.', 'Google Identity Services loads only when a user opens the login/registration flow. Any cookies Google may use in that flow, including names, purposes, and durations, could not be independently verified: [INFORMATION REQUIRED]. No analytics or marketing integration is currently identified, and consent to those categories does not activate one. See the Cookie Policy for details.'] },
        { title: '9. Your privacy rights', paragraphs: ['Subject to the conditions and exceptions in Georgian law, you may request information/access, a copy, correction or update, deletion, restriction, portability, or object to processing. Where processing is based on consent, you may withdraw it for future processing; this does not affect processing that was lawful before withdrawal. The law may restrict a right in specified cases. You may also contact the competent supervisory authority or court under Georgian law.', 'Send requests to hello@domio.ge [INFORMATION REQUIRED — confirm this mailbox], or the current general address Giorgimeshveliani03@gmail.com. Include your account email and request type. The operator/counsel must confirm statutory response deadlines and a secure identity-check process.'] },
        { title: '10. International transfers', paragraphs: ['Render, Neon, Brevo, Cloudinary, Google, and Unsplash may process technical or account-related data outside Georgia. Actual data locations, recipient countries, transfer grounds, and required safeguards: [INFORMATION REQUIRED — verify provider configuration and contracts].'] },
        { title: '11. Children’s privacy', paragraphs: ['The site is not specifically directed to children. Registration does not collect age/date of birth, and no automated age check was verified in the code. Minimum age and guardian-involvement rules: [INFORMATION REQUIRED — operator and counsel to determine]. Please contact us if a child’s data has been provided inappropriately.'] },
        { title: '12. Policy changes', paragraphs: ['Updated versions will be published on this page with a new date. For material changes, renewed consent or an appropriate notice will be requested where required by law.'] },
        { title: '13. Operator and contact', paragraphs: ['Data controller’s legal name, identification number, address, and privacy contact person (if required): [INFORMATION REQUIRED]. Privacy requests: hello@domio.ge [INFORMATION REQUIRED — confirm active mailbox]. General email: Giorgimeshveliani03@gmail.com; phones: +995 597 04 00 55; +995 574 15 18 50. This text is not legally certified and requires review by a qualified Georgian lawyer.'] }
      ]
    },
    ru: {
      revisedOn: revisionDates.ru,
      sections: [
        { title: '1. Введение и оператор данных', paragraphs: ['Политика описывает обработку персональных данных на Domio. Юридическое наименование оператора/контролёра, идентификационный номер и адрес: [INFORMATION REQUIRED]. Политика охватывает аккаунты, объявления, поддержку и использование сайта.'] },
        { title: '2. Какие данные обрабатываются', bullets: ['Регистрация и аккаунт: имя, фамилия, электронная почта, хэш пароля, роль/статус аккаунта и данные подтверждения/аутентификации. При выборе Google Sign-In обрабатываются ID аккаунта Google, имя, почта и изображение профиля. API Facebook Sign-In есть в backend-коде, но кнопка на сайте отключена; использование в production: [INFORMATION REQUIRED].', 'Телефон и профиль: номер телефона можно добавить к аккаунту, но форма регистрации его не требует. Профиль агента может включать биографию, название компании и номер лицензии. Имя и телефон агента могут отображаться в публичном объявлении.', 'Объявления: описание, цена, адрес/местоположение, характеристики, фотографии и связанные сведения об агенте/владельце.', 'Коммуникация: тема и сообщения поддержки в приложении, имя, фамилия, электронная почта и роль отправителя. Телефонная или внешняя ссылка связи проходит через соответствующего провайдера и не отправляет сообщение в API Domio. Если посетитель сам отправит письмо Domio, получаются содержание письма и данные отправителя.', 'Платёжные записи: сумма пополнения кошелька агента, валюта, выбранный провайдер, статус и ссылка провайдера. Код не подтверждает хранение номера карты; фактический платёжный процессор/поток карточных данных: [INFORMATION REQUIRED].', 'Технические/сторонние данные: IP-адрес может сохраняться при обновлении токенов аутентификации. Браузер связывается с Google Identity, Google Fonts, Cloudinary или Unsplash и может передавать технические данные соединения. Сроки и сведения user-agent у провайдеров: [INFORMATION REQUIRED].'] },
        { title: '3. Как используются данные', paragraphs: ['Данные используются для создания и аутентификации аккаунта, подтверждения почты, предоставления объявлений и функций, соответствующей связи клиента с агентом, поддержки, безопасности и предотвращения мошенничества, а также учёта запросов и операций кошелька.'] },
        { title: '4. Правовые основания', paragraphs: ['Основание зависит от цели и может включать действия по запросу пользователя до заключения договора или исполнение договора (аккаунт и запрошенные функции); исполнение юридической обязанности, если она применима к конкретной записи; законный интерес, например безопасность аккаунта/системы и предотвращение мошенничества, с учётом прав пользователей. Согласие применяется, когда оно является подходящим основанием, включая необязательные cookies/трекеры, если они появятся в будущем. Полная документация оснований и оценок для каждой операции: [INFORMATION REQUIRED — подтвердить оператору/юристу].'], links: [{ label: 'Закон Грузии «О защите персональных данных» — Matsne', url: 'https://matsne.gov.ge/ka/document/view/5827307' }] },
        { title: '5. Передача данных', paragraphs: ['Соответствующие данные обрабатываются провайдерами хостинга/базы данных (Render и Neon), сервисом проверки электронной почты (Brevo), хранилищем/обработчиком изображений (Cloudinary) и Google Sign-In, если пользователь выбирает его. Сайт также запрашивает Google Fonts и использует ресурсы Unsplash для некоторых изображений. Договоры с провайдерами, субпроцессоры и точные потоки данных: [INFORMATION REQUIRED].', 'Опубликованные сведения, включая характеристики/фотографии объекта, имя и телефон агента, видны посетителям. Телефонная ссылка связывает посетителя с опубликованным номером агента, если он доступен. Текущая ссылка email открывает письмо общему контакту Domio и не отправляет сообщение через API приложения. Уполномоченная поддержка/администрация может иметь доступ к сообщениям поддержки, созданным в приложении. Данные могут раскрыться по закону или для защиты прав и безопасности.'] },
        { title: '6. Хранение и сроки', paragraphs: ['Данные хранятся столько, сколько нужно для цели и применимых юридических обязанностей. Конкретные сроки и процедуры удаления аккаунтов, снятых объявлений, обращений поддержки, записей кошелька/платежей и резервных копий: [INFORMATION REQUIRED]. Пользователь может удалить записи localStorage/sessionStorage через настройки браузера.'] },
        { title: '7. Безопасность', paragraphs: ['Применяются разумные технические и организационные меры. Код хэширует пароли, хранит токены обновления в виде хэшей и использует ролевой доступ для некоторых функций аккаунта. Это не гарантирует абсолютную безопасность. Защищайте пароль и своевременно сообщайте о подозрительном доступе.'] },
        { title: '8. Cookies, localStorage и sessionStorage', paragraphs: ['В коде приложения не обнаружено создание собственных cookies или аналитического/маркетингового трекера. Браузер использует localStorage/sessionStorage, которые не являются cookies: `auth_session` и `auth_user_role` содержат данные сессии/роли; `auth_pending_email` нужен для временного подтверждения; `app_language` сохраняется только при Functional consent; `domio_cookie_consent` хранит выбор и версию политики.', 'Google Identity Services загружается только при открытии пользователем входа/регистрации. Cookies Google, которые могут использоваться в этом потоке, включая названия, цели и сроки, независимо подтвердить не удалось: [INFORMATION REQUIRED]. Аналитика и маркетинговые интеграции сейчас не выявлены; согласие на эти категории их не активирует. Подробности — в Политике cookies.'] },
        { title: '9. Ваши права', paragraphs: ['С учётом условий и исключений грузинского законодательства можно запросить информацию/доступ, копию, исправление или обновление, удаление, ограничение, переносимость данных или возразить против обработки. Если основанием является согласие, его можно отозвать для будущей обработки; это не влияет на законность обработки до отзыва. В предусмотренных законом случаях право может быть ограничено. Также можно обратиться в компетентный надзорный орган или суд в соответствии с законом Грузии.', 'Отправьте запрос на hello@domio.ge [INFORMATION REQUIRED — подтвердить адрес] или на текущую общую почту Giorgimeshveliani03@gmail.com. Укажите почту аккаунта и вид запроса. Законные сроки ответа и безопасную проверку личности должен подтвердить оператор/юрист.'] },
        { title: '10. Международная передача', paragraphs: ['Render, Neon, Brevo, Cloudinary, Google и Unsplash могут обрабатывать технические данные или данные аккаунта за пределами Грузии. Фактическое место хранения, страны получателей, основания передачи и необходимые гарантии: [INFORMATION REQUIRED — проверить конфигурации и договоры провайдеров].'] },
        { title: '11. Данные детей', paragraphs: ['Сайт не предназначен специально для детей. При регистрации возраст/дата рождения не собираются, проверка возраста в коде не подтверждена. Минимальный возраст и правила участия законного представителя: [INFORMATION REQUIRED — определить оператору и юристу]. Свяжитесь с нами, если данные ребёнка были предоставлены неправомерно.'] },
        { title: '12. Изменения политики', paragraphs: ['Обновлённые версии будут публиковаться на этой странице с новой датой. При существенных изменениях повторное согласие или надлежащее уведомление запрашивается, когда этого требует закон.'] },
        { title: '13. Оператор и контакты', paragraphs: ['Юридическое наименование контролёра, идентификационный номер, адрес и контакт ответственного за конфиденциальность (если требуется): [INFORMATION REQUIRED]. Запросы по данным: hello@domio.ge [INFORMATION REQUIRED — подтвердить активность адреса]. Общая почта: Giorgimeshveliani03@gmail.com; телефоны: +995 597 04 00 55; +995 574 15 18 50. Текст не является юридически сертифицированным и требует проверки квалифицированным юристом Грузии.'] }
      ]
    }
  },
  cookies: {
    ka: {
      revisedOn: revisionDates.ka,
      sections: [
        { title: '1. რა არის cookie', paragraphs: ['Cookie არის მცირე ტექსტური ფაილი, რომელსაც ვებსაიტი ბრაუზერში ინახავს. Domio-ს აპლიკაციის კოდში first-party cookie-ის დაყენება არ გამოვლენილა. localStorage და sessionStorage ბრაუზერის ცალკე მექანიზმებია და cookie-ები არ არის.'] },
        { title: '2. რატომ ვიყენებთ browser storage-ს', paragraphs: ['საჭირო storage გამოიყენება ანგარიშის სესიისა და უსაფრთხოების ფუნქციებისთვის, ვერიფიკაციის პროცესისა და თანხმობის არჩევანის დასამახსოვრებლად. ენის არჩევანი optional functional კატეგორიაა და ინახება მხოლოდ შესაბამისი თანხმობის შემდეგ. ამჟამად analytics ან marketing tracker არ არის აღმოჩენილი.'] },
        { title: '3. აუცილებელი storage', paragraphs: ['აუცილებელი ელემენტები საჭიროა ანგარიშის, უსაფრთხოების, მომხმარებლის მოთხოვნილი ფუნქციის ან თანხმობის აღრიცხვისთვის. თანხმობის ფანჯარაში აუცილებელი კატეგორიის გამორთვა შეუძლებელია. აპლიკაციის კოდში ცალკე first-party აუცილებელი cookie არ დადასტურდა; ქვემოთ მოცემულია გამოყენებული local/session storage-ის ინვენტარი.'] },
        { title: '4. Functional storage', paragraphs: ['Functional კატეგორია ინახავს ენის არჩევანს, რათა ენა გვერდებს შორის შენარჩუნდეს. ეს პარამეტრი არასავალდებულოა. თუ უარს იტყვით ან გაიხმობთ თანხმობას, შენახული ენის არჩევანი იშლება; მიმდინარე გვერდზე ენა სესიის დასრულებამდე შეიძლება უცვლელი დარჩეს.'] },
        { title: '5. Analytics storage', paragraphs: ['კოდში Google Analytics, Google Tag Manager ან სხვა analytics service/კოდი არ მოიძებნა. ამ კატეგორიის ჩართვა არაფერს ააქტიურებს, სანამ ასეთი სერვისი რეალურად არ დაემატება და სწორად არ იქნება კონფიგურირებული.'] },
        { title: '6. Marketing storage', paragraphs: ['კოდში სარეკლამო pixel ან marketing cookie integration არ მოიძებნა. ამ კატეგორიის არჩევა ამჟამად tracking-ს არ ააქტიურებს.'] },
        {
          title: '7. გამოყენებული storage-ის ინვენტარი',
          paragraphs: ['შემოწმებული Angular/frontend და ხელმისაწვდომი backend კოდი არ ადგენს first-party cookie-ებს. ინვენტარი ცალკე ასახელებს localStorage/sessionStorage-ს და იმ მესამე მხარის შესაძლო cookie-ებს, რომელთა ზუსტი დეტალები ვერ გადამოწმდა.'],
          tableHeaders: ['სახელი / ელემენტი', 'პროვაიდერი და მიზანი', 'კატეგორია', 'შენახვის ვადა', 'ტიპი'],
          tableRows: [
            ['auth_session (localStorage)', 'Domio — წვდომისა და განახლების ტოკენები', 'აუცილებელი', 'გასვლამდე, ტოკენის ვადის ამოწურვამდე ან ბრაუზერის მონაცემების წაშლამდე; ზუსტი ვადები: [INFORMATION REQUIRED]', 'პირველი მხარის browser storage; cookie არ არის'],
            ['auth_user_role (localStorage)', 'Domio — ანგარიშის როლის შენახვა', 'აუცილებელი', 'გასვლამდე ან browser storage-ის წაშლამდე', 'პირველი მხარის browser storage; cookie არ არის'],
            ['auth_pending_email (sessionStorage)', 'Domio — ვერიფიკაციის პროცესის ელფოსტა', 'აუცილებელი', 'ბრაუზერის tab/session-ის დასრულებამდე ან ხელით წაშლამდე', 'პირველი მხარის browser storage; cookie არ არის'],
            ['app_language (localStorage)', 'Domio — ენის არჩევანის დამახსოვრება', 'Functional — მხოლოდ თანხმობისას', 'თანხმობის გაუქმებამდე ან browser storage-ის წაშლამდე', 'პირველი მხარის browser storage; cookie არ არის'],
            ['domio_cookie_consent (localStorage)', 'Domio — კატეგორიების არჩევანი, დროის ნიშნული და პოლიტიკის ვერსია', 'აუცილებელი', 'ახალ არჩევანამდე/ვერსიამდე ან browser storage-ის წაშლამდე', 'პირველი მხარის browser storage; cookie არ არის'],
            ['Google Identity Services — შესაძლო cookies', 'Google — მომხმარებლის მიერ შესვლის/რეგისტრაციის ნაკადის გამოყენებისას', '[INFORMATION REQUIRED: provider-ის კატეგორია და cookie-ები]', '[INFORMATION REQUIRED: სახელები და ვადები]', 'მესამე მხარე; ზუსტი ქცევა უნდა გადამოწმდეს Google-ის დოკუმენტაციითა და ბრაუზერის ინსპექტირებით']
          ]
        },
        { title: '8. მესამე მხარის სერვისები', paragraphs: ['Google Identity script იტვირთება მხოლოდ შესვლის/რეგისტრაციის ინტერფეისის გახსნისას. Google-ის მიერ შესაძლო cookie-ების ზუსტი სია/ვადები: [INFORMATION REQUIRED]. Google Fonts, Cloudinary და Unsplash აწვდიან გარე რესურსებს; მათი სერვერები შეიძლება იღებდნენ ტექნიკურ კავშირის მონაცემებს. ამ პროვაიდერების შესაძლო cookie-ების არსებობა, სახელები, მიზნები, ვადები და რეგიონები: [INFORMATION REQUIRED — გადაამოწმოს provider-ის დოკუმენტაციითა და production ბრაუზერში].'] },
        { title: '9. როგორ შევცვალოთ ან გავიხმოთ თანხმობა', paragraphs: ['აირჩიეთ footer-ის „ქუქი-ფაილების პარამეტრები“ და ნებისმიერ დროს შეცვალეთ Functional/Analytics/Marketing არჩევანი. არჩევანის გაუქმება ძალაში შედის შენახვისთანავე. ამჟამად optional tracking არ არის ჩართული; თუ მომავალში დაემატება, თანხმობის გაუქმებისას მისი გაშვება უნდა შეწყდეს.'] },
        { title: '10. ვადები და პოლიტიკის ცვლილებები', paragraphs: ['Consent-ის ჩანაწერს ვადა ავტომატურად არ ეწურება; ის რჩება, სანამ არ შეიცვლება, წაიშლება ან პოლიტიკის ვერსია არ განახლდება. localStorage-ის სხვა ვადები მოცემულია ინვენტარში. კონკრეტული third-party cookie-ის ვადა უცნობია, სანამ პროვაიდერი არ დაადასტურებს. არსებითი ცვლილებისას consent policy version განახლდება და საჭიროების შემთხვევაში არჩევანს ხელახლა მოვითხოვთ.'] },
        { title: '11. კონტაქტი', paragraphs: ['ქუქი-ფაილებისა და კონფიდენციალურობის საკითხებზე: hello@domio.ge [INFORMATION REQUIRED — დაადასტუროს მისამართის მოქმედება]. ზოგადი საკონტაქტო ელფოსტა: Giorgimeshveliani03@gmail.com. ოპერატორის სრული იურიდიული მონაცემები: [INFORMATION REQUIRED].'] }
      ]
    },
    en: {
      revisedOn: revisionDates.en,
      sections: [
        { title: '1. What cookies are', paragraphs: ['A cookie is a small text file stored by a website in a browser. No first-party cookie creation was found in Domio application code. localStorage and sessionStorage are separate browser mechanisms, not cookies.'] },
        { title: '2. Why browser storage is used', paragraphs: ['Necessary storage supports account sessions, security, a requested verification flow, and remembering a consent choice. The language preference is optional Functional storage and is saved only after consent. No analytics or marketing tracker was found.'] },
        { title: '3. Strictly necessary storage', paragraphs: ['Necessary items support account/security functions, a user-requested feature, or recording a consent choice. This category cannot be disabled in the preference interface. No separate first-party necessary cookie was verified; the inventory below lists actual local/session storage.'] },
        { title: '4. Functional storage', paragraphs: ['Functional storage remembers the selected language across pages. It is optional. If you reject or withdraw consent, the saved language preference is removed; the current page language may remain until the session ends.'] },
        { title: '5. Analytics storage', paragraphs: ['No Google Analytics, Google Tag Manager, or other analytics service/code was found. Enabling this category activates nothing unless a service is later actually added and configured.'] },
        { title: '6. Marketing storage', paragraphs: ['No advertising pixel or marketing-cookie integration was found. Selecting this category currently activates no tracking.'] },
        {
          title: '7. Browser storage inventory',
          paragraphs: ['The inspected Angular/frontend and available backend code do not set first-party cookies. This inventory distinguishes localStorage/sessionStorage from possible third-party cookies whose exact details could not be verified.'],
          tableHeaders: ['Name / item', 'Provider and purpose', 'Category', 'Retention', 'Type'],
          tableRows: [
            ['auth_session (localStorage)', 'Domio — access and refresh tokens', 'Necessary', 'Until logout, token expiry, or browser data removal; exact token lifetime: [INFORMATION REQUIRED]', 'First-party browser storage; not a cookie'],
            ['auth_user_role (localStorage)', 'Domio — stores account role', 'Necessary', 'Until logout or browser storage removal', 'First-party browser storage; not a cookie'],
            ['auth_pending_email (sessionStorage)', 'Domio — email for verification flow', 'Necessary', 'Until tab/session ends or it is removed', 'First-party browser storage; not a cookie'],
            ['app_language (localStorage)', 'Domio — remembers language selection', 'Functional — only with consent', 'Until consent is withdrawn or browser storage is removed', 'First-party browser storage; not a cookie'],
            ['domio_cookie_consent (localStorage)', 'Domio — category choices, timestamp, and policy version', 'Necessary', 'Until replaced by a new choice/version or browser storage is removed', 'First-party browser storage; not a cookie'],
            ['Google Identity Services — possible cookies', 'Google — when a user opens the login/registration flow', '[INFORMATION REQUIRED: provider category and cookies]', '[INFORMATION REQUIRED: names and durations]', 'Third party; verify against Google documentation and browser inspection']
          ]
        },
        { title: '8. Third-party services', paragraphs: ['The Google Identity script loads only when the login/registration interface is opened. Exact Google cookies and durations: [INFORMATION REQUIRED]. Google Fonts, Cloudinary, and Unsplash provide remote resources; their servers may receive technical connection data. Whether these providers set cookies, their names/purposes/durations, and processing regions: [INFORMATION REQUIRED — verify with provider documentation and production-browser inspection].'] },
        { title: '9. Changing or withdrawing consent', paragraphs: ['Use “Cookie settings” in the footer to change Functional/Analytics/Marketing choices at any time. Withdrawal takes effect when saved. No optional tracking is currently active; if introduced later, it must stop running after consent is withdrawn.'] },
        { title: '10. Retention and policy changes', paragraphs: ['The consent record has no automatic expiry in the app; it remains until changed, removed, or the policy version changes. Other localStorage periods are listed in the inventory. Third-party cookie durations are unknown until confirmed by each provider. A material policy change updates the consent version and requests a new choice where required.'] },
        { title: '11. Contact', paragraphs: ['Cookie/privacy questions: hello@domio.ge [INFORMATION REQUIRED — confirm mailbox is active]. General contact email: Giorgimeshveliani03@gmail.com. Operator legal details: [INFORMATION REQUIRED].'] }
      ]
    },
    ru: {
      revisedOn: revisionDates.ru,
      sections: [
        { title: '1. Что такое cookies', paragraphs: ['Cookie — небольшой текстовый файл, который сайт сохраняет в браузере. В коде Domio не обнаружена установка собственных cookies. localStorage и sessionStorage — отдельные механизмы браузера, а не cookies.'] },
        { title: '2. Для чего используется браузерное хранилище', paragraphs: ['Необходимое хранилище поддерживает сессию аккаунта, безопасность, запрошенный процесс подтверждения и запись выбора по consent. Выбор языка относится к необязательному Functional storage и сохраняется только после согласия. Аналитические и маркетинговые трекеры не обнаружены.'] },
        { title: '3. Строго необходимые данные хранения', paragraphs: ['Необходимые элементы поддерживают аккаунт/безопасность, функцию по запросу пользователя или запись выбора согласия. Эту категорию нельзя отключить в настройках. Отдельная собственная cookie не подтверждена; ниже перечислено фактическое local/session storage.'] },
        { title: '4. Functional storage', paragraphs: ['Functional storage запоминает язык между страницами. Категория необязательна. При отказе или отзыве согласия сохранённый выбор языка удаляется; текущий язык страницы может сохраниться до конца сессии.'] },
        { title: '5. Аналитическое хранение', paragraphs: ['Google Analytics, Google Tag Manager или другой аналитический сервис/код не обнаружены. Включение категории ничего не активирует, пока такой сервис реально не добавлен и не настроен.'] },
        { title: '6. Маркетинговое хранение', paragraphs: ['Рекламный пиксель или маркетинговая cookie-интеграция не обнаружены. Выбор категории сейчас не включает отслеживание.'] },
        {
          title: '7. Инвентарь браузерного хранилища',
          paragraphs: ['В проверенном Angular/frontend и доступном backend-коде собственные cookies не устанавливаются. Инвентарь отличает localStorage/sessionStorage от возможных сторонних cookies, точные сведения о которых проверить не удалось.'],
          tableHeaders: ['Название / элемент', 'Провайдер и цель', 'Категория', 'Срок хранения', 'Тип'],
          tableRows: [
            ['auth_session (localStorage)', 'Domio — токены доступа и обновления', 'Необходимая', 'До выхода, окончания срока токена или удаления данных браузера; точный срок: [INFORMATION REQUIRED]', 'Собственное хранилище браузера; не cookie'],
            ['auth_user_role (localStorage)', 'Domio — роль аккаунта', 'Необходимая', 'До выхода или удаления данных браузера', 'Собственное хранилище браузера; не cookie'],
            ['auth_pending_email (sessionStorage)', 'Domio — почта для подтверждения', 'Необходимая', 'До окончания вкладки/сессии или удаления', 'Собственное хранилище браузера; не cookie'],
            ['app_language (localStorage)', 'Domio — запоминает язык', 'Functional — только при согласии', 'До отзыва согласия или удаления данных браузера', 'Собственное хранилище браузера; не cookie'],
            ['domio_cookie_consent (localStorage)', 'Domio — выбор категорий, отметка времени и версия политики', 'Необходимая', 'До замены новым выбором/версией или удаления данных браузера', 'Собственное хранилище браузера; не cookie'],
            ['Google Identity Services — возможные cookies', 'Google — при открытии пользователем входа/регистрации', '[INFORMATION REQUIRED: категория провайдера и cookies]', '[INFORMATION REQUIRED: названия и сроки]', 'Сторонний сервис; проверить по документации Google и в браузере']
          ]
        },
        { title: '8. Сторонние сервисы', paragraphs: ['Скрипт Google Identity загружается только при открытии интерфейса входа/регистрации. Точные cookies и сроки Google: [INFORMATION REQUIRED]. Google Fonts, Cloudinary и Unsplash предоставляют внешние ресурсы; их серверы могут получать технические данные соединения. Наличие cookies, их названия/цели/сроки и регионы обработки: [INFORMATION REQUIRED — проверить документацию провайдеров и production-сайт].'] },
        { title: '9. Изменение или отзыв согласия', paragraphs: ['Откройте «Настройки cookies» в подвале сайта, чтобы в любой момент изменить Functional/Analytics/Marketing. Отзыв действует после сохранения. Сейчас необязательное отслеживание не включено; если оно появится, после отзыва согласия оно должно прекратить работу.'] },
        { title: '10. Сроки и изменения политики', paragraphs: ['Запись согласия не имеет автоматического срока истечения в приложении и хранится до изменения, удаления или смены версии политики. Сроки другого localStorage указаны в инвентаре. Сроки сторонних cookies неизвестны до подтверждения провайдерами. При существенном изменении версия обновится, и при необходимости будет запрошен новый выбор.'] },
        { title: '11. Контакты', paragraphs: ['Вопросы о cookies/конфиденциальности: hello@domio.ge [INFORMATION REQUIRED — подтвердить активность адреса]. Общая почта: Giorgimeshveliani03@gmail.com. Юридические данные оператора: [INFORMATION REQUIRED].'] }
      ]
    }
  }
};
