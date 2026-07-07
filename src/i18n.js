// Every visible string in the app lives here. Add a language by adding one more
// top-level key with the same shape as "en".
export const translations = {
  en: {
    appName: 'Nagar Sahayak',
    tagline: 'Report a civic issue in your area',
    langToggleLabel: 'हिंदी',

    steps: ['Category', 'Details', 'Done'],

    // Category screen
    categoryTitle: 'What is the issue?',
    categorySubtitle: 'Pick the category that best matches what you saw',
    categories: {
      pothole: 'Pothole',
      garbage: 'Garbage / Waste',
      streetlight: 'Broken Streetlight',
      water: 'Water Leakage',
      drainage: 'Blocked Drainage',
      stray: 'Stray Animal',
      tree: 'Fallen Tree / Branch',
      other: 'Something Else'
    },
    next: 'Next',

    // Details screen
    detailsTitle: 'Tell us more',
    detailsSubtitle: 'A short description helps us route this faster',
    descriptionLabel: 'Description',
    descriptionPlaceholder: 'e.g. Large pothole near the bus stop, been there for 2 weeks',
    photoLabel: 'Add a photo (optional)',
    photoButton: 'Choose photo',
    photoChange: 'Change photo',
    photoRemove: 'Remove',
    voiceLabel: 'Or speak instead (optional)',
    voiceStart: 'Tap to speak',
    voiceStop: 'Listening… tap to stop',
    voiceUnsupported: 'Voice input is not supported in this browser',
    locationLabel: 'Location note (optional)',
    locationPlaceholder: 'e.g. Near Ganesh Chowk, opposite pharmacy',
    back: 'Back',
    submit: 'Submit Report',
    errorRequired: 'Please add a short description before submitting',

    // Confirmation screen
    confirmationTitle: 'Report filed',
    confirmationSubtitle: 'Thank you. Your issue has been recorded.',
    referenceLabel: 'Reference ID',
    referenceHint: 'Save this ID to track your report',
    submittedCategory: 'Category',
    submittedOn: 'Filed on',
    newReport: 'File another report',
    offlineNotice: 'You were offline — this will sync when you\u2019re back online.',
    queuedNotice: 'Saved on this device. Pending sync.',

    // Submissions list (full page)
    viewSubmissions: 'Your Submissions',
    submissionsTitle: 'Your Submissions',
    submissionsSubtitle: 'Reports are stored on this device and sync automatically.',
    submissionsEmpty: 'You haven\u2019t filed any reports yet.',
    submissionsEmptyHint: 'Reports you file will show up here.',
    syncedLabel: 'Synced',
    pendingLabel: 'Pending sync'
  },

  hi: {
    appName: 'नगर सहायक',
    tagline: 'अपने क्षेत्र की समस्या दर्ज करें',
    langToggleLabel: 'English',

    steps: ['श्रेणी', 'विवरण', 'पूर्ण'],

    categoryTitle: 'समस्या क्या है?',
    categorySubtitle: 'वह श्रेणी चुनें जो आपने देखी उससे सबसे मेल खाती हो',
    categories: {
      pothole: 'गड्ढा',
      garbage: 'कचरा / गंदगी',
      streetlight: 'खराब स्ट्रीट लाइट',
      water: 'पानी का रिसाव',
      drainage: 'बंद नाली',
      stray: 'आवारा पशु',
      tree: 'गिरा हुआ पेड़ / डाली',
      other: 'अन्य समस्या'
    },
    next: 'आगे बढ़ें',

    detailsTitle: 'अधिक जानकारी दें',
    detailsSubtitle: 'संक्षिप्त विवरण से समस्या जल्दी हल होती है',
    descriptionLabel: 'विवरण',
    descriptionPlaceholder: 'जैसे: बस स्टॉप के पास बड़ा गड्ढा, 2 हफ्तों से है',
    photoLabel: 'फ़ोटो जोड़ें (वैकल्पिक)',
    photoButton: 'फ़ोटो चुनें',
    photoChange: 'फ़ोटो बदलें',
    photoRemove: 'हटाएं',
    voiceLabel: 'या बोलकर बताएं (वैकल्पिक)',
    voiceStart: 'बोलने के लिए टैप करें',
    voiceStop: 'सुन रहा है… रोकने के लिए टैप करें',
    voiceUnsupported: 'इस ब्राउज़र में आवाज़ इनपुट उपलब्ध नहीं है',
    locationLabel: 'स्थान संबंधी टिप्पणी (वैकल्पिक)',
    locationPlaceholder: 'जैसे: गणेश चौक के पास, फार्मेसी के सामने',
    back: 'वापस',
    submit: 'रिपोर्ट सबमिट करें',
    errorRequired: 'कृपया सबमिट करने से पहले एक संक्षिप्त विवरण जोड़ें',

    confirmationTitle: 'रिपोर्ट दर्ज हुई',
    confirmationSubtitle: 'धन्यवाद। आपकी समस्या दर्ज कर ली गई है।',
    referenceLabel: 'संदर्भ आईडी',
    referenceHint: 'ट्रैक करने के लिए यह आईडी सुरक्षित रखें',
    submittedCategory: 'श्रेणी',
    submittedOn: 'दर्ज तिथि',
    newReport: 'नई रिपोर्ट दर्ज करें',
    offlineNotice: 'आप ऑफ़लाइन थे — नेटवर्क वापस आने पर यह सिंक हो जाएगा।',
    queuedNotice: 'इस डिवाइस पर सुरक्षित। सिंक होना बाकी है।',

    viewSubmissions: 'आपकी रिपोर्ट्स',
    submissionsTitle: 'आपकी रिपोर्ट्स',
    submissionsSubtitle: 'रिपोर्ट्स इस डिवाइस पर सुरक्षित हैं और अपने आप सिंक होती हैं।',
    submissionsEmpty: 'आपने अभी तक कोई रिपोर्ट दर्ज नहीं की है।',
    submissionsEmptyHint: 'आपकी दर्ज की गई रिपोर्ट्स यहां दिखाई देंगी।',
    syncedLabel: 'सिंक हो गया',
    pendingLabel: 'सिंक होना बाकी'
  }
}

export const languages = Object.keys(translations)
