import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { apiErrorMessage } from '../function/apiErrorMessage';
import { CookieConsentService } from './cookie-consent';

export type Language = 'ka' | 'en' | 'ru';

const translations = {
  'app.title': { ka: 'Domio | იპოვე შენი ადგილი', en: 'Domio | Find Your Place', ru: 'Domio | Найди своё место' },
  'accessibility.skipToContent': { ka: 'ძირითად შინაარსზე გადასვლა', en: 'Skip to main content', ru: 'Перейти к основному содержимому' },
  'language.label': { ka: 'ენა', en: 'Language', ru: 'Язык' },
  'language.georgian': { ka: 'ქართული', en: 'Georgian', ru: 'Грузинский' },
  'language.english': { ka: 'ინგლისური', en: 'English', ru: 'Английский' },
  'language.russian': { ka: 'რუსული', en: 'Russian', ru: 'Русский' },
  'nav.register': { ka: 'რეგისტრაცია', en: 'Register', ru: 'Регистрация' },
  'nav.home': { ka: 'მთავარი', en: 'Home', ru: 'Главная' },
  'nav.listings': { ka: 'ყველა განცხადება', en: 'All listings', ru: 'Все объявления' },
  'nav.contact': { ka: 'კონტაქტი', en: 'Contact', ru: 'Контакты' },
  'nav.login': { ka: 'შესვლა', en: 'Log in', ru: 'Войти' },
  'nav.panel': { ka: 'ჩემს პანელზე გადასვლა', en: 'Go to my panel', ru: 'Перейти в мою панель' },
  'dialog.close': { ka: 'დახურვა', en: 'Close', ru: 'Закрыть' },
  'nav.aria': { ka: 'მთავარი ნავიგაცია', en: 'Main navigation', ru: 'Основная навигация' },
  'nav.menuOpen': { ka: 'მენიუს გახსნა', en: 'Open menu', ru: 'Открыть меню' },
  'nav.menuClose': { ka: 'მენიუს დახურვა', en: 'Close menu', ru: 'Закрыть меню' },
  'footer.aria': { ka: 'ქვედა ნავიგაცია', en: 'Footer navigation', ru: 'Навигация в подвале' },
  'footer.description': { ka: 'იპოვე შენი ადგილი და დაიწყე ახალი ისტორია Domio-სთან ერთად.', en: 'Find your place and start a new chapter with Domio.', ru: 'Найдите своё место и начните новую историю вместе с Domio.' },
  'footer.ctaTitle': { ka: 'შენი შემდეგი ადგილი აქ იწყება', en: 'Your next place starts here', ru: 'Ваше новое место начинается здесь' },
  'footer.ctaText': { ka: 'შექმენი ანგარიში და დაიწყე Domio-ს აღმოჩენა.', en: 'Create an account and start exploring Domio.', ru: 'Создайте аккаунт и начните знакомство с Domio.' },
  'footer.ctaAction': { ka: 'ანგარიშის შექმნა', en: 'Create account', ru: 'Создать аккаунт' },
  'footer.explore': { ka: 'აღმოაჩინე', en: 'Explore', ru: 'Обзор' },
  'footer.company': { ka: 'კომპანია', en: 'Company', ru: 'Компания' },
  'footer.support': { ka: 'დახმარება', en: 'Support', ru: 'Поддержка' },
  'footer.legal': { ka: 'იურიდიული ინფორმაცია', en: 'Legal', ru: 'Правовая информация' },
  'footer.home': { ka: 'მთავარი', en: 'Home', ru: 'Главная' },
  'footer.register': { ka: 'რეგისტრაცია', en: 'Create account', ru: 'Регистрация' },
  'footer.login': { ka: 'შესვლა', en: 'Log in', ru: 'Войти' },
  'footer.account': { ka: 'ჩემი ანგარიში', en: 'My account', ru: 'Мой аккаунт' },
  'footer.about': { ka: 'ჩვენ შესახებ', en: 'About Domio', ru: 'О Domio' },
  'footer.contact': { ka: 'კონტაქტი', en: 'Contact', ru: 'Контакты' },
  'footer.help': { ka: 'დახმარება და FAQ', en: 'Help & FAQ', ru: 'Помощь и FAQ' },
  'footer.terms': { ka: 'წესები და პირობები', en: 'Terms & Conditions', ru: 'Условия использования' },
  'footer.privacy': { ka: 'კონფიდენციალურობა', en: 'Privacy policy', ru: 'Конфиденциальность' },
  'footer.cookies': { ka: 'ქუქი-ფაილების პოლიტიკა', en: 'Cookie policy', ru: 'Политика cookies' },
  'footer.cookieSettings': { ka: 'ქუქი-ფაილების პარამეტრები', en: 'Cookie settings', ru: 'Настройки cookies' },
  'footer.email': { ka: 'ელფოსტა', en: 'Email', ru: 'Эл. почта' },
  'footer.phone': { ka: 'ტელეფონი', en: 'Phone', ru: 'Телефон' },
  'footer.location': { ka: 'მისამართი', en: 'Location', ru: 'Адрес' },
  'contact.whatsapp': { ka: 'WhatsApp', en: 'WhatsApp', ru: 'WhatsApp' },
  'contact.chooseWhatsAppNumber': { ka: 'აირჩიე ნომერი WhatsApp-ზე მისაწერად', en: 'Choose a number to message on WhatsApp', ru: 'Выберите номер для сообщения в WhatsApp' },
  'contact.whatsappMessage': { ka: 'მიწერა WhatsApp-ზე', en: 'Message on WhatsApp', ru: 'Написать в WhatsApp' },
  'contact.socialLinks': { ka: 'სოციალური ქსელები', en: 'Social media', ru: 'Социальные сети' },
  'contact.facebook': { ka: 'Facebook', en: 'Facebook', ru: 'Facebook' },
  'contact.instagram': { ka: 'Instagram', en: 'Instagram', ru: 'Instagram' },
  'footer.rights': { ka: 'ყველა უფლება დაცულია.', en: 'All rights reserved.', ru: 'Все права защищены.' },
  'footer.createdBy': { ka: 'შექმნილია', en: 'Created by', ru: 'Создатель' },
  'sitePage.breadcrumb': { ka: 'გვერდის ბილიკი', en: 'Breadcrumb', ru: 'Навигационная цепочка' },
  'sitePage.home': { ka: 'მთავარი', en: 'Home', ru: 'Главная' },
  'sitePage.about.title': { ka: 'შენი ადგილი. შენი ისტორია.', en: 'Your place. Your story.', ru: 'Ваше место. Ваша история.' },
  'sitePage.about.intro': { ka: 'Domio შექმნილია იმისთვის, რომ ადამიანებს უძრავი ქონების პოვნა და შეთავაზება მარტივად შეეძლოთ.', en: 'Domio is built to make finding and sharing property listings simpler.', ru: 'Domio создан, чтобы упростить поиск и публикацию объявлений о недвижимости.' },
  'sitePage.about.section1.title': { ka: 'რას აკეთებს Domio', en: 'What Domio does', ru: 'Что делает Domio' },
  'sitePage.about.section1.body': { ka: 'ჩვენ ვქმნით სივრცეს, სადაც შეგიძლია აღმოაჩინო საცხოვრებელი და განათავსო საკუთარი განცხადება ერთიანი, მარტივი გამოცდილებით.', en: 'We bring property discovery and listing creation together in one straightforward experience.', ru: 'Мы объединяем поиск недвижимости и публикацию объявлений в одном понятном сервисе.' },
  'sitePage.about.section2.title': { ka: 'ჩვენი მიდგომა', en: 'Our approach', ru: 'Наш подход' },
  'sitePage.about.section2.body': { ka: 'გვჯერა, რომ მნიშვნელოვანი გადაწყვეტილებები იწყება მკაფიო ინფორმაციით, მოსახერხებელი ინსტრუმენტებითა და ადამიანებზე ორიენტირებული დიზაინით.', en: 'We believe important decisions start with clear information, useful tools, and thoughtful design.', ru: 'Мы считаем, что важные решения начинаются с понятной информации, полезных инструментов и продуманного дизайна.' },
  'sitePage.help.title': { ka: 'რით შეგვიძლია დაგეხმაროთ?', en: 'How can we help?', ru: 'Чем мы можем помочь?' },
  'sitePage.help.intro': { ka: 'იპოვე მოკლე პასუხები ანგარიშის შექმნის, შესვლისა და დადასტურების შესახებ.', en: 'Find quick answers about creating an account, signing in, and verification.', ru: 'Краткие ответы о создании аккаунта, входе и подтверждении.' },
  'sitePage.help.section1.title': { ka: 'როგორ შევქმნა ანგარიში?', en: 'How do I create an account?', ru: 'Как создать аккаунт?' },
  'sitePage.help.section1.body': { ka: 'გადადით რეგისტრაციის გვერდზე, შეავსეთ მოთხოვნილი მონაცემები და მიჰყევით ეკრანზე მოცემულ დადასტურების ნაბიჯებს.', en: 'Open the registration page, enter the requested details, and follow the verification steps shown on screen.', ru: 'Откройте страницу регистрации, укажите необходимые данные и выполните шаги подтверждения на экране.' },
  'sitePage.help.section2.title': { ka: 'ვერ შედიხართ ანგარიშში?', en: 'Can’t sign in?', ru: 'Не удаётся войти?' },
  'sitePage.help.section2.body': { ka: 'შეამოწმეთ ელფოსტა ან ტელეფონის ნომერი და პაროლი. თუ პრობლემა გაგრძელდება, მოგვწერეთ საკონტაქტო ელფოსტაზე.', en: 'Check your email or phone number and password. If the problem continues, email our support address.', ru: 'Проверьте адрес электронной почты или номер телефона и пароль. Если проблема сохраняется, напишите нам.' },
  'sitePage.help.section3.title': { ka: 'როგორ დავადასტურო ანგარიში?', en: 'How do I verify my account?', ru: 'Как подтвердить аккаунт?' },
  'sitePage.help.section3.body': { ka: 'რეგისტრაციის შემდეგ შეიყვანეთ თქვენს ელფოსტაზე მიღებული კოდი. კოდის ხელახლა გაგზავნა დადასტურების გვერდიდან შეგიძლიათ.', en: 'After registering, enter the code sent to your email. You can request another code from the verification page.', ru: 'После регистрации введите код из письма. Повторно запросить код можно на странице подтверждения.' },
  'sitePage.contact.title': { ka: 'მოგვწერე', en: 'Get in touch', ru: 'Свяжитесь с нами' },
  'sitePage.contact.intro': { ka: 'კითხვების ან ანგარიშთან დაკავშირებული დახმარებისთვის გამოიყენე ქვემოთ მოცემული საკონტაქტო არხები.', en: 'For questions or account assistance, use the contact details below.', ru: 'По вопросам и помощи с аккаунтом используйте контакты ниже.' },
  'sitePage.terms.title': { ka: 'წესები და პირობები', en: 'Terms & Conditions', ru: 'Условия использования' },
  'sitePage.terms.intro': { ka: 'პირობები განსაზღვრავს Domio-ს უძრავი ქონების პლატფორმის გამოყენებასა და მომხმარებლის, აგენტისა და ადმინისტრატორის უფლებამოსილებებს.', en: 'These terms explain how to use Domio’s property platform and distinguish User, Agent, and Administrator permissions.', ru: 'Условия описывают использование платформы Domio и разграничивают права пользователя, агента и администратора.' },
  'sitePage.terms.notice': { ka: 'დოკუმენტი მომზადებულია კოდის ხელმისაწვდომი აუდიტის საფუძველზე და არ არის იურიდიულად სერტიფიცირებული. ოპერატორის იურიდიული მონაცემები და ქვემოთ მონიშნული [INFORMATION REQUIRED] ველები გამოქვეყნებამდე უნდა შეავსოს/გადაამოწმოს ოპერატორმა და საქართველოში მოქმედმა იურისტმა.', en: 'Prepared from the available code audit; this document is not legally certified. The operator must complete the [INFORMATION REQUIRED] items and obtain review by qualified Georgian counsel before relying on it.', ru: 'Документ подготовлен по доступному аудиту кода и не является юридически сертифицированным. Оператор должен заполнить поля [INFORMATION REQUIRED] и получить проверку юриста Грузии.' },
  'sitePage.terms.section1.title': { ka: 'ანგარიში და მონაცემები', en: 'Accounts and information', ru: 'Аккаунт и данные' },
  'sitePage.terms.section1.body': { ka: 'ანგარიშის შექმნისას მიუთითე ზუსტი ინფორმაცია და დაიცავი შესვლის მონაცემები. ანგარიშის გამოყენებით ეთანხმები სერვისის წესიერად გამოყენებას.', en: 'Provide accurate information when creating an account and keep your sign-in details secure. Use the service lawfully and responsibly.', ru: 'Указывайте точные данные при создании аккаунта и храните данные для входа в безопасности. Используйте сервис законно и ответственно.' },
  'sitePage.terms.section2.title': { ka: 'განცხადებები და მასალა', en: 'Listings and content', ru: 'Объявления и материалы' },
  'sitePage.terms.section2.body': { ka: 'განათავსე მხოლოდ ის მასალა, რომლის გაზიარების უფლებაც გაქვს. განცხადების შინაარსზე, სიზუსტესა და კანონიერებაზე პასუხისმგებელია მისი ავტორი.', en: 'Only publish material you have the right to share. The person who submits a listing is responsible for its accuracy and legality.', ru: 'Публикуйте только материалы, которыми вправе делиться. За точность и законность объявления отвечает его автор.' },
  'sitePage.terms.section3.title': { ka: 'სერვისის გამოყენება', en: 'Using the service', ru: 'Использование сервиса' },
  'sitePage.terms.section3.body': { ka: 'არ გამოიყენო Domio თაღლითობისთვის, სხვების უფლებების დასარღვევად ან სერვისის მუშაობისთვის ხელის შესაშლელად. წესები შეიძლება განახლდეს სერვისის განვითარებასთან ერთად.', en: 'Do not use Domio for fraud, to violate others’ rights, or to disrupt the service. These terms may be updated as the service evolves.', ru: 'Не используйте Domio для мошенничества, нарушения прав других лиц или сбоев в работе сервиса. Условия могут обновляться по мере развития сервиса.' },
  'sitePage.privacy.title': { ka: 'კონფიდენციალურობის პოლიტიკა', en: 'Privacy Policy', ru: 'Политика конфиденциальности' },
  'sitePage.privacy.intro': { ka: 'გაეცანით, რა პერსონალურ მონაცემებს ამუშავებს Domio, რა მიზნებით, ვის უზიარებს და როგორ შეგიძლიათ თქვენი უფლებების გამოყენება.', en: 'Learn what personal data Domio processes, why it is used, who receives it, and how to exercise your rights.', ru: 'Узнайте, какие персональные данные обрабатывает Domio, зачем, кому они передаются и как реализовать свои права.' },
  'sitePage.privacy.notice': { ka: 'პოლიტიკა ასახავს კოდში დადასტურებულ პრაქტიკას; უცნობი მომწოდებლის პირობები, შენახვის ვადები და ოპერატორის მონაცემები მონიშნულია [INFORMATION REQUIRED]-ით. საჭიროა საქართველოში მოქმედ კანონმდებლობასთან კვალიფიციური იურიდიული გადამოწმება.', en: 'This policy reflects practices verified in code; unknown provider terms, retention periods, and operator details are marked [INFORMATION REQUIRED]. Qualified Georgian legal review is required.', ru: 'Политика отражает практики, подтверждённые кодом; неизвестные условия провайдеров, сроки хранения и сведения об операторе отмечены [INFORMATION REQUIRED]. Нужна проверка юристом Грузии.' },
  'sitePage.cookies.title': { ka: 'ქუქი-ფაილების პოლიტიკა', en: 'Cookie Policy', ru: 'Политика cookies' },
  'sitePage.cookies.intro': { ka: 'აქ აღწერილია Domio-ს მიერ გამოყენებული ბრაუზერის საცავი, თანხმობის არჩევანი და მისი ნებისმიერ დროს შეცვლის გზა.', en: 'This page explains Domio browser storage, consent choices, and how to change them at any time.', ru: 'Здесь описаны браузерное хранилище Domio, выбор согласия и способ изменить его в любое время.' },
  'sitePage.cookies.notice': { ka: 'Google Analytics 4 და Meta Pixel იტვირთება მხოლოდ შესაბამისი თანხმობის შემდეგ. პროვაიდერების მონაცემთა დამუშავების ზუსტი რეგიონი და Meta Pixel-ის cookie-ების ფაქტობრივი ვადები: [INFORMATION REQUIRED].', en: 'Google Analytics 4 and Meta Pixel load only after their respective consent. Exact provider processing regions and observed Meta Pixel cookie durations: [INFORMATION REQUIRED].', ru: 'Google Analytics 4 и Meta Pixel загружаются только после соответствующего согласия. Точные регионы обработки и фактические сроки cookies Meta Pixel: [INFORMATION REQUIRED].' },
  'legal.lastUpdated': { ka: 'განახლდა', en: 'Last updated', ru: 'Обновлено' },
  'cookies.banner.title': { ka: 'თქვენი კონფიდენციალურობა მნიშვნელოვანია', en: 'Your privacy matters', ru: 'Ваша конфиденциальность важна' },
  'cookies.banner.intro': { ka: 'Domio იყენებს აუცილებელ browser storage-ს ანგარიშისა და უსაფრთხოების ფუნქციებისთვის. ფუნქციური კატეგორია იმახსოვრებს ენის არჩევანს. Google Analytics 4 და Meta Pixel ჩაიტვირთება მხოლოდ შესაბამისი თანხმობის შემდეგ.', en: 'Domio uses necessary browser storage for account and security functions. Functional storage remembers your language. Google Analytics 4 and Meta Pixel load only after their respective consent is given.', ru: 'Domio использует необходимое хранилище браузера для аккаунта и безопасности. Functional storage запоминает язык. Google Analytics 4 и Meta Pixel загружаются только после соответствующего согласия.' },
  'cookies.settings.title': { ka: 'ქუქი-ფაილების პარამეტრები', en: 'Cookie preferences', ru: 'Настройки cookies' },
  'cookies.settings.intro': { ka: 'აირჩიეთ რომელი არასავალდებულო კატეგორია გსურთ. არჩევანის შეცვლა ნებისმიერ დროს შეგიძლიათ.', en: 'Choose which optional categories you allow. You can change your choice at any time.', ru: 'Выберите разрешённые необязательные категории. Вы можете изменить выбор в любое время.' },
  'cookies.category.necessary': { ka: 'აუცილებელი', en: 'Strictly necessary', ru: 'Строго необходимые' },
  'cookies.category.necessary.description': { ka: 'საჭიროა ანგარიშის, უსაფრთხოების, ვერიფიკაციისა და თანხმობის არჩევანისთვის. გამორთვა შეუძლებელია.', en: 'Required for accounts, security, verification, and recording consent. Cannot be disabled.', ru: 'Нужны для аккаунта, безопасности, подтверждения и записи согласия. Отключить нельзя.' },
  'cookies.category.functional': { ka: 'ფუნქციური', en: 'Functional', ru: 'Функциональные' },
  'cookies.category.functional.description': { ka: 'იმახსოვრებს ენის არჩევანს, რათა ენა გვერდებს შორის შენარჩუნდეს.', en: 'Remembers your selected language across pages.', ru: 'Сохраняют выбранный язык между страницами.' },
  'cookies.category.analytics': { ka: 'ანალიტიკა', en: 'Analytics', ru: 'Аналитика' },
  'cookies.category.analytics.description': { ka: 'Google Analytics 4 ზომავს საიტის გამოყენებასა და მუშაობას. ჩაიტვირთება მხოლოდ ამ კატეგორიაზე თანხმობის შემდეგ.', en: 'Google Analytics 4 measures site usage and performance. It loads only after consent to this category.', ru: 'Google Analytics 4 измеряет использование и работу сайта. Сервис загружается только после согласия на эту категорию.' },
  'cookies.category.marketing': { ka: 'მარკეტინგი', en: 'Marketing', ru: 'Маркетинг' },
  'cookies.category.marketing.description': { ka: 'Meta Pixel გამოიყენება სარეკლამო კამპანიების შეფასებისა და კონტაქტის ქმედებების აღრიცხვისთვის. ჩაიტვირთება მხოლოდ ამ კატეგორიაზე თანხმობის შემდეგ.', en: 'Meta Pixel measures advertising campaigns and contact actions. It loads only after consent to this category.', ru: 'Meta Pixel оценивает рекламные кампании и учитывает действия для связи. Пиксель загружается только после согласия на эту категорию.' },
  'cookies.acceptAll': { ka: 'ყველას მიღება', en: 'Accept all', ru: 'Принять все' },
  'cookies.rejectOptional': { ka: 'არასავალდებულოს უარყოფა', en: 'Reject optional', ru: 'Отклонить необязательные' },
  'cookies.customize': { ka: 'პარამეტრების არჩევა', en: 'Customize settings', ru: 'Настроить' },
  'cookies.save': { ka: 'ჩემი არჩევანის შენახვა', en: 'Save my choices', ru: 'Сохранить выбор' },
  'cookies.close': { ka: 'დახურვა', en: 'Close preferences', ru: 'Закрыть настройки' },
  'cookies.policyLink': { ka: 'ქუქი-ფაილების პოლიტიკა', en: 'Cookie policy', ru: 'Политика cookies' },
  'cookies.storageError': { ka: 'არჩევანის ბრაუზერში შენახვა ვერ მოხერხდა. სცადეთ ხელახლა; არასავალდებულო კატეგორიები ჩართული არ იქნება.', en: 'Your choice could not be saved in browser storage. Please try again; optional categories will remain inactive.', ru: 'Не удалось сохранить выбор в браузере. Попробуйте ещё раз; необязательные категории останутся выключенными.' },
  'sitePage.privacy.section1.title': { ka: 'რა მონაცემები გამოიყენება', en: 'Information used', ru: 'Какие данные используются' },
  'sitePage.privacy.section1.body': { ka: 'რეგისტრაციისას ითხოვება სახელი, გვარი და ელფოსტა; შესვლისა და ანგარიშის დადასტურებისთვის გამოიყენება ანგარიშის მონაცემები და შენ მიერ მოწოდებული კოდი.', en: 'Registration requests your name, surname, and email. Account details and the code you provide are used for sign-in and verification.', ru: 'При регистрации запрашиваются имя, фамилия и электронная почта. Данные аккаунта и введённый код используются для входа и подтверждения.' },
  'sitePage.privacy.section2.title': { ka: 'როგორ გამოიყენება', en: 'How information is used', ru: 'Как используются данные' },
  'sitePage.privacy.section2.body': { ka: 'ინფორმაცია საჭიროა ანგარიშის შესაქმნელად, დასადასტურებლად და მოთხოვნილი ფუნქციების უზრუნველსაყოფად. ენის არჩევანი ინახება შენს ბრაუზერში.', en: 'Information is used to create and verify your account and provide requested features. Your language choice is stored in your browser.', ru: 'Данные используются для создания и подтверждения аккаунта и предоставления функций сервиса. Выбранный язык хранится в браузере.' },
  'sitePage.privacy.section3.title': { ka: 'შეკითხვები მონაცემებზე', en: 'Questions about your data', ru: 'Вопросы о данных' },
  'sitePage.privacy.section3.body': { ka: 'თუ გსურს მონაცემებთან დაკავშირებული შეკითხვის დასმა, გამოიყენე საკონტაქტო გვერდზე მითითებული ელფოსტა.', en: 'If you have a question about your information, use the email listed on the contact page.', ru: 'Если у вас есть вопрос о данных, используйте адрес электронной почты на странице контактов.' },

  // ═══ Home ═══
  'home.title': { ka: 'იპოვე ადგილი შენი მომავლისთვის', en: 'Find a place for your future', ru: 'Найдите место для вашего будущего' },
  'home.subtitle': { ka: 'იპოვე ბინა, სახლი ან მიწა და დაუკავშირდი მფლობელს პირდაპირ ტელეფონით.', en: 'Find an apartment, house or land and call the owner directly.', ru: 'Найдите квартиру, дом или участок и позвоните владельцу напрямую.' },
  'home.heroEyebrow': { ka: 'საიმედო ბაზარი საქართველოში', en: 'Trusted property marketplace in Georgia', ru: 'Надёжная площадка недвижимости в Грузии' },
  'home.citiesKicker': { ka: 'პოპულარული მიმართულებები', en: 'Popular destinations', ru: 'Популярные направления' },
  'home.citiesTitle': { ka: 'იპოვე ნივთი შენს ქალაქში', en: 'Find property in your city', ru: 'Найдите недвижимость в вашем городе' },
  'home.marketKicker': { ka: 'Domio-ს ბაზრის სტატისტიკა', en: 'Domio market snapshot', ru: 'Обзор рынка Domio' },
  'home.marketTitle': { ka: 'რჩეულობა, რომელიც რეალურ ბაზარზეა', en: 'A live view of Georgia’s property market', ru: 'Актуальная картина рынка недвижимости' },
  'home.marketText': { ka: 'იხილე აქტიური განცხადებები, ისარგებლე ქალაქების და ტიპების ფილტრებით და იპოვე შენთვის შესაბამისი არჩევანი.', en: 'Explore active listings and use city and property filters to find the option that fits you.', ru: 'Просматривайте активные объявления и используйте фильтры по городам и типам недвижимости.' },
  'home.marketAction': { ka: 'გათვალიერება', en: 'Explore the market', ru: 'Смотреть рынок' },
  'home.trust.title': { ka: 'საიმედო უძრავი ქონების მომსახურება', en: 'Trusted real estate service', ru: 'Надёжный сервис недвижимости' },
  'home.trust.verified': { ka: 'გადამოწმებული აგენტები', en: 'Verified agents', ru: 'Проверенные агенты' },
  'home.trust.verifiedText': { ka: 'საქმიანი პარტნიორები და გამჭვირვალე პროცესი.', en: 'Professional partners with a transparent process.', ru: 'Профессиональные партнёры и прозрачный процесс.' },
  'home.trust.direct': { ka: 'პირდაპირი კავშირი', en: 'Direct contact', ru: 'Прямой контакт' },
  'home.trust.directText': { ka: 'დარეკეთ მფლობელს ან აგენტზე განცხადებიდანვე.', en: 'Call the owner or agent directly from a listing.', ru: 'Позвоните владельцу или агенту прямо из объявления.' },
  'home.trust.support': { ka: '24/7 დახმარება', en: 'Always available support', ru: 'Поддержка всегда доступна' },
  'home.trust.supportText': { ka: 'კითხვებისთვის ჩვენი მხარდაჭერის გუნდი მზადაა.', en: 'Our support team is ready to help with every question.', ru: 'Команда поддержки готова ответить на ваши вопросы.' },
  'home.buy': { ka: 'ყიდვა', en: 'Buy', ru: 'Купить' },
  'home.rent': { ka: 'ქირავნება', en: 'Rent', ru: 'Аренда' },
  'home.dealType': { ka: 'გარიგების ტიპი', en: 'Deal type', ru: 'Тип сделки' },
  'home.location': { ka: 'მდებარეობა', en: 'Location', ru: 'Расположение' },
  'home.locationPlaceholder': { ka: 'ქალაქი, უბანი', en: 'City or district', ru: 'Город или район' },
  'home.property': { ka: 'ქონების ტიპი', en: 'Property type', ru: 'Тип недвижимости' },
  'home.apartment': { ka: 'ბინა', en: 'Apartment', ru: 'Квартира' },
  'home.house': { ka: 'სახლი', en: 'House', ru: 'Дом' },
  'home.commercial': { ka: 'კომერციული', en: 'Commercial', ru: 'Коммерческая' },
  'home.land': { ka: 'მიწა', en: 'Land', ru: 'Участок' },
  'home.search': { ka: 'ძიება', en: 'Search', ru: 'Поиск' },
  'home.stats.listings': { ka: 'აქტიური განცხადება', en: 'Active listings', ru: 'Активных объявлений' },
  'home.stats.cities': { ka: 'ქალაქი', en: 'Cities', ru: 'Городов' },
  'home.stats.agents': { ka: 'აგენტი', en: 'Agents', ru: 'Агентов' },
  'home.explore': { ka: 'აღმოაჩინე', en: 'Explore', ru: 'Обзор' },
  'home.categoriesTitle': { ka: 'რას ეძებ?', en: 'What are you looking for?', ru: 'Что вы ищете?' },
  'home.category.apartment': { ka: 'ბინები', en: 'Apartments', ru: 'Квартиры' },
  'home.category.house': { ka: 'სახლები', en: 'Houses', ru: 'Дома' },
  'home.category.commercial': { ka: 'კომერციული სივრცე', en: 'Commercial', ru: 'Коммерческая' },
  'home.category.land': { ka: 'მიწის ნაკვეთები', en: 'Land plots', ru: 'Участки' },
  'home.listings': { ka: 'განცხადება', en: 'listings', ru: 'объявлений' },
  'home.recommended': { ka: 'დასახელებული', en: 'Recommended', ru: 'Рекомендуемое' },
  'home.featuredTitle': { ka: 'რჩეული განცხადებები', en: 'Featured properties', ru: 'Избранные объявления' },
  'home.vipTitle': { ka: 'VIP განცხადებები', en: 'VIP listings', ru: 'VIP-объявления' },
  'home.vipSubtitle': { ka: 'განთავსება VIP პაკეტის მიხედვით — Diamond პირველია, Platinum კი VIP სიას ასრულებს.', en: 'Placed by VIP package: Diamond leads and Platinum closes the VIP list.', ru: 'Размещение по VIP-пакету: Diamond первым, Platinum завершает VIP-список.' },
  'home.viewAll': { ka: 'ყველას ნახვა', en: 'View all', ru: 'Смотреть все' },
  'home.viewListing': { ka: 'განცხადების ნახვა', en: 'View listing', ru: 'Посмотреть объявление' },
  'home.rooms': { ka: 'ოთახი', en: 'rooms', ru: 'комн.' },
  'home.floor': { ka: 'სართ.', en: 'floor', ru: 'эт.' },
  'home.call': { ka: 'დარეკვა', en: 'Call', ru: 'Позвонить' },
  'home.noPhone': { ka: 'ნომერი არ არის მითითებული', en: 'No phone provided', ru: 'Номер не указан' },
  'home.loadError': { ka: 'განცხადებების ჩატვირთვა ვერ მოხერხდა', en: 'Couldn’t load listings', ru: 'Не удалось загрузить объявления' },
  'home.retry': { ka: 'ხელახლა ცდა', en: 'Try again', ru: 'Повторить' },
  'home.how.title': { ka: 'როგორ მუშაობს', en: 'How it works', ru: 'Как это работает' },
  'home.how.1.title': { ka: 'მოძებნე', en: 'Search', ru: 'Найдите' },
  'home.how.1.text': { ka: 'აირჩიე ქალაქი, უბანი და ტიპი', en: 'Pick a city, district and type', ru: 'Выберите город, район и тип' },
  'home.how.2.title': { ka: 'დაათვალიერე', en: 'Browse', ru: 'Посмотрите' },
  'home.how.2.text': { ka: 'ნახე ფოტოები, ფასი და დეტალები', en: 'See photos, price and details', ru: 'Фото, цена и подробности' },
  'home.how.3.title': { ka: 'დარეკე', en: 'Call', ru: 'Позвоните' },
  'home.how.3.text': { ka: 'დაუკავშირდი მფლობელს ან აგენტს პირდაპირ ტელეფონით', en: 'Contact the owner or agent directly by phone', ru: 'Свяжитесь с владельцем или агентом по телефону' },
  'home.panel': { ka: 'პანელზე გადასვლა', en: 'Go to dashboard', ru: 'Перейти в панель' },
  'home.agent.title': { ka: 'გინდა განცხადების განთავსება?', en: 'Want to list a property?', ru: 'Хотите разместить объявление?' },
  'home.agent.text': { ka: 'განცხადებებს ვერიფიცირებული აგენტები ათავსებენ. დაგვირეკე და დაგეხმარებით.', en: 'Listings are posted by verified agents. Call us and we’ll help.', ru: 'Объявления публикуют проверенные агенты. Позвоните нам, и мы поможем.' },
  'home.ctaTitle': { ka: 'დაამატე შენი პირველი განცხადება', en: 'Add your first property listing', ru: 'Добавьте своё первое объявление' },
  'home.noListings': { ka: 'განცხადებები მალე დაემატება', en: 'Listings are coming soon', ru: 'Объявления скоро появятся' },
  'home.noListingsText': { ka: 'ახალი განცხადებები მალე გამოჩნდება აქ.', en: 'New listings will appear here soon.', ru: 'Новые объявления скоро появятся здесь.' },

  'steps.account': { ka: '1 ანგარიში', en: '1 Account', ru: '1 Аккаунт' },
  'steps.verification': { ka: '2 დადასტურება', en: '2 Verification', ru: '2 Подтверждение' },
  'login.title': { ka: 'კეთილი დაბრუნება', en: 'Welcome back', ru: 'С возвращением' },
  'login.subtitle': { ka: 'შედით თქვენს ანგარიშში გასაგრძელებლად.', en: 'Log in to your account to continue.', ru: 'Войдите в аккаунт, чтобы продолжить.' },
  'login.identifier': { ka: 'ელფოსტა ან ტელეფონი', en: 'Email or phone', ru: 'Электронная почта или телефон' },
  'login.identifierPlaceholder': { ka: 'name@mail.com ან +995...', en: 'name@mail.com or +995...', ru: 'name@mail.com или +995...' },
  'login.identifierRequired': { ka: 'შეიყვანეთ ელფოსტა ან ტელეფონის ნომერი', en: 'Enter your email or phone number', ru: 'Введите электронную почту или номер телефона' },
  'login.identifierMissing': { ka: 'მითითებული ელფოსტა ან ტელეფონის ნომერი ვერ მოიძებნა.', en: 'The email or phone number was not found.', ru: 'Электронная почта или номер телефона не найдены.' },
  'login.passwordRequired': { ka: 'შეიყვანეთ პაროლი', en: 'Enter your password', ru: 'Введите пароль' },
  'login.submit': { ka: 'შესვლა', en: 'Log in', ru: 'Войти' },
  'login.checking': { ka: 'მოწმდება...', en: 'Checking...', ru: 'Проверка...' },
  'login.socialLabel': { ka: 'სოციალური შესვლა', en: 'Social sign-in', ru: 'Вход через соцсети' },
  'login.noAccount': { ka: 'ჯერ არ გაქვთ ანგარიში?', en: "Don't have an account yet?", ru: 'Ещё нет аккаунта?' },
  'social.or': { ka: 'ან', en: 'or', ru: 'или' },
  'social.facebook': { ka: 'Facebook-ით შესვლა', en: 'Continue with Facebook', ru: 'Войти через Facebook' },
  'social.comingSoon': { ka: 'მალე', en: 'Coming soon', ru: 'Скоро' },
  'register.title': { ka: 'შექმენით ანგარიში', en: 'Create an account', ru: 'Создайте аккаунт' },
  'register.subtitle': { ka: 'შექმენით ანგარიში და დაათვალიერეთ განცხადებები.', en: 'Create an account and browse listings.', ru: 'Создайте аккаунт и просматривайте объявления.' },
  'register.firstName': { ka: 'სახელი', en: 'First name', ru: 'Имя' },
  'register.firstNameRequired': { ka: 'შეიყვანეთ სახელი', en: 'Enter your first name', ru: 'Введите имя' },
  'register.lastName': { ka: 'გვარი', en: 'Last name', ru: 'Фамилия' },
  'register.lastNameRequired': { ka: 'შეიყვანეთ გვარი', en: 'Enter your last name', ru: 'Введите фамилию' },
  'register.email': { ka: 'ელფოსტა', en: 'Email', ru: 'Электронная почта' },
  'register.emailInvalid': { ka: 'შეიყვანეთ სწორი ელფოსტა', en: 'Enter a valid email address', ru: 'Введите корректный адрес электронной почты' },
  'register.password': { ka: 'პაროლი', en: 'Password', ru: 'Пароль' },
  'register.passwordHint': { ka: 'პაროლი უნდა შეიცავდეს 12+ სიმბოლოს, დიდ და პატარა ასოს, ციფრს და სპეციალურ სიმბოლოს', en: 'Use at least 12 characters, including uppercase and lowercase letters, a number, and a special character.', ru: 'Используйте не менее 12 символов, включая заглавную и строчную буквы, цифру и специальный символ.' },
  'register.terms': { ka: 'ვეთანხმები', en: 'I agree to the', ru: 'Я принимаю' },
  'register.termsLink': { ka: 'წესებსა და პირობებს', en: 'terms and conditions', ru: 'условия использования' },
  'register.termsRequired': { ka: 'გასაგრძელებლად დაეთანხმეთ წესებს', en: 'Accept the terms to continue', ru: 'Примите условия, чтобы продолжить' },
  'register.continue': { ka: 'გაგრძელება', en: 'Continue', ru: 'Продолжить' },
  'register.sending': { ka: 'იგზავნება...', en: 'Sending...', ru: 'Отправка...' },
  'register.haveAccount': { ka: 'უკვე გაქვთ ანგარიში?', en: 'Already have an account?', ru: 'Уже есть аккаунт?' },
  'password.strength0': { ka: 'ძალიან სუსტი პაროლი', en: 'Very weak password', ru: 'Очень слабый пароль' },
  'password.strength1': { ka: 'სუსტი პაროლი', en: 'Weak password', ru: 'Слабый пароль' },
  'password.strength2': { ka: 'საშუალო პაროლი', en: 'Fair password', ru: 'Пароль средней надёжности' },
  'password.strength3': { ka: 'კარგი პაროლი', en: 'Good password', ru: 'Хороший пароль' },
  'password.strength4': { ka: 'ძალიან კარგი პაროლი', en: 'Very good password', ru: 'Очень хороший пароль' },
  'password.strength5': { ka: 'ძალიან ძლიერი პაროლი', en: 'Strong password', ru: 'Надёжный пароль' },
  'password.show': { ka: 'ჩვენება', en: 'Show', ru: 'Показать' },
  'password.hide': { ka: 'დამალვა', en: 'Hide', ru: 'Скрыть' },
  'verify.title': { ka: 'შეიყვანეთ კოდი', en: 'Enter the code', ru: 'Введите код' },
  'verify.codeSent': { ka: '6-ციფრიანი კოდი გამოგიგზავნეთ მისამართზე', en: 'We sent a 6-digit code to', ru: 'Мы отправили 6-значный код на адрес' },
  'verify.codeLabel': { ka: 'დადასტურების კოდი', en: 'Verification code', ru: 'Код подтверждения' },
  'verify.digit': { ka: 'ციფრი', en: 'Digit', ru: 'Цифра' },
  'verify.success': { ka: 'ანგარიში დადასტურდა!', en: 'Account verified!', ru: 'Аккаунт подтверждён!' },
  'verify.confirm': { ka: 'დადასტურება', en: 'Verify', ru: 'Подтвердить' },
  'verify.checking': { ka: 'მოწმდება...', en: 'Verifying...', ru: 'Проверка...' },
  'verify.resendPrefix': { ka: 'კოდის ხელახლა გაგზავნა შესაძლებელია', en: 'You can resend the code in', ru: 'Повторно отправить код можно через' },
  'verify.resendSuffix': { ka: '-ში', en: '', ru: '' },
  'verify.resend': { ka: 'გავაგზავნოთ კოდი ხელახლა', en: 'Resend code', ru: 'Отправить код повторно' },
  'verify.changeEmail': { ka: 'ელფოსტის შეცვლა', en: 'Change email', ru: 'Изменить электронную почту' },
  'account.title': { ka: 'ანგარიში', en: 'Account', ru: 'Аккаунт' },
  'account.signedIn': { ka: 'სისტემაში შესული ხართ.', en: 'You are signed in.', ru: 'Вы вошли в систему.' },
  'account.loading': { ka: 'ანგარიშის მონაცემები იტვირთება...', en: 'Loading account details...', ru: 'Загрузка данных аккаунта...' },
  'account.name': { ka: 'სახელი', en: 'Name', ru: 'Имя' },
  'account.email': { ka: 'ელფოსტა', en: 'Email', ru: 'Электронная почта' },
  'account.role': { ka: 'როლი', en: 'Role', ru: 'Роль' },
  'account.defaultUser': { ka: 'მომხმარებელი', en: 'User', ru: 'Пользователь' },
  'account.profile': { ka: 'პროფილი', en: 'Profile', ru: 'Профиль' },
  'account.workspace': { ka: 'სამუშაო სივრცე', en: 'Workspace', ru: 'Рабочее пространство' },
  'account.workspaceText': { ka: 'მართე შენი ანგარიშის შესაბამისი ფუნქციები ერთ ადგილზე.', en: 'Manage the tools for your account role in one place.', ru: 'Управляйте функциями своей роли в одном месте.' },
  'account.openWorkspace': { ka: 'სამუშაო სივრცის გახსნა', en: 'Open workspace', ru: 'Открыть рабочее пространство' },
  'account.admin': { ka: 'ადმინისტრატორი', en: 'Administrator', ru: 'Администратор' },
  'account.seller': { ka: 'გამყიდველი', en: 'Seller', ru: 'Продавец' },
  'account.agent': { ka: 'აგენტი', en: 'Agent', ru: 'Агент' },
  'account.support': { ka: 'მხარდაჭერა', en: 'Support', ru: 'Поддержка' },
  'account.refresh': { ka: 'სესიის განახლება', en: 'Refresh session', ru: 'Обновить сессию' },
  'account.refreshing': { ka: 'ახლდება...', en: 'Refreshing...', ru: 'Обновление...' },
  'account.logout': { ka: 'სისტემიდან გასვლა', en: 'Log out', ru: 'Выйти' },
  'account.loggingOut': { ka: 'გამოსვლა...', en: 'Logging out...', ru: 'Выход...' },
  'account.login': { ka: 'შესვლა', en: 'Log in', ru: 'Войти' },
  'errors.network': { ka: 'სერვერთან კავშირი ვერ მოხერხდა. სცადეთ მოგვიანებით.', en: 'Could not connect to the server. Please try again later.', ru: 'Не удалось подключиться к серверу. Попробуйте позже.' },
  'errors.emailExists': { ka: 'ამ ელფოსტით ანგარიში უკვე არსებობს.', en: 'An account with this email already exists.', ru: 'Аккаунт с таким адресом электронной почты уже существует.' },
  'errors.login': { ka: 'შესვლა ვერ მოხერხდა. გადაამოწმეთ მონაცემები და სცადეთ ხელახლა.', en: 'Could not log in. Check your details and try again.', ru: 'Не удалось войти. Проверьте данные и попробуйте снова.' },
  'errors.loginInvalid': { ka: 'ელფოსტა ან პაროლი არასწორია.', en: 'The email or password is incorrect.', ru: 'Неверный адрес электронной почты или пароль.' },
  'errors.identifierMissing': { ka: 'მითითებული ელფოსტა ან ტელეფონის ნომერი ვერ მოიძებნა.', en: 'The email or phone number was not found.', ru: 'Электронная почта или номер телефона не найдены.' },
  'errors.register': { ka: 'რეგისტრაცია ვერ მოხერხდა. შეამოწმეთ მონაცემები.', en: 'Registration failed. Check your details and try again.', ru: 'Не удалось зарегистрироваться. Проверьте данные и попробуйте снова.' },
  'errors.googleLogin': { ka: 'Google-ით შესვლა ვერ მოხერხდა. სცადეთ ხელახლა.', en: 'Google sign-in failed. Please try again.', ru: 'Не удалось войти через Google. Попробуйте снова.' },
  'errors.googleRegister': { ka: 'Google-ით რეგისტრაცია ვერ მოხერხდა. სცადეთ ხელახლა.', en: 'Google sign-up failed. Please try again.', ru: 'Не удалось зарегистрироваться через Google. Попробуйте снова.' },
  'errors.googleToken': { ka: 'Google-იდან ვერ მივიღეთ ავტორიზაციის token.', en: 'Could not get an authentication token from Google.', ru: 'Не удалось получить токен авторизации от Google.' },
  'errors.codeInvalid': { ka: 'კოდი არასწორია. შეამოწმეთ და სცადეთ ხელახლა.', en: 'The code is incorrect. Check it and try again.', ru: 'Неверный код. Проверьте его и попробуйте снова.' },
  'errors.verifiedLogin': { ka: 'ელფოსტა დადასტურდა, მაგრამ ავტომატურად შესვლა ვერ მოხერხდა. გთხოვთ, შეხვიდეთ ანგარიშში.', en: 'Your email was verified, but automatic sign-in failed. Please log in.', ru: 'Электронная почта подтверждена, но автоматический вход не выполнен. Войдите в аккаунт.' },
  'errors.codeSend': { ka: 'კოდის გაგზავნა ვერ მოხერხდა.', en: 'Could not send the code.', ru: 'Не удалось отправить код.' },
  'errors.registrationFailed': { ka: 'რეგისტრაცია ვერ მოხერხდა. სცადეთ ხელახლა.', en: 'Registration failed. Please try again.', ru: 'Не удалось зарегистрироваться. Попробуйте снова.' },
  'errors.sessionExpired': { ka: 'სესია დასრულდა. გთხოვთ, ხელახლა შეხვიდეთ ანგარიშში.', en: 'Your session has expired. Please log in again.', ru: 'Срок действия сессии истёк. Войдите снова.' },
  'errors.accountLoad': { ka: 'ანგარიშის მონაცემების ჩატვირთვა ვერ მოხერხდა.', en: 'Could not load account details.', ru: 'Не удалось загрузить данные аккаунта.' },
  'errors.logout': { ka: 'სისტემიდან გასვლა ვერ მოხერხდა. სცადეთ ხელახლა.', en: 'Could not log out. Please try again.', ru: 'Не удалось выйти. Попробуйте снова.' },
  'errors.googleClient': { ka: 'Google OAuth Client ID კონფიგურირებული არ არის.', en: 'Google OAuth Client ID is not configured.', ru: 'Google OAuth Client ID не настроен.' },
  'errors.googleLoad': { ka: 'Google ღილაკის ჩატვირთვა ვერ მოხერხდა. სცადეთ გვერდის განახლება.', en: 'Could not load the Google button. Try refreshing the page.', ru: 'Не удалось загрузить кнопку Google. Обновите страницу.' },
  'google.loading': { ka: 'Google ღილაკი იტვირთება...', en: 'Loading Google button...', ru: 'Загрузка кнопки Google...' }

  , 'common.close': { ka: 'დახურვა', en: 'Close', ru: 'Закрыть' }
  , 'common.optional': { ka: 'არასავალდებულო', en: 'Optional', ru: 'Необязательно' }
  , 'common.notSpecified': { ka: 'არ არის მითითებული', en: 'Not specified', ru: 'Не указано' }
  , 'common.save': { ka: 'შენახვა', en: 'Save', ru: 'Сохранить' }
  , 'common.cancel': { ka: 'გაუქმება', en: 'Cancel', ru: 'Отмена' }
  , 'common.previous': { ka: 'წინა', en: 'Previous', ru: 'Назад' }
  , 'common.next': { ka: 'შემდეგი', en: 'Next', ru: 'Далее' }
  , 'common.retry': { ka: 'ხელახლა ცდა', en: 'Retry', ru: 'Повторить' }
  , 'common.pageOf': { ka: '{page} / {total} გვერდი', en: 'Page {page} of {total}', ru: 'Страница {page} из {total}' }
  , 'common.rangeOf': { ka: '{start}–{end} / {total}', en: '{start}–{end} of {total}', ru: '{start}–{end} из {total}' }
  , 'brand.tagline': { ka: 'იპოვე შენი ადგილი', en: 'Find Your Place', ru: 'Найди своё место' }
  , 'common.loading': { ka: 'იტვირთება…', en: 'Loading…', ru: 'Загрузка…' }
  , 'common.account': { ka: 'ანგარიში', en: 'Account', ru: 'Аккаунт' }
  , 'common.email': { ka: 'ელფოსტა', en: 'Email', ru: 'Эл. почта' }
  , 'common.role': { ka: 'როლი', en: 'Role', ru: 'Роль' }
  , 'common.status': { ka: 'სტატუსი', en: 'Status', ru: 'Статус' }
  , 'common.edit': { ka: 'რედაქტირება', en: 'Edit', ru: 'Изменить' }
  , 'common.delete': { ka: 'წაშლა', en: 'Delete', ru: 'Удалить' }
  , 'common.remove': { ka: 'მოშორება', en: 'Remove', ru: 'Убрать' }
  , 'common.search': { ka: 'ძიება', en: 'Search', ru: 'Поиск' }
  , 'common.all': { ka: 'ყველა', en: 'All', ru: 'Все' }
  , 'status.draft': { ka: 'ჩანახატი', en: 'Draft', ru: 'Черновик' }
  , 'status.pending': { ka: 'მოლოდინში', en: 'Pending', ru: 'Ожидает' }
  , 'status.active': { ka: 'აქტიური', en: 'Active', ru: 'Активно' }
  , 'status.reserved': { ka: 'დაჯავშნილი', en: 'Reserved', ru: 'Зарезервировано' }
  , 'status.sold': { ka: 'გაყიდული', en: 'Sold', ru: 'Продано' }
  , 'status.rented': { ka: 'გაქირავებული', en: 'Rented', ru: 'Сдано в аренду' }
  , 'status.expired': { ka: 'ვადაგასული', en: 'Expired', ru: 'Истекло' }
  , 'status.rejected': { ka: 'უარყოფილი', en: 'Rejected', ru: 'Отклонено' }
  , 'status.archived': { ka: 'დეაქტივირებული', en: 'Archived', ru: 'Деактивировано' }
  , 'condition.newBuild': { ka: 'ახალი აშენებული', en: 'New build', ru: 'Новостройка' }
  , 'condition.oldBuild': { ka: 'ძველი აშენებული', en: 'Older build', ru: 'Старый фонд' }
  , 'vip.basic': { ka: 'საბაზისო', en: 'Basic', ru: 'Базовый' }
  , 'vip.bronze': { ka: 'ბრინჯაო', en: 'Bronze', ru: 'Бронзовый' }
  , 'vip.silver': { ka: 'ვერცხლი', en: 'Silver', ru: 'Серебряный' }
  , 'vip.gold': { ka: 'ოქრო', en: 'Gold', ru: 'Золотой' }
  , 'vip.platinum': { ka: 'პლატინა', en: 'Platinum', ru: 'Платиновый' }
  , 'vip.diamond': { ka: 'ბრილიანტი', en: 'Diamond', ru: 'Бриллиантовый' }

  , 'admin.nav': { ka: 'ადმინისტრირების მენიუ', en: 'Admin navigation', ru: 'Навигация администратора' }
  , 'admin.overview': { ka: 'მიმოხილვა', en: 'Overview', ru: 'Обзор' }
  , 'admin.users': { ka: 'მომხმარებლები', en: 'Users', ru: 'Пользователи' }
  , 'admin.listings': { ka: 'განცხადებები', en: 'Listings', ru: 'Объявления' }
  , 'admin.categories': { ka: 'კატეგორიები', en: 'Categories', ru: 'Категории' }
  , 'admin.vipMembers': { ka: 'VIP წევრები', en: 'VIP members', ru: 'VIP-участники' }
  , 'admin.supportInbox': { ka: 'მხარდაჭერის შეტყობინებები', en: 'Support messages', ru: 'Сообщения поддержки' }
  , 'admin.controlCenter': { ka: 'ადმინისტრირების ცენტრი', en: 'ADMIN CONTROL CENTER', ru: 'ЦЕНТР УПРАВЛЕНИЯ' }
  , 'admin.account': { ka: 'ანგარიშის გვერდი', en: 'Account', ru: 'Аккаунт' }
  , 'admin.totalUsers': { ka: 'სულ მომხმარებელი', en: 'Total users', ru: 'Всего пользователей' }
  , 'admin.active': { ka: 'აქტიური', en: 'Active', ru: 'Активные' }
  , 'admin.totalListings': { ka: 'სულ განცხადება', en: 'Total listings', ru: 'Всего объявлений' }
  , 'admin.pendingListings': { ka: 'მოლოდინში', en: 'Pending listings', ru: 'Ожидают проверки' }
  , 'admin.reviewRequired': { ka: 'საჭიროა განხილვა', en: 'Review required', ru: 'Требуется проверка' }
  , 'admin.orders': { ka: 'შეკვეთები', en: 'Orders', ru: 'Заказы' }
  , 'admin.pending': { ka: 'მოლოდინში', en: 'pending', ru: 'ожидают' }
  , 'admin.people': { ka: 'მომხმარებლები', en: 'PEOPLE', ru: 'ПОЛЬЗОВАТЕЛИ' }
  , 'admin.recentUsers': { ka: 'ბოლო მომხმარებლები', en: 'Recent users', ru: 'Новые пользователи' }
  , 'admin.viewAll': { ka: 'ყველას ნახვა', en: 'View all', ru: 'Посмотреть все' }
  , 'admin.basic': { ka: 'საბაზისო', en: 'Basic', ru: 'Базовый' }
  , 'admin.inactive': { ka: 'არააქტიური', en: 'Inactive', ru: 'Неактивные' }
  , 'admin.catalog': { ka: 'კატალოგი', en: 'CATALOG', ru: 'КАТАЛОГ' }
  , 'admin.propertyCategories': { ka: 'ქონების კატეგორიები', en: 'Property categories', ru: 'Категории недвижимости' }
  , 'admin.marketplace': { ka: 'განცხადებები', en: 'MARKETPLACE', ru: 'ОБЪЯВЛЕНИЯ' }
  , 'admin.activeListings': { ka: 'აქტიური განცხადებები', en: 'Active listings', ru: 'Активные объявления' }
  , 'admin.noUsers': { ka: 'მომხმარებლები ვერ მოიძებნა.', en: 'No users found.', ru: 'Пользователи не найдены.' }
  , 'admin.noPhone': { ka: 'ტელეფონი მითითებული არ არის', en: 'No phone', ru: 'Телефон не указан' }
  , 'admin.ownerNotListed': { ka: 'მფლობელი მითითებული არ არის', en: 'Owner not listed', ru: 'Владелец не указан' }
  , 'admin.noActiveListings': { ka: 'აქტიური განცხადებები არ არის.', en: 'No active listings found.', ru: 'Нет активных объявлений.' }
  , 'admin.noMatchingUsers': { ka: 'ფილტრებით მომხმარებლები ვერ მოიძებნა.', en: 'No users match these filters.', ru: 'По этим фильтрам пользователи не найдены.' }
  , 'admin.userManagement': { ka: 'მომხმარებლების მართვა', en: 'User management', ru: 'Управление пользователями' }
  , 'admin.createUser': { ka: 'მომხმარებლის შექმნა', en: 'Create user', ru: 'Создать пользователя' }
  , 'admin.closeForm': { ka: 'ფორმის დახურვა', en: 'Close form', ru: 'Закрыть форму' }
  , 'admin.accountType': { ka: 'ანგარიშის ტიპი', en: 'Account type', ru: 'Тип аккаунта' }
  , 'admin.adminRole': { ka: 'ადმინისტრატორი', en: 'Admin', ru: 'Администратор' }
  , 'admin.agentRole': { ka: 'აგენტი', en: 'Agent', ru: 'Агент' }
  , 'admin.supportRole': { ka: 'მხარდაჭერა', en: 'Support', ru: 'Поддержка' }
  , 'admin.staffSupport': { ka: 'თანამშრომელი (მხარდაჭერა)', en: 'Staff (Support)', ru: 'Сотрудник (поддержка)' }
  , 'admin.firstName': { ka: 'სახელი', en: 'First name', ru: 'Имя' }
  , 'admin.lastName': { ka: 'გვარი', en: 'Last name', ru: 'Фамилия' }
  , 'admin.phone': { ka: 'ტელეფონი', en: 'Phone', ru: 'Телефон' }
  , 'admin.password': { ka: 'პაროლი', en: 'Password', ru: 'Пароль' }
  , 'admin.passwordRule': { ka: 'მინიმუმ 12 სიმბოლო: პატარა და დიდი ასო, ციფრი და სიმბოლო', en: '12+ characters with lowercase, uppercase, number, and symbol', ru: 'От 12 символов: строчная и заглавная буквы, цифра и символ' }
  , 'admin.creating': { ka: 'იქმნება…', en: 'Creating…', ru: 'Создание…' }
  , 'admin.createAccount': { ka: 'ანგარიშის შექმნა', en: 'Create account', ru: 'Создать аккаунт' }
  , 'admin.searchUsers': { ka: 'მომხმარებლების ძიება', en: 'Search users', ru: 'Поиск пользователей' }
  , 'admin.searchIdentity': { ka: 'სახელი, ელფოსტა ან ტელეფონი', en: 'Name, email, or phone', ru: 'Имя, почта или телефон' }
  , 'admin.roleFilter': { ka: 'როლი', en: 'Role', ru: 'Роль' }
  , 'admin.allRoles': { ka: 'ყველა როლი', en: 'All roles', ru: 'Все роли' }
  , 'admin.accountStatus': { ka: 'ანგარიშის სტატუსი', en: 'Account status', ru: 'Статус аккаунта' }
  , 'admin.allAccounts': { ka: 'ყველა ანგარიში', en: 'All accounts', ru: 'Все аккаунты' }
  , 'admin.verification': { ka: 'დადასტურება', en: 'Verification', ru: 'Подтверждение' }
  , 'admin.allVerification': { ka: 'ყველა', en: 'All', ru: 'Все' }
  , 'admin.verified': { ka: 'დადასტურებული', en: 'Verified', ru: 'Подтверждённые' }
  , 'admin.unverified': { ka: 'დაუდასტურებელი', en: 'Unverified', ru: 'Не подтверждённые' }
  , 'admin.vipDuration': { ka: 'VIP-ის ხანგრძლივობა (დღე)', en: 'VIP duration (days)', ru: 'Срок VIP (дни)' }
  , 'admin.vipDurationNote': { ka: 'ფასიანი დონე ამ ვადით გაიცემა. საბაზისო დონე წევრობას ხსნის.', en: 'Paid tiers use this duration. Selecting Basic removes VIP membership.', ru: 'Платный уровень действует этот срок. Базовый уровень отменяет членство.' }
  , 'admin.vipLevel': { ka: 'VIP დონე', en: 'VIP level', ru: 'Уровень VIP' }
  , 'admin.role': { ka: 'როლი', en: 'Role', ru: 'Роль' }
  , 'admin.listingManagement': { ka: 'განცხადებების მართვა', en: 'Listing management', ru: 'Управление объявлениями' }
  , 'admin.addListing': { ka: 'განცხადების დამატება', en: 'Add listing', ru: 'Добавить объявление' }
  , 'admin.editListing': { ka: 'განცხადების რედაქტირება', en: 'EDIT LISTING', ru: 'ИЗМЕНИТЬ ОБЪЯВЛЕНИЕ' }
  , 'admin.newListing': { ka: 'ახალი განცხადება', en: 'NEW LISTING', ru: 'НОВОЕ ОБЪЯВЛЕНИЕ' }
  , 'admin.listingDetails': { ka: 'განცხადების დეტალები', en: 'Listing details', ru: 'Данные объявления' }
  , 'admin.listingBasicsHint': { ka: 'სათაური, გარიგება, ფასი და ქონების ტიპი', en: 'Title, deal, price, and property type', ru: 'Заголовок, сделка, цена и тип недвижимости' }
  , 'admin.propertyDetailsSection': { ka: 'ქონების მახასიათებლები', en: 'Property details', ru: 'Характеристики недвижимости' }
  , 'admin.propertyDetailsHint': { ka: 'ველი იცვლება ქონების ტიპის მიხედვით', en: 'Fields adapt to the selected property type', ru: 'Поля зависят от типа недвижимости' }
  , 'admin.locationSection': { ka: 'მდებარეობა', en: 'Location', ru: 'Местоположение' }
  , 'admin.locationHint': { ka: 'ქალაქი, უბანი, მისამართი და კატეგორია', en: 'City, district, address, and category', ru: 'Город, район, адрес и категория' }
  , 'admin.createListing': { ka: 'განცხადების შექმნა', en: 'Create listing', ru: 'Создать объявление' }
  , 'admin.title': { ka: 'სათაური', en: 'Title', ru: 'Заголовок' }
  , 'admin.description': { ka: 'აღწერა', en: 'Description', ru: 'Описание' }
  , 'admin.dealType': { ka: 'გარიგების ტიპი', en: 'Deal type', ru: 'Тип сделки' }
  , 'admin.propertyType': { ka: 'ქონების ტიპი', en: 'Property type', ru: 'Тип недвижимости' }
  , 'admin.bathrooms': { ka: 'სააბაზანოები', en: 'Bathrooms', ru: 'Ванные комнаты' }
  , 'admin.yearBuilt': { ka: 'აშენების წელი', en: 'Year built', ru: 'Год постройки' }
  , 'admin.landArea': { ka: 'მიწის ფართობი მ²', en: 'Land area m²', ru: 'Площадь участка м²' }
  , 'admin.condition': { ka: 'მდგომარეობა', en: 'Condition', ru: 'Состояние' }
  , 'admin.optionalEnum': { ka: 'არასავალდებულო enum მნიშვნელობა', en: 'Optional enum value', ru: 'Необязательное значение enum' }
  , 'admin.status': { ka: 'სტატუსი', en: 'Status', ru: 'Статус' }
  , 'admin.price': { ka: 'ფასი', en: 'Price', ru: 'Цена' }
  , 'admin.currency': { ka: 'ვალუტა', en: 'Currency', ru: 'Валюта' }
  , 'admin.area': { ka: 'ფართობი (მ²)', en: 'Area (m²)', ru: 'Площадь (м²)' }
  , 'admin.rooms': { ka: 'ოთახები', en: 'Rooms', ru: 'Комнаты' }
  , 'admin.bedrooms': { ka: 'საძინებლები', en: 'Bedrooms', ru: 'Спальни' }
  , 'admin.floor': { ka: 'სართული', en: 'Floor', ru: 'Этаж' }
  , 'admin.totalFloors': { ka: 'სართულების რაოდენობა', en: 'Total floors', ru: 'Всего этажей' }
  , 'admin.pledge': { ka: 'გირაოს თანხა', en: 'Pledge amount', ru: 'Сумма залога' }
  , 'admin.deposit': { ka: 'დეპოზიტი', en: 'Deposit', ru: 'Депозит' }
  , 'admin.city': { ka: 'ქალაქი', en: 'City', ru: 'Город' }
  , 'admin.district': { ka: 'უბანი', en: 'District', ru: 'Район' }
  , 'admin.address': { ka: 'მისამართი', en: 'Address', ru: 'Адрес' }
  , 'admin.category': { ka: 'კატეგორია', en: 'Category', ru: 'Категория' }
  , 'admin.selectCategory': { ka: 'აირჩიეთ კატეგორია', en: 'Select category', ru: 'Выберите категорию' }
  , 'admin.manageCategories': { ka: 'კატეგორიების მართვა', en: 'Manage categories', ru: 'Управление категориями' }
  , 'admin.ownerId': { ka: 'მფლობელის ID', en: 'Owner ID', ru: 'ID владельца' }
  , 'admin.optionalAccountId': { ka: 'არასავალდებულო ანგარიშის ID', en: 'Optional account ID', ru: 'Необязательный ID аккаунта' }
  , 'admin.expiresAt': { ka: 'ვადა იწურება', en: 'Expires at', ru: 'Истекает' }
  , 'admin.promoted': { ka: 'VIP-ით დაწინაურებული (მხოლოდ Admin)', en: 'Promoted (admin only)', ru: 'Продвижение (только Admin)' }
  , 'admin.promotionEnds': { ka: 'VIP-ის ვადა', en: 'Promotion ends', ru: 'Продвижение до' }
  , 'admin.saveListing': { ka: 'განცხადების შენახვა', en: 'Save listing', ru: 'Сохранить объявление' }
  , 'admin.listingImages': { ka: 'განცხადების ფოტოები', en: 'Listing images', ru: 'Фотографии объявления' }
  , 'admin.mainImage': { ka: 'მთავარი ფოტო', en: 'Main image', ru: 'Главное фото' }
  , 'admin.image': { ka: 'ფოტო', en: 'Image', ru: 'Фото' }
  , 'admin.setMain': { ka: 'მთავრად დაყენება', en: 'Set main', ru: 'Сделать главным' }
  , 'admin.uploadImages': { ka: 'ფოტოების ატვირთვა', en: 'Upload images', ru: 'Загрузить фото' }
  , 'admin.selectImages': { ka: 'ფოტოების არჩევა', en: 'Choose images', ru: 'Выбрать фотографии' }
  , 'admin.imageRequirements': { ka: 'JPEG, PNG ან WebP · მაქს. 8 MB თითოეული · მაქს. 6 ფოტო', en: 'JPEG, PNG or WebP · 8 MB max each · 6 images max', ru: 'JPEG, PNG или WebP · до 8 МБ каждое · максимум 6 фото' }
  , 'admin.imageUploadHint': { ka: 'ფოტოები ბაზაში შეინახება განცხადების შექმნის შემდეგ', en: 'Images are saved to the listing in the database after creation', ru: 'Фото сохраняются в базе данных после создания объявления' }
  , 'admin.imagePreview': { ka: 'არჩეული ფოტოს გადახედვა', en: 'Selected image preview', ru: 'Предпросмотр выбранного фото' }
  , 'admin.errors.listingCreatedImageUpload': { ka: 'განცხადება შეიქმნა, მაგრამ ფოტოები ვერ აიტვირთა. ფორმა დარჩა გასახსნელი, ატვირთვა ხელახლა სცადეთ.', en: 'The listing was created, but its images were not uploaded. The editor remains open so you can retry.', ru: 'Объявление создано, но фото не загружены. Форма осталась открытой — повторите загрузку.' }
  , 'admin.errors.listingCreatedImageRefresh': { ka: 'ფოტოების ატვირთვა დასრულდა, მაგრამ სერვერიდან განახლებული სიის წაკითხვა ვერ მოხერხდა. ატვირთვა ხელახლა არ დაიწყოთ — სცადეთ ფოტოების ხელახლა ჩატვირთვა.', en: 'Image upload completed, but the saved images could not be reloaded from the server. Do not upload again; retry loading the images.', ru: 'Загрузка фото завершена, но обновлённый список не удалось получить с сервера. Не загружайте фото повторно — попробуйте обновить список.' }
  , 'admin.errors.listingCreatedMissingImageId': { ka: 'განცხადება შეიქმნა, მაგრამ სერვერმა მისი ID არ დააბრუნა, ამიტომ ფოტოები ვერ აიტვირთა. ფოტოები შენარჩუნებულია; განაახლეთ სია და სცადეთ განცხადების რედაქტირება.', en: 'The listing was created, but the server returned no listing ID, so images could not be uploaded. Your selected files are preserved; refresh the list and retry from the listing editor.', ru: 'Объявление создано, но сервер не вернул его ID, поэтому фото не загружены. Выбранные файлы сохранены; обновите список и повторите загрузку из редактора.' }
  , 'admin.success.listingCreated': { ka: 'განცხადება წარმატებით შეიქმნა ბაზაში.', en: 'Listing was created successfully in the database.', ru: 'Объявление успешно создано в базе данных.' }
  , 'admin.success.listingAndImagesCreated': { ka: 'განცხადება და ფოტოები წარმატებით შეინახა ბაზაში.', en: 'Listing and images were saved successfully in the database.', ru: 'Объявление и фотографии успешно сохранены в базе данных.' }
  , 'admin.success.listingUpdated': { ka: 'განცხადების მონაცემები წარმატებით განახლდა.', en: 'Listing details were updated successfully.', ru: 'Данные объявления успешно обновлены.' }
  , 'admin.noImages': { ka: 'ფოტოები არ ატვირთულა.', en: 'No images uploaded.', ru: 'Фотографии не загружены.' }
  , 'admin.searchListings': { ka: 'განცხადებების ძიება', en: 'Search listings', ru: 'Поиск объявлений' }
  , 'admin.searchListingHint': { ka: 'სათაური, ქალაქი ან მფლობელი', en: 'Title, city, or owner', ru: 'Заголовок, город или владелец' }
  , 'admin.noMatchingListings': { ka: 'ამ ძიებით განცხადებები ვერ მოიძებნა.', en: 'No listings match this search.', ru: 'По запросу объявления не найдены.' }
  , 'admin.categorySearch': { ka: 'კატეგორიების ძიება', en: 'Search categories', ru: 'Поиск категорий' }
  , 'admin.categoryName': { ka: 'კატეგორიის სახელი', en: 'Category name', ru: 'Название категории' }
  , 'admin.newCategory': { ka: 'ახალი კატეგორია', en: 'New category', ru: 'Новая категория' }
  , 'admin.addCategory': { ka: 'კატეგორიის დამატება', en: 'Add category', ru: 'Добавить категорию' }
  , 'admin.rename': { ka: 'სახელის შეცვლა', en: 'Rename', ru: 'Переименовать' }
  , 'admin.noCategories': { ka: 'კატეგორიები არ არის.', en: 'No categories are configured.', ru: 'Категории не настроены.' }
  , 'admin.noMatchingCategories': { ka: 'კატეგორიები ვერ მოიძებნა.', en: 'No categories match this search.', ru: 'Категории не найдены.' }
  , 'admin.listingsCount': { ka: 'განცხადება', en: 'listings', ru: 'объявлений' }
  , 'admin.vipDirectory': { ka: 'VIP წევრთა სია', en: 'VIP member directory', ru: 'Список VIP-участников' }
  , 'admin.manageUsers': { ka: 'მომხმარებლების მართვა', en: 'Manage users', ru: 'Управление пользователями' }
  , 'admin.searchVip': { ka: 'VIP წევრების ძიება', en: 'Search VIP members', ru: 'Поиск VIP-участников' }
  , 'admin.noVip': { ka: 'აქტიური VIP წევრები არ მოიძებნა.', en: 'No active VIP memberships found.', ru: 'Активные VIP-участники не найдены.' }
  , 'admin.memberships': { ka: 'წევრობები', en: 'MEMBERSHIPS', ru: 'ЧЛЕНСТВО' }
  , 'admin.categoryInUse': { ka: 'კატეგორიას განცხადებები იყენებს', en: 'Category is used by listings', ru: 'Категория используется в объявлениях' }
  , 'admin.vipExpires': { ka: 'ვადა: {date}', en: 'Expires {date}', ru: 'Истекает {date}' }
  , 'admin.confirm.deactivateUser': { ka: 'გაუქმდეს {email}-ის წვდომა? სესიის განახლების ტოკენები გაუქმდება.', en: 'Deactivate {email}? They will lose access and their refresh sessions will be revoked.', ru: 'Деактивировать {email}? Доступ будет закрыт, токены обновления сессии отозваны.' }
  , 'admin.confirm.reactivateUser': { ka: 'ხელახლა გააქტიურდეს {email}?', en: 'Reactivate {email}?', ru: 'Повторно активировать {email}?' }
  , 'admin.confirm.deleteUser': { ka: 'ამოიშალოს {email} მომხმარებლების სიიდან? ანგარიში გაუქმდება, ხოლო განცხადებები და მასთან დაკავშირებული ჩანაწერები შენარჩუნდება.', en: 'Remove {email} from the user list? The account will be deactivated, while their listings and related records are retained.', ru: 'Убрать {email} из списка пользователей? Аккаунт будет деактивирован, а объявления и связанные записи сохранятся.' }
  , 'admin.deleteUser': { ka: 'წაშლა', en: 'Delete', ru: 'Удалить' }
  , 'admin.deletingUser': { ka: 'იშლება…', en: 'Deleting…', ru: 'Удаление…' }
  , 'admin.confirm.changeRole': { ka: 'შეიცვალოს {email}-ის როლი {from}-დან {to}-ზე?', en: 'Change {email}’s role from {from} to {to}?', ru: 'Изменить роль {email} с «{from}» на «{to}»?' }
  , 'admin.confirm.verify': { ka: 'დადასტურდეს {email}?', en: 'Verify {email}?', ru: 'Подтвердить {email}?' }
  , 'admin.confirm.unverify': { ka: 'მოიხსნას {email}-ის დადასტურება?', en: 'Unverify {email}?', ru: 'Снять подтверждение {email}?' }
  , 'admin.confirm.removeVip': { ka: 'მოიხსნას {email}-ის VIP წევრობა?', en: 'Remove VIP membership from {email}?', ru: 'Отменить VIP-членство {email}?' }
  , 'admin.confirm.assignVip': { ka: '{email}-ს მიენიჭოს {level} VIP {days} დღით?', en: 'Assign {level} VIP membership to {email} for {days} days?', ru: 'Назначить {email} уровень VIP {level} на {days} дн.?' }
  , 'admin.confirm.archiveListing': { ka: 'დეაქტივირდეს „{title}“? დეტალები და ფოტოები შენარჩუნდება.', en: 'Deactivate “{title}”? Its details and images will be retained.', ru: 'Деактивировать «{title}»? Данные и фото сохранятся.' }
  , 'admin.confirm.reactivateListing': { ka: 'ხელახლა გააქტიურდეს „{title}“?', en: 'Reactivate “{title}”?', ru: 'Повторно активировать «{title}»?' }
  , 'admin.confirm.changeListingStatus': { ka: 'შეიცვალოს „{title}“-ის სტატუსი: {status}?', en: 'Change “{title}” status to {status}?', ru: 'Изменить статус «{title}» на «{status}»?' }
  , 'admin.confirm.promote': { ka: 'დაწინაურდეს განცხადება? ეს არ ქმნის გადახდას ან VIP შეკვეთას.', en: 'Promote this listing? This does not create a payment or VIP order.', ru: 'Продвинуть объявление? Оплата или VIP-заказ при этом не создаются.' }
  , 'admin.confirm.saveListing': { ka: 'შეინახოს ცვლილებები „{title}“-ში?', en: 'Save changes to “{title}”?', ru: 'Сохранить изменения «{title}»?' }
  , 'admin.confirm.createListing': { ka: 'შეიქმნას „{title}“?', en: 'Create “{title}”?', ru: 'Создать «{title}»?' }
  , 'admin.confirm.deleteImage': { ka: 'წაიშალოს განცხადების ეს ფოტო?', en: 'Delete this listing image?', ru: 'Удалить эту фотографию объявления?' }
  , 'admin.errors.userUpdate': { ka: 'მომხმარებლის განახლება ვერ მოხერხდა.', en: 'Could not update {email}. Please try again.', ru: 'Не удалось обновить {email}. Попробуйте снова.' }
  , 'admin.errors.userDelete': { ka: 'მომხმარებლის წაშლა ვერ მოხერხდა. სცადეთ ხელახლა.', en: 'Could not delete the user. Please try again.', ru: 'Не удалось удалить пользователя. Попробуйте снова.' }
  , 'admin.errors.vipUpdate': { ka: 'VIP წევრობის განახლება ვერ მოხერხდა: {email}.', en: 'Could not update VIP membership for {email}.', ru: 'Не удалось обновить VIP-членство {email}.' }
  , 'admin.errors.roleUpdate': { ka: '{email}-ის როლის შეცვლა ვერ მოხერხდა.', en: 'Could not change the role for {email}.', ru: 'Не удалось изменить роль {email}.' }
  , 'admin.success.agentRoleUpdated': { ka: 'როლი შეიცვალა. აგენტს წვდომის მისაღებად გამოსვლა და ხელახლა შესვლა დასჭირდება.', en: 'Role updated. The user must sign out and back in to get Agent access.', ru: 'Роль изменена. Чтобы получить доступ агента, пользователю нужно выйти и войти снова.' }
  , 'admin.errors.verifyUpdate': { ka: '{email}-ის დადასტურების განახლება ვერ მოხერხდა.', en: 'Could not update verification for {email}.', ru: 'Не удалось обновить подтверждение {email}.' }
  , 'admin.errors.listingUpdate': { ka: 'განცხადების სტატუსის განახლება ვერ მოხერხდა: {title}.', en: 'Could not update listing “{title}”.', ru: 'Не удалось обновить статус объявления «{title}».' }
  , 'admin.errors.loadListingDetail': { ka: 'განცხადების ჩატვირთვა ვერ მოხერხდა: {title}.', en: 'Could not load listing “{title}”.', ru: 'Не удалось загрузить объявление «{title}».' }
  , 'admin.errors.imageUpload': { ka: 'არჩეული ფოტოების ატვირთვა ვერ მოხერხდა.', en: 'Could not upload the selected images.', ru: 'Не удалось загрузить выбранные фотографии.' }
  , 'admin.errors.mainImage': { ka: 'მთავარი ფოტოს შეცვლა ვერ მოხერხდა.', en: 'Could not change the main listing image.', ru: 'Не удалось изменить главное фото.' }
  , 'admin.errors.imageList': { ka: 'ფოტო წაიშალა, მაგრამ ფოტოების სიის განახლება ვერ მოხერხდა.', en: 'Image deleted, but the updated image list could not be loaded.', ru: 'Фото удалено, но список фотографий не удалось обновить.' }
  , 'admin.errors.imageDelete': { ka: 'განცხადების ფოტოს წაშლა ვერ მოხერხდა.', en: 'Could not delete the listing image.', ru: 'Не удалось удалить фото объявления.' }
  , 'admin.errors.categoryCreate': { ka: 'კატეგორია ვერ შეიქმნა. შეამოწმეთ სახელი.', en: 'Could not create category. Please check the name and try again.', ru: 'Не удалось создать категорию. Проверьте название.' }
  , 'admin.errors.categoryUpdate': { ka: 'კატეგორიის სახელის შეცვლა ვერ მოხერხდა: {name}.', en: 'Could not update category “{name}”.', ru: 'Не удалось изменить категорию «{name}».' }
  , 'admin.errors.categoryDelete': { ka: 'კატეგორია ვერ წაიშალა: {name}. შესაძლოა, მას განცხადებები იყენებს.', en: 'Could not delete category “{name}”. It may still be used by listings.', ru: 'Не удалось удалить категорию «{name}». Возможно, она используется в объявлениях.' }
  , 'admin.errors.categoryHasListings': { ka: '„{name}“ ვერ წაიშლება, რადგან განცხადებები იყენებს.', en: 'Cannot delete “{name}” while listings use it.', ru: 'Нельзя удалить «{name}», пока она используется в объявлениях.' }
  , 'admin.confirm.deleteCategory': { ka: 'წაიშალოს კატეგორია „{name}“?', en: 'Delete category “{name}”?', ru: 'Удалить категорию «{name}»?' }
  , 'admin.deactivated': { ka: 'განცხადება დეაქტივირებულია; ინფორმაცია შენარჩუნებულია.', en: 'Listing deactivated; its details and images are retained.', ru: 'Объявление деактивировано; данные и фото сохранены.' }
  , 'admin.errors.users': { ka: 'მომხმარებლების ჩატვირთვა ვერ მოხერხდა. სცადეთ ხელახლა.', en: 'Users could not be loaded. Please try again.', ru: 'Не удалось загрузить пользователей. Попробуйте снова.' }
  , 'admin.errors.listings': { ka: 'განცხადებების ჩატვირთვა ვერ მოხერხდა. სცადეთ ხელახლა.', en: 'Listings could not be loaded. Please try again.', ru: 'Не удалось загрузить объявления. Попробуйте снова.' }
  , 'admin.errors.dashboard': { ka: 'პანელის მონაცემები ვერ ჩაიტვირთა. სცადეთ ხელახლა.', en: 'Dashboard data could not be loaded. Please try again.', ru: 'Не удалось загрузить данные панели. Попробуйте снова.' }
  , 'admin.errors.categories': { ka: 'კატეგორიების ჩატვირთვა ვერ მოხერხდა. სცადეთ ხელახლა.', en: 'Categories could not be loaded. Please try again.', ru: 'Не удалось загрузить категории. Попробуйте снова.' }
  , 'admin.errors.createUser': { ka: 'მომხმარებელი ვერ შეიქმნა. შეამოწმეთ ელფოსტა, ტელეფონი და პაროლი.', en: 'Could not create the user. Check the email, phone, and password requirements.', ru: 'Не удалось создать пользователя. Проверьте почту, телефон и требования к паролю.' }
  , 'admin.errors.saveListing': { ka: 'განცხადება ვერ შეინახა. შეამოწმეთ აუცილებელი ველები და მნიშვნელობები.', en: 'Could not save this listing. Verify all required fields and values.', ru: 'Не удалось сохранить объявление. Проверьте обязательные поля и значения.' }
  , 'admin.errors.pledgeRequired': { ka: 'გირავნობის გარიგებისთვის მიუთითე დადებითი გირავნობის თანხა.', en: 'Enter a positive pledge amount for a pledge listing.', ru: 'Для залога укажите положительную сумму залога.' }
  , 'admin.errors.promotionDate': { ka: 'VIP-ით დაწინაურებულ განცხადებას მომავალი დასრულების თარიღი სჭირდება.', en: 'A promoted listing needs a future promotion end date.', ru: 'Для продвижения укажите будущую дату окончания.' }
  , 'admin.errors.vipDays': { ka: 'VIP-ის ვადა უნდა იყოს 1-დან 3650 დღემდე.', en: 'VIP duration must be between 1 and 3650 days.', ru: 'Срок VIP должен быть от 1 до 3650 дней.' }
  , 'admin.errors.imageType': { ka: 'ფოტო უნდა იყოს JPEG, PNG ან WebP და მაქსიმუმ 8 მბ.', en: 'Images must be JPEG, PNG, or WebP and no larger than 8 MB each.', ru: 'Формат фото: JPEG, PNG или WebP, размер до 8 МБ.' }
  , 'admin.errors.imageLimit': { ka: 'განცხადებას მაქსიმუმ 6 ფოტო შეიძლება ჰქონდეს.', en: 'A listing can have no more than 6 images.', ru: 'У объявления может быть не более 6 фотографий.' }
  , 'admin.errors.imageCount': { ka: 'აირჩიეთ 1-დან 6 ფოტომდე.', en: 'Select between 1 and 6 images.', ru: 'Выберите от 1 до 6 фотографий.' }
  , 'catalog.breadcrumb': { ka: 'უძრავი ქონება', en: 'Properties', ru: 'Недвижимость' }
  , 'catalog.marketplace': { ka: 'უძრავი ქონების ბაზარი', en: 'REAL ESTATE MARKETPLACE', ru: 'РЫНОК НЕДВИЖИМОСТИ' }
  , 'catalog.title': { ka: 'იპოვე შენი ახალი ადგილი', en: 'Find your next place', ru: 'Найдите новое место' }
  , 'catalog.found': { ka: 'ქონება მოიძებნა', en: 'properties found', ru: 'объектов найдено' }
  , 'catalog.search': { ka: 'ძიება', en: 'Search', ru: 'Поиск' }
  , 'catalog.searchPlaceholder': { ka: 'სათაური ან უბანი', en: 'Title or district', ru: 'Заголовок или район' }
  , 'catalog.city': { ka: 'ქალაქი', en: 'City', ru: 'Город' }
  , 'catalog.cityPlaceholder': { ka: 'თბილისი', en: 'Tbilisi', ru: 'Тбилиси' }
  , 'catalog.deal': { ka: 'გარიგება', en: 'Deal', ru: 'Сделка' }
  , 'catalog.allDeals': { ka: 'ყველა გარიგება', en: 'All deals', ru: 'Все сделки' }
  , 'catalog.forSale': { ka: 'იყიდება', en: 'For sale', ru: 'Продажа' }
  , 'catalog.forRent': { ka: 'ქირავდება', en: 'For rent', ru: 'Аренда' }
  , 'catalog.dailyRent': { ka: 'დღიური ქირა', en: 'Daily rent', ru: 'Посуточная аренда' }
  , 'catalog.pledge': { ka: 'გირავდება', en: 'Pledge', ru: 'Залог' }
  , 'catalog.installment': { ka: 'განვადება', en: 'Installment', ru: 'Рассрочка' }
  , 'catalog.exchange': { ka: 'გაცვლა', en: 'Exchange', ru: 'Обмен' }
  , 'catalog.rentToOwn': { ka: 'ქირა გამოსყიდვით', en: 'Rent to own', ru: 'Аренда с выкупом' }
  , 'catalog.lease': { ka: 'იჯარა', en: 'Lease', ru: 'Аренда' }
  , 'catalog.offPlan': { ka: 'მშენებარე', en: 'Off-plan', ru: 'На этапе строительства' }
  , 'catalog.roomRent': { ka: 'ოთახის ქირა', en: 'Room rent', ru: 'Аренда комнаты' }
  , 'catalog.type': { ka: 'ტიპი', en: 'Type', ru: 'Тип' }
  , 'catalog.allTypes': { ka: 'ყველა ტიპი', en: 'All types', ru: 'Все типы' }
  , 'catalog.apartment': { ka: 'ბინა', en: 'Apartment', ru: 'Квартира' }
  , 'catalog.house': { ka: 'სახლი', en: 'House', ru: 'Дом' }
  , 'catalog.cottage': { ka: 'აგარაკი', en: 'Cottage', ru: 'Коттедж' }
  , 'catalog.commercial': { ka: 'კომერციული', en: 'Commercial', ru: 'Коммерческая' }
  , 'catalog.office': { ka: 'ოფისი', en: 'Office', ru: 'Офис' }
  , 'catalog.warehouse': { ka: 'საწყობი', en: 'Warehouse', ru: 'Склад' }
  , 'catalog.hotel': { ka: 'სასტუმრო', en: 'Hotel', ru: 'Отель' }
  , 'catalog.garage': { ka: 'ავტოფარეხი', en: 'Garage', ru: 'Гараж' }
  , 'catalog.land': { ka: 'მიწა', en: 'Land', ru: 'Участок' }
  , 'catalog.other': { ka: 'სხვა', en: 'Other', ru: 'Другое' }
  , 'catalog.apply': { ka: 'ფილტრების გამოყენება', en: 'Apply filters', ru: 'Применить фильтры' }
  , 'catalog.filters': { ka: 'ფილტრები', en: 'Filters', ru: 'Фильтры' }
  , 'catalog.reset': { ka: 'გასუფთავება', en: 'Reset', ru: 'Сбросить' }
  , 'catalog.vipNote': { ka: 'VIP განცხადებები, რომლებსაც ადმინისტრატორი მონიშნავს, სიის დასაწყისში ჩანს.', en: 'VIP-promoted listings are displayed first when marked by an administrator.', ru: 'VIP-объявления, отмеченные администратором, показываются первыми.' }
  , 'catalog.errorTitle': { ka: 'ქონების ჩატვირთვა ვერ მოხერხდა', en: 'Properties could not be loaded', ru: 'Не удалось загрузить недвижимость' }
  , 'catalog.errorText': { ka: 'სცადეთ მოგვიანებით.', en: 'Please try again later.', ru: 'Попробуйте позже.' }
  , 'catalog.retry': { ka: 'ხელახლა ცდა', en: 'Retry', ru: 'Повторить' }
  , 'catalog.searchChip': { ka: 'ძიება', en: 'Search', ru: 'Поиск' }
  , 'catalog.cityChip': { ka: 'ქალაქი', en: 'City', ru: 'Город' }
  , 'catalog.vip': { ka: 'VIP განცხადება', en: 'VIP promoted', ru: 'VIP-объявление' }
  , 'catalog.property': { ka: 'ქონება', en: 'Property', ru: 'Недвижимость' }
  , 'catalog.realEstate': { ka: 'უძრავი ქონება', en: 'Real estate', ru: 'Недвижимость' }
  , 'catalog.untitled': { ka: 'უსათაურო განცხადება', en: 'Untitled property', ru: 'Объявление без названия' }
  , 'catalog.emptyTitle': { ka: 'ქონება ვერ მოიძებნა', en: 'No properties found', ru: 'Объекты не найдены' }
  , 'catalog.emptyText': { ka: 'შეცვალეთ ფილტრები ან გაასუფთავეთ ძიება მეტი განცხადების სანახავად.', en: 'Try changing the filters or clear them to see more listings.', ru: 'Измените фильтры или сбросьте их, чтобы увидеть больше объявлений.' }
  , 'catalog.clearFilters': { ka: 'ფილტრების გასუფთავება', en: 'Clear filters', ru: 'Сбросить фильтры' }
  , 'catalog.pages': { ka: 'განცხადებების გვერდები', en: 'Listings pages', ru: 'Страницы объявлений' }
  , 'detail.unavailable': { ka: 'ქონება მიუწვდომელია', en: 'Property unavailable', ru: 'Объект недоступен' }
  , 'detail.unavailableText': { ka: 'განცხადება ვერ ჩაიტვირთა ან აღარ არის ხელმისაწვდომი.', en: 'This listing could not be loaded or it is no longer available.', ru: 'Не удалось загрузить объявление или оно больше недоступно.' }
  , 'detail.back': { ka: 'განცხადებებზე დაბრუნება', en: 'Back to properties', ru: 'Вернуться к объявлениям' }
  , 'detail.breadcrumb': { ka: 'ნავიგაციის ბილიკი', en: 'Breadcrumb', ru: 'Навигационная цепочка' }
  , 'detail.askingPrice': { ka: 'გასაყიდი ფასი', en: 'Asking price', ru: 'Цена' }
  , 'detail.overview': { ka: 'მიმოხილვა', en: 'OVERVIEW', ru: 'ОБЗОР' }
  , 'detail.description': { ka: 'ქონების აღწერა', en: 'Property description', ru: 'Описание недвижимости' }
  , 'detail.noDescription': { ka: 'ქონების დეტალური აღწერა მითითებული არ არის.', en: 'No detailed description was provided for this property.', ru: 'Подробное описание объекта не указано.' }
  , 'detail.features': { ka: 'მახასიათებლები', en: 'FEATURES', ru: 'ХАРАКТЕРИСТИКИ' }
  , 'detail.details': { ka: 'ქონების დეტალები', en: 'Property details', ru: 'Данные объекта' }
  , 'detail.area': { ka: 'ფართობი', en: 'Area', ru: 'Площадь' }
  , 'detail.landArea': { ka: 'მიწის ფართობი', en: 'Land area', ru: 'Площадь участка' }
  , 'detail.rooms': { ka: 'ოთახები', en: 'Rooms', ru: 'Комнаты' }
  , 'detail.bedrooms': { ka: 'საძინებლები', en: 'Bedrooms', ru: 'Спальни' }
  , 'detail.bathrooms': { ka: 'სააბაზანოები', en: 'Bathrooms', ru: 'Ванные комнаты' }
  , 'detail.floor': { ka: 'სართული', en: 'Floor', ru: 'Этаж' }
  , 'detail.yearBuilt': { ka: 'აშენების წელი', en: 'Year built', ru: 'Год постройки' }
  , 'detail.condition': { ka: 'მდგომარეობა', en: 'Condition', ru: 'Состояние' }
  , 'detail.interested': { ka: 'დაინტერესდით?', en: 'INTERESTED?', ru: 'ИНТЕРЕСНО?' }
  , 'detail.contactOwner': { ka: 'დაუკავშირდით {name}-ს', en: 'Contact {name}', ru: 'Связаться с владельцем: {name}' }
  , 'detail.askSchedule': { ka: 'ჰკითხეთ ქონების შესახებ ან დაგეგმეთ ნახვა.', en: 'Ask about this property or schedule a viewing.', ru: 'Уточните информацию или договоритесь о просмотре.' }
  , 'detail.sendInquiry': { ka: 'შეკითხვის გაგზავნა', en: 'Send inquiry', ru: 'Отправить запрос' }
  , 'detail.inquirySubject': { ka: 'ქონების შესახებ შეკითხვა', en: 'Property inquiry', ru: 'Вопрос о недвижимости' }
  , 'detail.financial': { ka: 'ფინანსური ინფორმაცია', en: 'FINANCIAL', ru: 'ФИНАНСЫ' }
  , 'detail.additionalAmounts': { ka: 'დამატებითი თანხები', en: 'Additional amounts', ru: 'Дополнительные суммы' }
  , 'detail.deposit': { ka: 'დეპოზიტი', en: 'Deposit', ru: 'Депозит' }
  , 'detail.pledge': { ka: 'გირაო', en: 'Pledge', ru: 'Залог' }
  , 'detail.gallery': { ka: 'ქონების ფოტოგალერეა', en: 'Property photo gallery', ru: 'Фотогалерея объекта' }
  , 'detail.previousImage': { ka: 'წინა ფოტო', en: 'Previous photo', ru: 'Предыдущее фото' }
  , 'detail.nextImage': { ka: 'შემდეგი ფოტო', en: 'Next photo', ru: 'Следующее фото' }
  , 'detail.share': { ka: 'განცხადების გაზიარება', en: 'Share listing', ru: 'Поделиться объявлением' }
  , 'detail.shareCopied': { ka: 'ბმული დაკოპირდა', en: 'Link copied', ru: 'Ссылка скопирована' }
  , 'detail.shareError': { ka: 'გაზიარება ვერ მოხერხდა. სცადეთ ბმულის ხელახლა გაზიარება.', en: 'Sharing failed. Please try again.', ru: 'Не удалось поделиться. Попробуйте ещё раз.' }

  , 'agent.nav': { ka: 'აგენტის ნავიგაცია', en: 'Agent navigation', ru: 'Навигация агента' }
  , 'agent.workspace': { ka: 'სამუშაო სივრცე', en: 'Workspace', ru: 'Рабочее пространство' }
  , 'agent.listings': { ka: 'განცხადებები', en: 'Listings', ru: 'Объявления' }
  , 'agent.title': { ka: 'აგენტის სამუშაო სივრცე', en: 'AGENT WORKSPACE', ru: 'РАБОЧЕЕ ПРОСТРАНСТВО АГЕНТА' }
  , 'agent.portfolio': { ka: 'ქონების პორტფოლიო', en: 'Property portfolio', ru: 'Портфель недвижимости' }
  , 'agent.myListings': { ka: 'ჩემი განცხადებები', en: 'My listings', ru: 'Мои объявления' }
  , 'agent.addProperty': { ka: 'ქონების დამატება', en: 'Add property', ru: 'Добавить объект' }
  , 'agent.account': { ka: 'ანგარიში', en: 'Account', ru: 'Аккаунт' }
  , 'agent.newListing': { ka: 'ახალი განცხადება', en: 'NEW LISTING', ru: 'НОВОЕ ОБЪЯВЛЕНИЕ' }
  , 'agent.propertyInfo': { ka: 'ქონების ინფორმაცია', en: 'Property information', ru: 'Информация об объекте' }
  , 'agent.close': { ka: 'დახურვა', en: 'Close', ru: 'Закрыть' }
  , 'agent.titleField': { ka: 'სათაური', en: 'Title', ru: 'Заголовок' }
  , 'agent.description': { ka: 'აღწერა', en: 'Description', ru: 'Описание' }
  , 'agent.deal': { ka: 'გარიგება', en: 'Deal', ru: 'Сделка' }
  , 'agent.propertyType': { ka: 'ქონების ტიპი', en: 'Property type', ru: 'Тип недвижимости' }
  , 'agent.condition': { ka: 'მდგომარეობა', en: 'Condition', ru: 'Состояние' }
  , 'agent.bathrooms': { ka: 'სააბაზანოები', en: 'Bathrooms', ru: 'Ванные комнаты' }
  , 'agent.yearBuilt': { ka: 'აშენების წელი', en: 'Year built', ru: 'Год постройки' }
  , 'agent.landArea': { ka: 'მიწის ფართობი მ²', en: 'Land area m²', ru: 'Площадь участка м²' }
  , 'agent.city': { ka: 'ქალაქი', en: 'City', ru: 'Город' }
  , 'agent.district': { ka: 'უბანი', en: 'District', ru: 'Район' }
  , 'agent.address': { ka: 'მისამართი', en: 'Address', ru: 'Адрес' }
  , 'agent.price': { ka: 'ფასი', en: 'Price', ru: 'Цена' }
  , 'agent.currency': { ka: 'ვალუტა', en: 'Currency', ru: 'Валюта' }
  , 'agent.area': { ka: 'ფართობი მ²', en: 'Area m²', ru: 'Площадь м²' }
  , 'agent.rooms': { ka: 'ოთახები', en: 'Rooms', ru: 'Комнаты' }
  , 'agent.bedrooms': { ka: 'საძინებლები', en: 'Bedrooms', ru: 'Спальни' }
  , 'agent.floor': { ka: 'სართული', en: 'Floor', ru: 'Этаж' }
  , 'agent.totalFloors': { ka: 'სართულების რაოდენობა', en: 'Total floors', ru: 'Всего этажей' }
  , 'agent.category': { ka: 'კატეგორია', en: 'Category', ru: 'Категория' }
  , 'agent.selectCategory': { ka: 'აირჩიე კატეგორია', en: 'Select a category', ru: 'Выберите категорию' }
  , 'agent.noCategories': { ka: 'განცხადების შექმნამდე ადმინისტრატორმა კატეგორია უნდა დაამატოს.', en: 'An administrator must add a category before you can create a listing.', ru: 'Для создания объявления администратор должен добавить категорию.' }
  , 'agent.draftNote': { ka: 'განცხადება შავი ჩანახატად შეიქმნება და გადახდის დადასტურებამდე არ გამოქვეყნდება. Basic პაკეტი (0.20 GEL) განთავსების აუცილებელი საფეხურია; მას VIP-პრომოცია არ მოჰყვება.', en: 'Listings are created as drafts and stay unpublished until payment is confirmed. Basic (0.20 GEL) is the posting gate and has no VIP promotion.', ru: 'Объявление создаётся как черновик и не публикуется до подтверждения оплаты. Basic (0,20 GEL) — обязательный этап размещения без VIP-продвижения.' }
  , 'agent.imageStep': { ka: 'განცხადების ფოტოები', en: 'Listing photos', ru: 'Фотографии объявления' }
  , 'agent.imageStepTitle': { ka: 'დაამატე შთამბეჭდავი ფოტოები', en: 'Add standout photos', ru: 'Добавьте эффектные фотографии' }
  , 'agent.imageDropTitle': { ka: 'აირჩიე ფოტოები ან გადაათრიე აქ', en: 'Choose photos or drop them here', ru: 'Выберите фото или перетащите сюда' }
  , 'agent.imageDropText': { ka: 'JPEG, PNG ან WebP · 1–6 ფოტო · მაქს. 8 MB თითოეული', en: 'JPEG, PNG or WebP · 1–6 photos · 8 MB max each', ru: 'JPEG, PNG или WebP · 1–6 фото · до 8 МБ каждое' }
  , 'agent.imageUploading': { ka: 'ფოტოები იტვირთება...', en: 'Uploading photos...', ru: 'Загрузка фотографий...' }
  , 'agent.imageUpload': { ka: 'ფოტოების ატვირთვა', en: 'Upload photos', ru: 'Загрузить фотографии' }
  , 'agent.createWithPhotos': { ka: 'შავი ჩანახატის შექმნა და ფოტოების ატვირთვა', en: 'Create draft and upload photos', ru: 'Создать черновик и загрузить фото' }
  , 'agent.managePhotos': { ka: 'ფოტოების მართვა', en: 'Manage photos', ru: 'Управление фото' }
  , 'agent.imageManagerText': { ka: 'პირველი ფოტო ავტომატურად იქნება მთავარი. მაქსიმუმ 6 ფოტო.', en: 'The first photo becomes the main image automatically. Maximum 6 photos.', ru: 'Первая фотография автоматически становится главной. Максимум 6 фото.' }
  , 'agent.imagePreview': { ka: 'ასატვირთი ფოტოს წინასწარი ნახვა', en: 'Image upload preview', ru: 'Предпросмотр загружаемой фотографии' }
  , 'agent.errors.imageCount': { ka: 'აირჩიე 1-დან 6 ფოტომდე.', en: 'Select between 1 and 6 images.', ru: 'Выберите от 1 до 6 фотографий.' }
  , 'agent.publish': { ka: 'შავი ჩანახატის შექმნა', en: 'Create draft', ru: 'Создать черновик' }
  , 'agent.publishing': { ka: 'იქმნება…', en: 'Creating…', ru: 'Создание…' }
  , 'agent.yourListings': { ka: 'შენი განცხადებები', en: 'Your listings', ru: 'Ваши объявления' }
  , 'agent.recentListings': { ka: 'ბოლო განცხადებები', en: 'Recent listings', ru: 'Последние объявления' }
  , 'agent.loading': { ka: 'განცხადებები იტვირთება…', en: 'Loading your listings…', ru: 'Загрузка объявлений…' }
  , 'agent.empty': { ka: 'განცხადებები ჯერ არ გაქვთ. დასამატებლად დააჭირეთ „ქონების დამატებას“.', en: 'You have no listings yet. Use “Add property” to create one.', ru: 'У вас пока нет объявлений. Нажмите «Добавить объект».' }
  , 'agent.emptyTitle': { ka: 'განცხადება ჯერ არ არის დამატებული', en: 'No listings yet', ru: 'Объявлений пока нет' }
  , 'agent.search': { ka: 'განცხადებების ძიება', en: 'Search your listings', ru: 'Поиск объявлений' }
  , 'agent.searchHint': { ka: 'სათაური, ქალაქი ან უბანი', en: 'Title, city, or district', ru: 'Заголовок, город или район' }
  , 'agent.deactivate': { ka: 'დეაქტივაცია', en: 'Deactivate', ru: 'Деактивировать' }
  , 'agent.reactivate': { ka: 'ხელახლა გააქტიურება', en: 'Reactivate', ru: 'Активировать' }
  , 'agent.ownerScoped': { ka: 'მფლობელზე მიბმული მართვა', en: 'OWNER-SCOPED MANAGEMENT', ru: 'УПРАВЛЕНИЕ СВОИМИ ОБЪЯВЛЕНИЯМИ' }
  , 'agent.ownerPortfolio': { ka: 'მფლობელის პორტფოლიო', en: 'YOUR PORTFOLIO', ru: 'ВАШ ПОРТФЕЛЬ' }
  , 'agent.ownerScopedNote': { ka: 'მხოლოდ შენს განცხადებებს მართავ', en: 'Owner-scoped portfolio', ru: 'Только ваши объявления' }
  , 'agent.errors.categories': { ka: 'კატეგორიების ჩატვირთვა ვერ მოხერხდა. განაახლე გვერდი ან დაუკავშირდი ადმინისტრატორს.', en: 'Categories could not be loaded. Refresh the page or contact an administrator.', ru: 'Не удалось загрузить категории. Обновите страницу или обратитесь к администратору.' }
  , 'agent.errors.required': { ka: 'შეავსე სათაური, მდებარეობა, მისამართი, კატეგორია, დადებითი ფასი და ფართობი. გირავნობისას მიუთითე გირავნობის თანხაც.', en: 'Enter a title, location, address, category, positive price, and area. Pledge listings also need a pledge amount.', ru: 'Укажите заголовок, адрес, категорию, положительную цену и площадь. Для залога также укажите сумму залога.' }
  , 'agent.errors.fixFields': { ka: 'შეასწორე მონიშნული ველები.', en: 'Please correct the highlighted fields.', ru: 'Исправьте отмеченные поля.' }
  , 'agent.validation.title': { ka: 'შეიყვანე სათაური (მინიმუმ 5 სიმბოლო).', en: 'Enter a title with at least 5 characters.', ru: 'Введите заголовок длиной не менее 5 символов.' }
  , 'agent.validation.city': { ka: 'მიუთითე ქალაქი ან მდებარეობა.', en: 'Enter a city or location.', ru: 'Укажите город или местоположение.' }
  , 'agent.validation.district': { ka: 'მიუთითე უბანი.', en: 'Enter a district.', ru: 'Укажите район.' }
  , 'agent.validation.address': { ka: 'მიუთითე მისამართი.', en: 'Enter an address.', ru: 'Укажите адрес.' }
  , 'agent.validation.category': { ka: 'აირჩიე კატეგორია.', en: 'Select a category.', ru: 'Выберите категорию.' }
  , 'agent.validation.price': { ka: 'ფასი ნულზე მეტი უნდა იყოს.', en: 'Price must be greater than zero.', ru: 'Цена должна быть больше нуля.' }
  , 'agent.validation.area': { ka: 'ფართობი ნულზე მეტი უნდა იყოს.', en: 'Area must be greater than zero.', ru: 'Площадь должна быть больше нуля.' }
  , 'agent.validation.pledgeAmount': { ka: 'გირავნობის თანხა მიუთითე ნულზე მეტი.', en: 'Enter a pledge amount greater than zero.', ru: 'Укажите сумму залога больше нуля.' }
  , 'agent.errors.create': { ka: 'განცხადება ვერ შეიქმნა. შეამოწმეთ მონაცემები და სცადეთ ხელახლა.', en: 'Property could not be created. Check the listing details and try again.', ru: 'Не удалось создать объявление. Проверьте данные и попробуйте снова.' }
  , 'agent.errors.load': { ka: 'განცხადებების ჩატვირთვა ვერ მოხერხდა. სცადეთ ხელახლა.', en: 'Your listings could not be loaded. Please try again.', ru: 'Не удалось загрузить объявления. Попробуйте снова.' }
  , 'agent.errors.status': { ka: 'განცხადების სტატუსის განახლება ვერ მოხერხდა.', en: 'Could not update listing status.', ru: 'Не удалось обновить статус объявления.' }
  , 'agent.errors.listingStatus': { ka: 'განცხადების სტატუსის განახლება ვერ მოხერხდა: {title}.', en: 'Could not update listing “{title}”.', ru: 'Не удалось обновить статус объявления «{title}».' }
  , 'agent.confirm.deactivate': { ka: 'დეაქტივირდეს „{title}“? დეტალები შენარჩუნდება.', en: 'Deactivate “{title}”? Its details will be retained.', ru: 'Деактивировать «{title}»? Данные сохранятся.' }
  , 'agent.confirm.reactivate': { ka: 'ხელახლა გააქტიურდეს „{title}“?', en: 'Reactivate “{title}”?', ru: 'Повторно активировать «{title}»?' }
  , 'agent.confirm.status': { ka: 'შეიცვალოს „{title}“-ის სტატუსი: {status}?', en: 'Change “{title}” status to {status}?', ru: 'Изменить статус «{title}» на «{status}»?' }
  , 'agent.success.created': { ka: 'ქონება შეიქმნა და ახლა შენს განცხადებებშია.', en: 'Property created. It is now in your listings.', ru: 'Объект создан и добавлен в ваши объявления.' }
  , 'agent.success.createdDraft': { ka: 'განცხადების შავი ჩანახატი შენს სიაში დაემატა. პაკეტის არჩევა და VIP-ის შეძენა ცალკე შეგიძლია.', en: 'Draft saved to your listings. Package selection and VIP purchase are separate steps.', ru: 'Черновик добавлен в ваши объявления. Выбор пакета и покупка VIP — отдельные действия.' }
  , 'agent.success.imagesUploaded': { ka: 'ფოტოები წარმატებით აიტვირთა. პირველი ფოტო გამოიყენება მთავარ ფოტოად.', en: 'Photos uploaded successfully. The first photo is used as the main image.', ru: 'Фотографии успешно загружены. Первая фотография станет главной.' }
  , 'agent.success.createdDraftWithPhotos': { ka: 'შავი ჩანახატი და ფოტოები წარმატებით შეიქმნა.', en: 'Draft and photos were created successfully.', ru: 'Черновик и фотографии успешно созданы.' }
  , 'agent.vip.title': { ka: 'VIP პაკეტები და საფულე', en: 'VIP packages & wallet', ru: 'VIP-пакеты и кошелёк' }
  , 'agent.vip.manage': { ka: 'VIP პაკეტები', en: 'VIP packages', ru: 'VIP-пакеты' }
  , 'agent.vip.walletEyebrow': { ka: 'აგენტის საფულე', en: 'AGENT WALLET', ru: 'КОШЕЛЁК АГЕНТА' }
  , 'agent.vip.walletTitle': { ka: 'საფულის ბალანსი', en: 'Wallet balance', ru: 'Баланс кошелька' }
  , 'agent.vip.walletLoading': { ka: 'ბალანსი იტვირთება…', en: 'Loading balance…', ru: 'Загрузка баланса…' }
  , 'agent.vip.walletUnavailable': { ka: 'ბალანსი მიუწვდომელია', en: 'Balance unavailable', ru: 'Баланс недоступен' }
  , 'agent.vip.walletNote': { ka: 'შევსების მოთხოვნა მხოლოდ Pending სტატუსს ქმნის; საფულეს თანხა დაემატება მხოლოდ მომავალში დადასტურებული ჩარიცხვის შემდეგ.', en: 'A top-up request is only Pending. Funds are added only after a future verified settlement.', ru: 'Запрос на пополнение получает статус Pending; средства появятся только после будущего подтверждённого зачисления.' }
  , 'agent.vip.topUpAmount': { ka: 'შევსების თანხა', en: 'Top-up amount', ru: 'Сумма пополнения' }
  , 'agent.vip.topUpPlaceholder': { ka: 'მინიმუმ 1.00 GEL', en: 'Minimum 1.00 GEL', ru: 'Минимум 1.00 GEL' }
  , 'agent.vip.topUpPresets': { ka: 'რეკომენდებული თანხები', en: 'Suggested amounts', ru: 'Рекомендуемые суммы' }
  , 'agent.vip.provider': { ka: 'პროვაიდერი', en: 'Provider', ru: 'Провайдер' }
  , 'agent.vip.topUp': { ka: 'შევსების მოთხოვნა', en: 'Request top-up', ru: 'Запросить пополнение' }
  , 'agent.vip.packagesEyebrow': { ka: 'განცხადების პაკეტი', en: 'LISTING PACKAGES', ru: 'ПАКЕТЫ ОБЪЯВЛЕНИЯ' }
  , 'agent.vip.packagesTitle': { ka: 'აირჩიე პაკეტი კონკრეტული განცხადებისთვის', en: 'Choose a package for a listing', ru: 'Выберите пакет для объявления' }
  , 'agent.vip.externalNote': { ka: 'გარე გადახდის არჩევანი რეალურ ჩამოჭრას არ იწყებს. შეკვეთა ან საფულის შევსება Pending-ად რჩება, სანამ გადახდა დადასტურებული არ არის; Pending შეკვეთა განცხადებას არ აქვეყნებს.', en: 'External payment selections do not initiate real charges. Orders and top-ups remain Pending until verified; a Pending order does not publish the listing.', ru: 'Выбор внешней оплаты не запускает списание. Заказы и пополнения остаются Pending до подтверждения; заказ Pending не публикует объявление.' }
  , 'agent.vip.forListing': { ka: 'განცხადება', en: 'Listing', ru: 'Объявление' }
  , 'agent.vip.selectListing': { ka: 'აირჩიე განცხადება', en: 'Select a listing', ru: 'Выберите объявление' }
  , 'agent.vip.orderProvider': { ka: 'შეკვეთის გადახდის მეთოდი', en: 'Order payment method', ru: 'Способ оплаты заказа' }
  , 'agent.vip.walletProvider': { ka: 'საფულის ბალანსი', en: 'Wallet balance', ru: 'Баланс кошелька' }
  , 'agent.vip.packagesLoading': { ka: 'პაკეტები იტვირთება…', en: 'Loading packages…', ru: 'Загрузка пакетов…' }
  , 'agent.vip.duration': { ka: 'ხანგრძლივობა', en: 'Duration', ru: 'Срок' }
  , 'agent.vip.days': { ka: 'დღე', en: 'days', ru: 'дней' }
  , 'agent.vip.placement': { ka: 'განთავსება', en: 'Placement', ru: 'Размещение' }
  , 'agent.vip.basicGate': { ka: 'განთავსების საფასური — არ არის VIP-პრომოცია', en: 'Posting gate — not a VIP promotion', ru: 'Плата за размещение — не VIP-продвижение' }
  , 'agent.vip.buy': { ka: 'პაკეტის ყიდვა', en: 'Purchase package', ru: 'Купить пакет' }
  , 'agent.vip.submitting': { ka: 'იგზავნება…', en: 'Submitting…', ru: 'Отправка…' }
  , 'agent.vip.noPackages': { ka: 'აქტიური პაკეტები ვერ მოიძებნა.', en: 'No active packages are available.', ru: 'Нет доступных активных пакетов.' }
  , 'agent.vip.orderPaid': { ka: '{package} შეკვეთა სერვერმა Paid-ად დაადასტურა.', en: '{package} order was marked Paid by the server.', ru: 'Сервер отметил заказ {package} как Paid.' }
  , 'agent.vip.orderPending': { ka: '{package} შეკვეთის სტატუსია {status}. თანხა არ ჩამოჭრილა და განცხადება გამოუქვეყნებელი დარჩება დადასტურებამდე.', en: '{package} order status: {status}. No charge was made; the listing stays unpublished until payment is verified.', ru: 'Статус заказа {package}: {status}. Списание не выполнено; объявление не публикуется до подтверждения оплаты.' }
  , 'agent.vip.topUpPending': { ka: 'შევსების მოთხოვნა {status} სტატუსით შეიქმნა: {amount} {currency}. თანხა არ ჩამოჭრილა და საფულეს არ დამატებია.', en: 'Top-up request status: {status} for {amount} {currency}. No charge was made and no funds were added to the wallet.', ru: 'Запрос на пополнение: {status}, {amount} {currency}. Списание не выполнено, средства не зачислены.' }
  , 'agent.errors.packages': { ka: 'VIP პაკეტების ჩატვირთვა ვერ მოხერხდა. სცადე ხელახლა.', en: 'Could not load VIP packages. Please try again.', ru: 'Не удалось загрузить VIP-пакеты. Попробуйте ещё раз.' }
  , 'agent.errors.wallet': { ka: 'საფულის ბალანსის ჩატვირთვა ვერ მოხერხდა. სცადე ხელახლა.', en: 'Could not load wallet balance. Please try again.', ru: 'Не удалось загрузить баланс кошелька. Попробуйте ещё раз.' }
  , 'agent.errors.order': { ka: 'შეკვეთის შექმნა ვერ მოხერხდა. გადაამოწმე ბალანსი და განცხადება, შემდეგ სცადე ხელახლა.', en: 'Could not create the order. Check the wallet balance and listing, then retry.', ru: 'Не удалось создать заказ. Проверьте баланс кошелька и объявление, затем повторите.' }
  , 'agent.errors.topUp': { ka: 'შევსების მოთხოვნა ვერ შეიქმნა. გადაამოწმე თანხა და სცადე ხელახლა.', en: 'Could not create the top-up request. Check the amount and retry.', ru: 'Не удалось создать запрос на пополнение. Проверьте сумму и повторите.' }
  , 'agent.errors.topUpAmount': { ka: 'შეიყვანე ნულზე მეტი შევსების თანხა.', en: 'Enter a top-up amount greater than zero.', ru: 'Введите сумму пополнения больше нуля.' }
  , 'agent.errors.topUpAmountMin': { ka: 'შევსების მინიმალური თანხაა 1 GEL. შეიყვანე სწორი თანხა.', en: 'The minimum top-up is 1 GEL. Enter a valid amount.', ru: 'Минимальная сумма пополнения — 1 GEL. Укажите корректную сумму.' }
  , 'agent.errors.topUpProvider': { ka: 'ჩარიცხვა ხელმისაწვდომია TBC და BOG ბანკებისთვის.', en: 'Top-ups are available for TBC and BOG Georgia.', ru: 'Пополнение доступно для TBC и BOG Georgia.' }
  , 'agent.errors.topUpAuth': { ka: 'სესია ამოიწურა. შედი ანგარიშზე ხელახლა და სცადე.', en: 'Your session has expired. Sign in again and try once more.', ru: 'Сессия истекла. Войдите снова и повторите попытку.' }
  , 'agent.errors.topUpNetwork': { ka: 'სერვერთან კავშირი გაწყვეტილია. შეამოწმე ინტერნეტი და სცადე ხელახლა.', en: 'The server connection was lost. Check your internet and try again.', ru: 'Соединение с сервером потеряно. Проверьте интернет и повторите попытку.' }
  , 'agent.errors.basicRequired': { ka: 'განცხადების გასააქტიურებლად ჯერ პაკეტის შეკვეთა უნდა გადაიხადო. Pending შეკვეთა განცხადებას არ აქვეყნებს.', en: 'Purchase a package before activating this listing. A Pending order does not publish it.', ru: 'Перед активацией оплатите пакет. Заказ со статусом Pending не публикует объявление.' }

  , 'support.nav': { ka: 'მხარდაჭერის მენიუ', en: 'Support navigation', ru: 'Навигация поддержки' }
  , 'support.profile': { ka: 'პროფილი', en: 'Profile', ru: 'Профиль' }
  , 'support.staff': { ka: 'მხარდაჭერის გუნდი', en: 'SUPPORT STAFF', ru: 'СЛУЖБА ПОДДЕРЖКИ' }
  , 'support.staffProfile': { ka: 'თანამშრომლის პროფილი', en: 'Staff profile', ru: 'Профиль сотрудника' }
  , 'support.loading': { ka: 'პროფილი იტვირთება…', en: 'Loading your profile…', ru: 'Загрузка профиля…' }
  , 'support.name': { ka: 'მხარდაჭერის თანამშრომელი', en: 'Support staff', ru: 'Сотрудник поддержки' }
  , 'support.account': { ka: 'ანგარიში', en: 'ACCOUNT', ru: 'АККАУНТ' }
  , 'support.email': { ka: 'ელფოსტა', en: 'Email', ru: 'Эл. почта' }
  , 'support.role': { ka: 'როლი', en: 'Role', ru: 'Роль' }
  , 'support.accountSettings': { ka: 'ანგარიშის პარამეტრები', en: 'Open account settings', ru: 'Настройки аккаунта' }
  , 'support.errors.load': { ka: 'მხარდაჭერის პროფილის ჩატვირთვა ვერ მოხერხდა. სცადეთ ხელახლა.', en: 'Your support profile could not be loaded. Please try again.', ru: 'Не удалось загрузить профиль поддержки. Попробуйте снова.' }
  , 'supportChat.title': { ka: 'მხარდაჭერის შეტყობინებები', en: 'Support messages', ru: 'Сообщения поддержки' }
  , 'supportChat.intro': { ka: 'მოგვწერე შეტყობინება ან გააგრძელე არსებული საუბარი.', en: 'Send a message to our team or continue an existing conversation.', ru: 'Напишите нам или продолжите существующий диалог.' }
  , 'supportChat.signInTitle': { ka: 'შესვლა საჭიროა', en: 'Sign in required', ru: 'Необходим вход' }
  , 'supportChat.signInText': { ka: 'მხარდაჭერისთვის შეტყობინების გაგზავნა და საუბრის ნახვა მხოლოდ დარეგისტრირებულ მომხმარებლებს შეუძლიათ.', en: 'Only registered users can send support messages and view their conversations.', ru: 'Отправлять сообщения в поддержку и просматривать переписку могут только зарегистрированные пользователи.' }
  , 'supportChat.signIn': { ka: 'შესვლა', en: 'Sign in', ru: 'Войти' }
  , 'supportChat.register': { ka: 'ანგარიშის შექმნა', en: 'Create an account', ru: 'Создать аккаунт' }
  , 'supportChat.inbox': { ka: 'შემოსული შეტყობინებები', en: 'Inbox', ru: 'Входящие' }
  , 'supportChat.conversations': { ka: 'საუბრები', en: 'Conversations', ru: 'Диалоги' }
  , 'supportChat.newConversation': { ka: 'ახალი შეტყობინება', en: 'New message', ru: 'Новое сообщение' }
  , 'supportChat.subject': { ka: 'თემა', en: 'Subject', ru: 'Тема' }
  , 'supportChat.subjectHint': { ka: 'მოკლედ აღწერე საკითხი', en: 'Briefly describe your issue', ru: 'Кратко опишите вопрос' }
  , 'supportChat.message': { ka: 'შეტყობინება', en: 'Message', ru: 'Сообщение' }
  , 'supportChat.messageHint': { ka: 'რით შეგვიძლია დაგეხმაროთ?', en: 'How can we help?', ru: 'Чем мы можем помочь?' }
  , 'supportChat.send': { ka: 'გაგზავნა', en: 'Send message', ru: 'Отправить' }
  , 'supportChat.sendReply': { ka: 'პასუხის გაგზავნა', en: 'Send reply', ru: 'Отправить ответ' }
  , 'supportChat.sending': { ka: 'იგზავნება…', en: 'Sending…', ru: 'Отправка…' }
  , 'supportChat.chooseConversation': { ka: 'აირჩიე საუბარი შეტყობინებების სანახავად.', en: 'Choose a conversation to view its messages.', ru: 'Выберите диалог, чтобы просмотреть сообщения.' }
  , 'supportChat.noConversations': { ka: 'საუბრები ჯერ არ არის.', en: 'No conversations yet.', ru: 'Пока нет диалогов.' }
  , 'supportChat.noMessages': { ka: 'შეტყობინებები ჯერ არ არის.', en: 'No messages yet.', ru: 'Сообщений пока нет.' }
  , 'supportChat.loading': { ka: 'საუბრები იტვირთება…', en: 'Loading conversations…', ru: 'Загрузка диалогов…' }
  , 'supportChat.loadingThread': { ka: 'შეტყობინებები იტვირთება…', en: 'Loading messages…', ru: 'Загрузка сообщений…' }
  , 'supportChat.owner': { ka: 'მომხმარებელი', en: 'Customer', ru: 'Пользователь' }
  , 'supportChat.statusOpen': { ka: 'ღია', en: 'Open', ru: 'Открыт' }
  , 'supportChat.statusAnswered': { ka: 'პასუხგაცემული', en: 'Answered', ru: 'Есть ответ' }
  , 'supportChat.notificationSent': { ka: 'შეტყობინება შენახულია და ელფოსტით გაიგზავნა.', en: 'Message saved and email notification sent.', ru: 'Сообщение сохранено, уведомление отправлено по электронной почте.' }
  , 'supportChat.notificationFailed': { ka: 'შეტყობინება შენახულია, მაგრამ ელფოსტის შეტყობინება ვერ გაიგზავნა.', en: 'Message saved, but the email notification could not be sent.', ru: 'Сообщение сохранено, но уведомление по электронной почте отправить не удалось.' }
  , 'supportChat.notificationReason': { ka: 'მიზეზი: {reason}', en: 'Reason: {reason}', ru: 'Причина: {reason}' }
  , 'supportChat.errors.list': { ka: 'საუბრები ვერ ჩაიტვირთა. სცადე ხელახლა.', en: 'Could not load conversations. Please try again.', ru: 'Не удалось загрузить диалоги. Попробуйте снова.' }
  , 'supportChat.errors.thread': { ka: 'შეტყობინებების ჩატვირთვა ვერ მოხერხდა.', en: 'Could not load this conversation.', ru: 'Не удалось загрузить этот диалог.' }
  , 'supportChat.errors.create': { ka: 'შეტყობინება ვერ შეიქმნა. შეამოწმე ველები და სცადე ხელახლა.', en: 'Could not create the conversation. Check the fields and try again.', ru: 'Не удалось создать диалог. Проверьте поля и попробуйте снова.' }
  , 'supportChat.errors.reply': { ka: 'პასუხი ვერ გაიგზავნა. სცადე ხელახლა.', en: 'Could not send your reply. Please try again.', ru: 'Не удалось отправить ответ. Попробуйте снова.' }
  , 'account.openAdmin': { ka: 'ადმინის პანელის გახსნა', en: 'Open Admin panel', ru: 'Открыть панель администратора' }
  , 'account.openAgent': { ka: 'აგენტის პანელის გახსნა', en: 'Open Agent panel', ru: 'Открыть панель агента' }
  , 'account.openSupport': { ka: 'მხარდაჭერის პანელის გახსნა', en: 'Open Support panel', ru: 'Открыть панель поддержки' }
} as const satisfies Record<string, Record<Language, string>>;

export type TranslationKey = keyof typeof translations;
export const translationKeys = Object.keys(translations) as TranslationKey[];

const LANGUAGE_STORAGE_KEY = 'app_language';
const languages: readonly Language[] = ['ka', 'en', 'ru'];

function normalizeMessage(message: string): string {
  return message.trim().toLocaleLowerCase().replace(/[.!?]+$/, '');
}

const localizedErrorKeys: Record<string, TranslationKey> = {};
for (const key of Object.keys(translations) as TranslationKey[]) {
  if (!key.startsWith('errors.')) continue;
  for (const message of Object.values(translations[key])) {
    localizedErrorKeys[normalizeMessage(message)] = key;
  }
}

function isLanguage(value: string | null): value is Language {
  return value !== null && languages.includes(value as Language);
}

@Injectable({ providedIn: 'root' })
export class LocalizationService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly cookieConsent = inject(CookieConsentService);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly language = signal<Language>('ka');

  constructor() {
    if (this.isBrowser) {
      try {
        if (this.cookieConsent.hasConsent('functional')) {
          const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
          if (isLanguage(savedLanguage)) this.language.set(savedLanguage);
        } else {
          window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
        }
      } catch (error) {
        console.error('Unable to access the saved language preference.', error);
        this.cookieConsent.persistenceError.set(true);
      }
    }
    this.document.documentElement.lang = this.language();
    this.document.title = this.t('app.title');
  }

  setLanguage(language: Language): void {
    this.language.set(language);
    this.document.documentElement.lang = language;
    this.document.title = this.t('app.title');
    if (this.cookieConsent.hasConsent('functional')) this.persistLanguagePreference();
    else this.clearLanguagePreference();
  }

  persistLanguagePreference(): boolean {
    if (!this.isBrowser || !this.cookieConsent.hasConsent('functional')) return false;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, this.language());
      return true;
    } catch (error) {
      console.error('Unable to save the language preference.', error);
      this.cookieConsent.persistenceError.set(true);
      return false;
    }
  }

  clearLanguagePreference(): void {
    if (!this.isBrowser) return;
    try {
      window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
    } catch (error) {
      console.error('Unable to remove the saved language preference.', error);
      this.cookieConsent.persistenceError.set(true);
    }
  }

  t(key: TranslationKey): string {
    return translations[key][this.language()];
  }

  format(key: TranslationKey, values: Record<string, string | number>): string {
    return Object.entries(values).reduce(
      (message, [name, value]) => message.replaceAll(`{${name}}`, String(value)),
      this.t(key)
    );
  }

  listingStatusName(status: string | null | undefined): string {
    const keyByStatus: Record<string, TranslationKey> = {
      Draft: 'status.draft',
      Pending: 'status.pending',
      Active: 'status.active',
      Reserved: 'status.reserved',
      Sold: 'status.sold',
      Rented: 'status.rented',
      Expired: 'status.expired',
      Rejected: 'status.rejected',
      Archived: 'status.archived'
    };
    const key = status ? keyByStatus[status] : undefined;
    return key ? this.t(key) : status ?? '—';
  }

  vipLevelName(level: string | null | undefined): string {
    const keyByLevel: Record<string, TranslationKey> = {
      Basic: 'vip.basic',
      Bronze: 'vip.bronze',
      Silver: 'vip.silver',
      Gold: 'vip.gold',
      Platinum: 'vip.platinum',
      Diamond: 'vip.diamond'
    };
    const key = level ? keyByLevel[level] : undefined;
    return key ? this.t(key) : level ?? '—';
  }

  propertyTypeName(value: string | null | undefined): string {
    const keyByType: Record<string, TranslationKey> = {
      Apartment: 'catalog.apartment',
      House: 'catalog.house',
      Cottage: 'catalog.cottage',
      Commercial: 'catalog.commercial',
      Office: 'catalog.office',
      Warehouse: 'catalog.warehouse',
      Hotel: 'catalog.hotel',
      Garage: 'catalog.garage',
      Land: 'catalog.land',
      Other: 'catalog.other'
    };
    const key = value
      ? Object.entries(keyByType).find(([type]) => type.toLowerCase() === value.toLowerCase())?.[1]
      : undefined;
    return key ? this.t(key) : value ?? this.t('catalog.property');
  }

  conditionName(value: string | null | undefined): string {
    if (value === 'NewBuild') return this.t('condition.newBuild');
    if (value === 'OldBuild') return this.t('condition.oldBuild');
    return value ?? '—';
  }

  dealTypeName(value: string | null | undefined): string {
    const keyByType: Record<string, TranslationKey> = {
      Sale: 'catalog.forSale',
      Rent: 'catalog.forRent',
      DailyRent: 'catalog.dailyRent',
      Pledge: 'catalog.pledge',
      Installment: 'catalog.installment',
      Exchange: 'catalog.exchange',
      RentToOwn: 'catalog.rentToOwn',
      Lease: 'catalog.lease',
      OffPlan: 'catalog.offPlan',
      RoomRent: 'catalog.roomRent'
    };
    const key = value
      ? Object.entries(keyByType).find(([type]) => type.toLowerCase() === value.toLowerCase())?.[1]
      : undefined;
    if (key) return this.t(key);
    return value ?? this.t('catalog.property');
  }

  roleName(role: string | null | undefined): string {
    const normalized = role?.trim().toLocaleLowerCase();
    if (!normalized || ['user', 'customer', 'მომხმარებელი'].includes(normalized)) {
      return this.t('account.defaultUser');
    }
    if (['admin', 'administrator', 'ადმინისტრატორი'].includes(normalized)) {
      return this.t('account.admin');
    }
    if (['seller', 'გამყიდველი'].includes(normalized)) {
      return this.t('account.seller');
    }
    if (['agent', 'აგენტი'].includes(normalized)) {
      return this.t('account.agent');
    }
    if (['support', 'მხარდაჭერა'].includes(normalized)) {
      return this.t('account.support');
    }
    return role ?? this.t('account.defaultUser');
  }

  apiError(error: HttpErrorResponse, fallback: TranslationKey): string {
    return apiErrorMessage(error, this.t(fallback), {
      network: this.t('errors.network'),
      conflict: this.t('errors.emailExists'),
      translate: message => this.translateServerMessage(message)
    });
  }

  translateServerMessage(message: string): string {
    const normalized = normalizeMessage(message);
    const messageKeys: Record<string, TranslationKey> = {
      'this email is already registered': 'errors.emailExists',
      'email is already registered': 'errors.emailExists',
      'an account with this email already exists': 'errors.emailExists',
      'ამ ელფოსტით ანგარიში უკვე არსებობს': 'errors.emailExists',
      'аккаунт с таким адресом электронной почты уже существует': 'errors.emailExists',
      'invalid email or password': 'errors.loginInvalid',
      'invalid credentials': 'errors.loginInvalid',
      'the email or password is incorrect': 'errors.loginInvalid',
      'invalid verification code': 'errors.codeInvalid',
      'verification code is invalid': 'errors.codeInvalid',
      'the code is incorrect': 'errors.codeInvalid',
      'user not found': 'errors.identifierMissing',
      'email or phone number not found': 'errors.identifierMissing'
    };
    const key = messageKeys[normalized] ?? localizedErrorKeys[normalized];
    return key ? this.t(key) : message;
  }
}