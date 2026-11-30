export const siteInfoPages = {
    about: {
        title: 'sitePage.about.title',
        intro: 'sitePage.about.intro',
        sections: [
            { title: 'sitePage.about.section1.title', body: 'sitePage.about.section1.body' },
            { title: 'sitePage.about.section2.title', body: 'sitePage.about.section2.body' }
        ]
    },
    help: {
        title: 'sitePage.help.title',
        intro: 'sitePage.help.intro',
        sections: [
            { title: 'sitePage.help.section1.title', body: 'sitePage.help.section1.body' },
            { title: 'sitePage.help.section2.title', body: 'sitePage.help.section2.body' },
            { title: 'sitePage.help.section3.title', body: 'sitePage.help.section3.body' }
        ]
    },
    contact: {
        title: 'sitePage.contact.title',
        intro: 'sitePage.contact.intro',
        sections: []
    },
    terms: {
        title: 'sitePage.terms.title',
        intro: 'sitePage.terms.intro',
        notice: 'sitePage.terms.notice',
        sections: [
            { title: 'sitePage.terms.section1.title', body: 'sitePage.terms.section1.body' },
            { title: 'sitePage.terms.section2.title', body: 'sitePage.terms.section2.body' },
            { title: 'sitePage.terms.section3.title', body: 'sitePage.terms.section3.body' }
        ]
    },
    privacy: {
        title: 'sitePage.privacy.title',
        intro: 'sitePage.privacy.intro',
        notice: 'sitePage.privacy.notice',
        sections: [
            { title: 'sitePage.privacy.section1.title', body: 'sitePage.privacy.section1.body' },
            { title: 'sitePage.privacy.section2.title', body: 'sitePage.privacy.section2.body' },
            { title: 'sitePage.privacy.section3.title', body: 'sitePage.privacy.section3.body' }
        ]
    }
};
export function isSiteInfoPageKey(value) {
    return typeof value === 'string' && Object.prototype.hasOwnProperty.call(siteInfoPages, value);
}
