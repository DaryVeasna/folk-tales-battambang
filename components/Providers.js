'use client';
import { createContext, useContext, useEffect, useState } from 'react';

const dict = {
  en: {
    home: 'Home', login: 'Log in', signup: 'Sign up', contribute: 'Contribute',
    title: 'Viral Khmer Slang', explore: 'Explore', practice: 'Practice', review: 'Review',
    trending: 'Trending', fun: 'Fun', convenient: 'Convenient',
    myEntries: 'My entries', logout: 'Log out',
    slang: 'Slang', description: 'Description', contributor: 'Contributor', place: 'Place',
    khmerTranslation: 'Khmer translation',
    viewDetail: 'view detail', searchPlaceholder: 'Search a word', noResults: 'No results found',
    prev: '← Prev', next: 'Next →', back: '← Back', edit: 'Edit',
    status_pending: 'Processing...', status_published: 'Done', status_returned: 'Returned',
    noEntriesYet: "You haven't contributed anything yet.", addEntry: 'Add an entry',
    // home phrases
    phrase1: 'Used by thousands of Cambodian younger generation',
    phrase2: 'Everyday in every way, slang is increasing!',
    phrase3: 'Join us to catch up new trends and wordings',
    // practice
    quizPrompt: 'What does this slang mean?', quizQuestion: 'Question',
    quizFinished: 'Finished!', quizScore: 'You scored', quizPlayAgain: 'Play again',
    quizSeeScore: 'See score', quizNext: 'Next', quizLoading: 'Loading...',
    // review
    fieldTitleKm: 'Khmer title', fieldTitle: 'English title (optional)',
    fieldKhmer: 'Khmer description', fieldDescEn: 'English description (optional)',
    // footer
    footerAbout: 'A community-built collection of the words Cambodians are actually using right now, interviewed by real college students.',
    footerStatus: 'Community-powered',
    footerExplore: 'Explore',
    footerBrowse: 'Browse slang',
    footerPractice: 'Practice',
    footerJoin: 'Join in',
    footerNote: 'Slang moves fast. Help us keep up, one word at a time.',
    footerLogin: 'Log in', footerSignup: 'Sign up', footerMyEntries: 'My entries',
    footerHome: 'Home',
        // auth pages
    email: 'Email', password: 'Password',
    noAccount: 'No account?', haveAccount: 'Have an account?',
    errInvalidLogin: 'Invalid email or password',
    errSignup: 'Could not create account. Try a different email or a longer password.',
    // contribute / edit form
    fieldTitle: 'Title', fieldKhmer: 'Khmer description', fieldYear: 'Year', fieldPhoto: 'Photo',
    errRequired: 'This field is required',
    errMax: 'Must be {n} characters or fewer',
    errYear4: 'Year must be exactly 4 digits',
    errYearRange: 'Year must be between {min} and {max}',
    errPhotoRequired: 'Photo is required',
    errPhotoType: 'Photo must be JPEG, PNG, or WebP',
    errPhotoSize: 'Photo must be 5 MB or smaller',
    errSession: 'Your session expired. Please log in again.',
    errUpload: "The photo couldn't be uploaded. Check the file and try again.",
    errNotSaved: "That change wasn't saved",
    errEntryNotSaved: "Your entry couldn't be saved. Please try again.",
    errGeneric: 'Something went wrong. Please try again.',
    needLoginContribute: 'You need to be logged in to contribute an entry.',
    needLoginEdit: 'You need to be logged in to edit an entry.',
    processing: 'Contribution is processing, one moment...',
    viewMyEntries: 'View my entries',
    formTitleNew: 'Contribute an entry', formTitleEdit: 'Edit entry',
    formSubNew: 'Add a Khmer slang entry to the archive.', formSubEdit: 'Update this entry.',
    photoHintEdit: 'Optional. Leave empty to keep the current photo.',
    saving: 'Saving…', saveChanges: 'Save changes', submitEntry: 'Submit entry',
    // review queue
    reviewQueue: 'Review queue',
    reviewNotReviewer: 'Only reviewers can open this page.',
    reviewLoadFailed: 'Oops, technical issue... Try again later',
    reviewEmpty: 'No entries waiting for review.',
    reviewTitle: 'Title', reviewSubmitted: 'Submitted',
    reviewPublish: 'Publish', reviewReturn: 'Return',
    fieldTitleKm: 'Khmer title',
    fieldTitle: 'English title',
    fieldKhmer: 'Khmer description',
    fieldDescEn: 'Description',
    fieldYear: 'Year', fieldPhoto: 'Photo',
    errMax: 'Must be {n} characters or fewer',
    saveChanges: 'Save changes',
    confirmDelete: "Delete this entry? This can't be undone.",
    deleting: 'Deleting…',
    thatChangeWasntSaved: "That change wasn't saved",
    couldNotLoadEntries: 'Could not load entries.',
    notEnoughEntries: 'Not enough entries to practice yet. At least 4 are needed.',
    canOnlyEditOwnEntries: 'You can only edit entries you added.',
    backToEntry: '← Back to the entry',
    delete: 'Delete',
    chooseFile: 'Choose file',
    noFileChosen: 'No file chosen',
    selectedFile: 'Selected: {name}',
  },
  km: {
    home: 'ទំព័រដើម', login: 'ចូលគណនី', signup: 'ចុះឈ្មោះ', contribute: 'ចូលរួមចំណែក',
    title: 'ពាក្យផ្សារខ្មែរពេញនិយម', explore: 'ស្វែងរក', practice: 'អនុវត្ត',
    trending: 'កំពុងពេញនិយម', fun: 'កំសាន្ត', convenient: 'ងាយស្រួល',
    myEntries: 'ការចូលរួមរបស់ខ្ញុំ', logout: 'ចាកចេញ',
    slang: 'ពាក្យផ្សារ', description: 'ការពិពណ៌នា', contributor: 'អ្នកចូលរួម', place: 'ទីកន្លែង',
    khmerTranslation: 'ការបកប្រែជាភាសាខ្មែរ',
    viewDetail: 'មើលលម្អិត', review: 'សំណើ',
    searchPlaceholder: 'ស្វែងរកពាក្យ', noResults: 'រកមិនឃើញលទ្ធផល',
    prev: '← មុន', next: 'បន្ទាប់ →', back: '← ត្រឡប់ក្រោយ', edit: 'កែសម្រួល',
    status_pending: 'កំពុងដំណើរការ...', status_published: 'រួចរាល់', status_returned: 'បានបញ្ជូនត្រឡប់',
    noEntriesYet: 'អ្នកមិនទាន់បានចូលរួមអ្វីទេ', addEntry: 'បន្ថែមពាក្យថ្មី',
    // home phrases (drafts: please proofread)
    phrase1: 'ប្រើប្រាស់ដោយយុវជនខ្មែររាប់ពាន់នាក់',
    phrase2: 'រាល់ថ្ងៃ គ្រប់បែបយ៉ាង ពាក្យផ្សារកាន់តែកើនឡើង!',
    phrase3: 'ចូលរួមជាមួយយើង ដើម្បីតាមទាន់និន្នាការ និងពាក្យថ្មីៗ',
    // practice
    quizPrompt: 'តើពាក្យផ្សារនេះមានន័យថាអ្វី?', quizQuestion: 'សំណួរ',
    quizFinished: 'ចប់ហើយ!', quizScore: 'ពិន្ទុរបស់អ្នក', quizPlayAgain: 'លេងម្តងទៀត',
    quizSeeScore: 'មើលពិន្ទុ', quizNext: 'បន្ទាប់', quizLoading: 'កំពុងផ្ទុក...',
    // footer (drafts: please proofread)
    footerAbout: 'បណ្តុំពាក្យផ្សារដែលជនជាតិកម្ពុជាកំពុងប្រើពិតៗនៅពេលនេះ ដែលបានសម្ភាសន៍ដោយនិស្សិតពិតៗ។',
    footerStatus: 'ដំណើរការដោយសហគមន៍',
    footerExplore: 'ស្វែងរក',
    footerBrowse: 'រកមើលពាក្យផ្សារ',
    footerPractice: 'អនុវត្ត',
    footerJoin: 'ចូលរួម',
    footerNote: 'ពាក្យផ្សារប្រែប្រួលលឿន។ សូមជួយយើងតាមទាន់ ម្តងមួយពាក្យ។',
    footerLogin: 'ចូលគណនី', footerSignup: 'ចុះឈ្មោះ', footerMyEntries: 'ការចូលរួមរបស់ខ្ញុំ',
    footerHome: 'ទំព័រដើម',
        // auth pages
    email: 'អ៊ីមែល', password: 'ពាក្យសម្ងាត់',
    noAccount: 'មិនទាន់មានគណនីមែនទេ?', haveAccount: 'មានគណនីរួចហើយមែនទេ?',
    errInvalidLogin: 'អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ',
    errSignup: 'មិនអាចបង្កើតគណនីបានទេ។ សូមសាកល្បងអ៊ីមែលផ្សេង ឬពាក្យសម្ងាត់វែងជាងនេះ។',
    // contribute / edit form
    fieldTitle: 'ចំណងជើង', fieldKhmer: 'ការពិពណ៌នាជាភាសាខ្មែរ', fieldYear: 'ឆ្នាំ', fieldPhoto: 'រូបភាព',
    errRequired: 'ត្រូវបំពេញចាំបាច់',
    errMax: 'ត្រូវមានចំនួនមិនលើស {n} តួអក្សរ',
    errYear4: 'ឆ្នាំត្រូវមាន ៤ ខ្ទង់ពិតប្រាកដ',
    errYearRange: 'ឆ្នាំត្រូវនៅចន្លោះ {min} និង {max}',
    errPhotoRequired: 'ត្រូវការរូបថត',
    errPhotoType: 'រូបថតត្រូវជា JPEG, PNG ឬ WebP',
    errPhotoSize: 'រូបថតត្រូវមានទំហំ ៥ MB ឬតូចជាងនេះ',
    errSession: 'សម័យប្រើប្រាស់បានផុតកំណត់។ សូមចូលគណនីម្តងទៀត។',
    errUpload: 'មិនអាចបញ្ចូលរូបថតបានទេ។ សូមពិនិត្យឯកសារ ហើយសាកល្បងម្តងទៀត។',
    errNotSaved: 'ការផ្លាស់ប្តូរមិនត្រូវបានរក្សាទុកទេ',
    errEntryNotSaved: 'មិនអាចរក្សាទុកការចូលរួមរបស់អ្នកបានទេ។ សូមសាកល្បងម្តងទៀត។',
    errGeneric: 'មានបញ្ហាកើតឡើង។ សូមសាកល្បងម្តងទៀត។',
    needLoginContribute: 'អ្នកត្រូវចូលគណនីដើម្បីចូលរួមបន្ថែមពាក្យ។',
    needLoginEdit: 'អ្នកត្រូវចូលគណនីដើម្បីកែសម្រួលពាក្យ។',
    processing: 'កំពុងដំណើរការការចូលរួមរបស់អ្នក សូមរង់ចាំបន្តិច...',
    viewMyEntries: 'មើលការចូលរួមរបស់ខ្ញុំ',
    formTitleNew: 'បន្ថែមពាក្យថ្មី', formTitleEdit: 'កែសម្រួលពាក្យ',
    formSubNew: 'បន្ថែមពាក្យផ្សារខ្មែរទៅក្នុងបណ្ណសារ។', formSubEdit: 'កែសម្រួលពាក្យនេះ។',
    photoHintEdit: 'ជាជម្រើស។ទុកទំនេរ ដើម្បីរក្សារូបថតបច្ចុប្បន្ន។',
    saving: 'កំពុងរក្សាទុក…', saveChanges: 'រក្សាទុកការផ្លាស់ប្តូរ', submitEntry: 'ដាក់ស្នើពាក្យ',
    fieldTitleKm: 'ចំណងជើងជាភាសាខ្មែរ', fieldTitle: 'ចំណងជើងជាភាសាអង់គ្លេស (ជាជម្រើស)',
    fieldKhmer: 'ការពិពណ៌នាជាភាសាខ្មែរ', fieldDescEn: 'ការពិពណ៌នាជាភាសាអង់គ្លេស (ជាជម្រើស)',
    // review queue
    reviewQueue: 'បញ្ជីរង់ចាំត្រួតពិនិត្យ',
    reviewNotReviewer: 'មានតែអ្នកត្រួតពិនិត្យប៉ុណ្ណោះដែលអាចបើកទំព័រនេះបាន។',
    reviewLoadFailed: 'អូ មានបញ្ហាបច្ចេកទេស... សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ',
    reviewEmpty: 'មិនមានពាក្យដែលកំពុងរង់ចាំត្រួតពិនិត្យទេ។',
    reviewTitle: 'ចំណងជើង', reviewSubmitted: 'ថ្ងៃដាក់ស្នើ',
    reviewPublish: 'បង្ហោះ', reviewReturn: 'បញ្ជូនទៅវិញ',
    fieldTitleKm: 'ចំណងជើងជាភាសាខ្មែរ',
    fieldTitle: 'ចំណងជើងជាភាសាអង់គ្លេស (ជាជម្រើស)',
    fieldKhmer: 'ការពិពណ៌នាជាភាសាខ្មែរ',
    fieldDescEn: 'ការពិពណ៌នាជាភាសាអង់គ្លេស (ជាជម្រើស)',
    fieldYear: 'ឆ្នាំ', fieldPhoto: 'រូបភាព',
    errMax: 'ត្រូវមានចំនួនមិនលើស {n} តួអក្សរ',
    saveChanges: 'រក្សាទុកការផ្លាស់ប្តូង',
    confirmDelete: 'លុបពាក្យនេះ? មិនអាចបន្តលើកឡើងបានទេ។',
    deleting: 'កំពុងលុប…',
    thatChangeWasntSaved: 'ការផ្លាស់ប្តូរមិនត្រូវបានរក្សាទុកទេ។',
    couldNotLoadEntries: 'មិនអាចផ្ទុកការចូលរួមបានទេ។',
    notEnoughEntries: 'មិនមានពាក្យអាចស្វែងរកទេទៅប្រើរូបកំណត់។ ត្រូវតែមានអនុញ្ញាតិហើយ។',
    canOnlyEditOwnEntries: 'អ្នកអាចកែសម្រួលជាមួយពាក្យដែលអ្នកបានបន្ថែមទេ។',
    backToEntry: '← ត្រលប់ក្រោយទៅកាន់ពាក្យ',
    delete: 'លុប',
    chooseFile: 'ជ្រើសរូបភាព',
    noFileChosen: 'មិនមានឯកសារដែលបានជ្រើស',
    selectedFile: 'បានជ្រើស: {name}',
  },
};

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function Providers({ children }) {
  const [theme, setTheme] = useState('light');
  const [lang, setLang] = useState('km');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'light');
    setLang(localStorage.getItem('lang') || 'km');
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
  };

  const toggleLang = () => {
    const next = lang === 'en' ? 'km' : 'en';
    setLang(next);
    document.documentElement.lang = next;
    localStorage.setItem('lang', next);
  };

  const t = (key, params = {}) => {
    let text = dict[lang][key] ?? key;
    Object.entries(params).forEach(([k, v]) => {
      text = text.replace(new RegExp(`{${k}}`, 'g'), String(v));
    });
    return text;
  };

  return <Ctx.Provider value={{ theme, lang, t, toggleTheme, toggleLang }}>{children}</Ctx.Provider>;
}