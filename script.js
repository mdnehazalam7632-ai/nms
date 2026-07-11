/**
 * ==========================================================================
 * NMS NIYAZ MULTI SERVICES - TRANSLATIONAL METADATA CORE DATA ENGINE
 * ==========================================================================
 */

const CONFIG = {
    whatsappNumber: "918002991019",
    emailRecipient: "nmsniyazmultiservices@gmail.com"
};

const CATEGORIES = [
    { id: "all", hi: "सभी सेवाएँ", en: "All Services" },
    { id: "gov-services", hi: "सरकारी सेवाएँ", en: "Government Services" },
    { id: "gov-schemes", hi: "सरकारी योजनाएँ", en: "Government Schemes" },
    { id: "banking", hi: "बैंकिंग एवं फाइनेंस", en: "Banking & Finance" },
    { id: "insurance", hi: "बीमा सेवाएँ", en: "Insurance" },
    { id: "education", hi: "शिक्षा एवं फॉर्म", en: "Education" },
    { id: "travel", hi: "यात्रा टिकट बुकिंग", en: "Travel Services" },
    { id: "utility", hi: "उपयोगिता बिल भुगतान", en: "Utility Services" },
    { id: "business", hi: "बिजनेस सेवाएँ", en: "Business Services" },
    { id: "document", hi: "ऑनलाइन एवं दस्तावेज़", en: "Online & Document Services" }
];

// Complete 110 Real Database Representation Matrix Mapping Arrays
const SERVICES_DATA = [
    // CATEGORY 1: GOVERNMENT SERVICES (1 to 25)
    { num: 1, cat: "gov-services", hi: "आधार नया/अपडेट", en: "Aadhaar New/Update", descHi: "नए आधार कार्ड पंजीकरण की जानकारी और सुधार/बायोमेट्रिक विवरण अपडेट करने की मार्गदर्शन सेवा।", descEn: "Information processing metrics and step-by-step procedural assistance workflows for fresh enrollments or demographic corrections.", docsHi: ["पहचान का प्रमाण", "पते का प्रमाण", "जन्म तिथि दस्तावेज"], docsEn: ["Proof of Identity", "Proof of Address", "Date of Birth Document"], noteHi: "मूल दस्तावेज सत्यापन भौतिक केंद्रों पर अनिवार्य है।", noteEn: "Physical document validation procedures apply directly at designated points." },
    { num: 2, cat: "gov-services", hi: "पैन कार्ड आवेदन", en: "PAN Card Apply", descHi: "आयकर विभाग द्वारा जारी किया जाने वाला नया स्थाई खाता संख्या (PAN) कार्ड प्राप्त करने की प्रक्रिया।", descEn: "Processing frameworks for allocation of a new Permanent Account Number issued by the IT department.", docsHi: ["आधार कार्ड", "पासपोर्ट साइज फोटो", "हस्ताक्षर नमूना"], docsEn: ["Identity Reference", "Passport Size Photos", "Signature Specimen"], noteHi: "18 वर्ष से कम आयु के लिए अभिभावक के दस्तावेज आवश्यक हैं।", noteEn: "Minor applicants require mandatory parent verification tracking links." },
    { num: 3, cat: "gov-services", hi: "पैन कार्ड सुधार", en: "PAN Correction", descHi: "विद्यमान पैन कार्ड में नाम, जन्म तिथि, फोटो या पिता के नाम की गलतियों को सही करने की ऑनलाइन प्रक्रिया।", descEn: "Systemic adjustments for correcting typographic mismatches in name, birthdate, or structural registry markers.", docsHi: ["पुराना पैन कार्ड संख्या", "सही विवरण का सरकारी प्रमाण", "आधार कार्ड"], docsEn: ["Existing PAN Copy", "Valid Supporting Identity", "Aadhaar Link Reference"], noteHi: "सुधार के लिए पुराने डेटा और नए डेटा का मिलान आवश्यक है।", noteEn: "Data structure updates require absolute verification metrics alignment." },
    { num: 4, cat: "gov-services", hi: "वoter ID आवेदन", en: "Voter ID Apply", descHi: "भारतीय निर्वाचन आयोग के पोर्टल पर नए मतदाता पहचान पत्र के लिए नाम दर्ज कराने की प्रक्रिया।", descEn: "Structural client registration steps to add eligible citizen profiles to the national electoral rolls system.", docsHi: ["आयु प्रमाण (18+)", "निवास का दस्तावेजी प्रमाण", "पासपोर्ट फोटो"], docsEn: ["Age Validation (18+)", "Address Verification", "Recent Passport Photograph"], noteHi: "आवेदन के बाद बीएलओ द्वारा भौतिक रूप से सत्यापन किया जाता है।", noteEn: "Local Booth Level Officers execute verification audits post submission." },
    { num: 5, cat: "gov-services", hi: "वoter ID सुधार", en: "Voter ID Correction", descHi: "वोटर लिस्ट में नाम, पता, फोटो, आयु या विधानसभा क्षेत्र बदलने संबंधी सुधार सहायता।", descEn: "Electoral register data maintenance services for updates, shifts, or corrections.", docsHi: ["पुरानी वोटर आईडी संख्या", "सही जानकारी का कानूनी प्रमाण"], docsEn: ["Voter ID Card Number", "Supporting Legal Attestation"], noteHi: "संशोधित कार्ड डाक द्वारा अथवा डिजिटल रूप से डाउनलोड किया जा सकता है।", noteEn: "Revised credentials route via postal networks or certified downloads." },
    { num: 6, cat: "gov-services", hi: "पासपोर्ट आवेदन", en: "Passport Apply", descHi: "विदेश यात्रा के लिए नए सामान्य पासपोर्ट आवेदन हेतु स्लॉट बुकिंग और फॉर्म भरने की सुविधा।", descEn: "Operational appointment architecture setup and submission routines for standard new Indian passport issuance.", docsHi: ["मैट्रिकुलेशन सर्टिफिकेट", "पते का आधार लिंक प्रमाण", "बैंक पासबुक"], docsEn: ["10th Grade Marksheet", "Aadhaar Linked Address Proof", "Bank Statement"], noteHi: "पासपोर्ट सेवा केंद्र पर बायोमेट्रिक्स के लिए स्वयं उपस्थित होना अनिवार्य है।", noteEn: "Physical structural appearance at Passport Seva Kendra is mandatory." },
    { num: 7, cat: "gov-services", hi: "ड्राइविंग लाइसेंस", en: "Driving Licence", descHi: "लर्निंग लाइसेंस के बाद पक्के ड्राइविंग लाइसेंस के लिए ऑनलाइन आवेदन एवं टेस्ट स्लॉट आवंटन प्रक्रिया।", descEn: "Transition framework execution to obtain a permanent motor vehicle driving authorization license tracking module.", docsHi: ["लर्निंग लाइसेंस नंबर", "मेडिकल सर्टिफिकेट फॉर्म 1A", "वाहन वर्ग विवरण"], docsEn: ["Learning Licence Number", "Medical Fitness Certificate 1A", "Vehicle Segment Code"], noteHi: "परिवहन विभाग के कार्यालय में ड्राइविंग टेस्ट पास करना आवश्यक है।", noteEn: "Passing the physical driving operational track examination at RTO is mandatory." },
    { num: 8, cat: "gov-services", hi: "लर्निंग लाइसेंस", en: "Learning Licence", descHi: "ड्राइविंग लाइसेंस का प्रथम चरण, जिसके अंतर्गत शुरुआती शिक्षार्थी लाइसेंस का ऑनलाइन फॉर्म भरा जाता है।", descEn: "Primary framework application routines for allocation of the foundational temporary driving instructional permit.", docsHi: ["आयु प्रमाण पत्र", "पता प्रमाण पत्र", "फोटो"], docsEn: ["Age Certificate Verification", "Address Proof Details", "Photographs"], noteHi: "कंप्यूटर आधारित यातायात नियमों के टेस्ट की तैयारी आवश्यक है।", noteEn: "Online multi-choice computer traffic sign testing routines are applicable." },
    { num: 9, cat: "gov-services", hi: "DL नवीनीकरण", en: "DL Renewal", descHi: "समय सीमा समाप्त हो चुके ड्राइविंग लाइसेंस के नवीनीकरण की विभागीय प्रक्रिया एवं जुर्माना प्रबंधन सूचना।", descEn: "Processing applications to revalidate and extend standard expired driving authorizations.", docsHi: ["मूल पुराना डीएल कार्ड", "अद्यतन मेडिकल प्रमाण पत्र", "आवेदन फॉर्म"], docsEn: ["Original Expired DL Card", "Recent Physical Fitness Record", "Application Forms"], noteHi: "समय सीमा समाप्त होने के एक वर्ष के भीतर आवेदन करने पर टेस्ट से छूट संभव है।", noteEn: "Applications filed within threshold grace periods mitigate retest terms." },
    { num: 10, cat: "gov-services", hi: "RC सेवाएँ", en: "RC Services", descHi: "वाहन पंजीकरण पुस्तिका (RC) के नवीनीकरण, डुप्लिकेट कॉपी प्राप्त करने या पता बदलने की प्रक्रिया।", descEn: "RTO documentation processing framework for vehicle Registration Certificates lifecycle operations.", docsHi: ["वाहन चेसिस नंबर प्रिंट", "पुरानी आरसी कॉपी", "वैध वाहन बीमा"], docsEn: ["Chassis Number Trace", "Existing RC Sheet Copy", "Active Vehicle Insurance"], noteHi: "वाहन पर कोई सक्रिय ट्रैफिक चालान बकाया नहीं होना चाहिए।", noteEn: "Ensure zero pending institutional judicial traffic fines are logged against asset." },
    { num: 11, cat: "gov-services", hi: "वाहन ट्रांसफर", en: "Vehicle Transfer", descHi: "वाहन के स्वामित्व को एक व्यक्ति से दूसरे व्यक्ति के नाम ट्रांसफर (Ownership Transfer) करने की गाइडलाइन।", descEn: "Structural management support for executing vehicular asset legal ownership transfers via proper forms.", docsHi: ["फॉर्म 29 एवं 30", "विक्रेता/क्रेता के आईडी प्रमाण", "एनओसी प्रमाण पत्र"], docsEn: ["Forms 29 & 30", "Seller & Buyer KYC Records", "No Objection Certificate"], noteHi: "अन्य जिलों या राज्यों से ट्रांसफर के लिए NOC अनिवार्य है।", noteEn: "Inter-district transfers strictly necessitate official NOC validation tags." },
    { num: 12, cat: "gov-services", hi: "जन्म प्रमाण पत्र", en: "Birth Certificate", descHi: "नगर निकाय या ब्लॉक स्तर से आधिकारिक नया जन्म प्रमाण पत्र प्राप्त करने की प्रक्रिया संबंधी सहायता।", descEn: "Administrative guidance workflows to register and acquire formal legal birth verification forms.", docsHi: ["अस्पताल का डिस्चार्ज स्लिप", "माता-पिता के आधार कार्ड", "स्थानीय शपथ पत्र"], docsEn: ["Hospital Discharge Summary", "Parents Identity Records", "Local Magistrate Affidavit"], noteHi: "विलंब से पंजीकरण कराने पर अतिरिक्त न्यायालय या मजिस्ट्रेट आदेश की आवश्यकता होती है।", noteEn: "Delayed applications require judicial review orders outside standard thresholds." },
    { num: 13, cat: "gov-services", hi: "मृत्यु प्रमाण पत्र", en: "Death Certificate", descHi: "पारिवारिक लाभों और कानूनी कार्यों के लिए मृत्यु प्रमाण पत्र के ऑनलाइन/ऑफ़लाइन पंजीकरण की मार्गदर्शिका।", descEn: "Operational logging setups to acquire institutional death certification documents.", docsHi: ["अस्पताल डेथ समरी", "श्मशान/कब्रिस्तान रसीद", "मृतक के मूल पहचान पत्र"], docsEn: ["Hospital Medical Cause Sheet", "Cremation Document Reference", "Deceased Identity Proof"], noteHi: "पंजीकरण घटना के 21 दिनों के भीतर कराना अत्यंत सुगम होता है।", noteEn: "Standard regulatory filing exhibits maximum efficiency within 21 days." },
    { num: 14, cat: "gov-services", hi: "विवाह प्रमाण पत्र", en: "Marriage Certificate", descHi: "विवाह के कानूनी पंजीकरण और विवाह प्रमाण पत्र जारी करवाने की सरकारी प्रक्रिया की जानकारी।", descEn: "Procedural framework tracking for official marital status civil registry documentation allocation.", docsHi: ["विवाह का निमंत्रण कार्ड", "शादी की संयुक्त तस्वीरें", "गवाहों के पहचान दस्तावेज"], docsEn: ["Marriage Invitation Layout", "Joint Marital Photographs", "Witness Identity Sets"], noteHi: "दोनों पक्षों के आयु प्रमाणपत्रों में कानूनी सीमा का पालन अनिवार्य है।", noteEn: "Both entities must satisfy global statutory minimal marriage age parameters." },
    { num: 15, cat: "gov-services", hi: "आय प्रमाण पत्र", en: "Income Certificate", descHi: "बिहार आरटीपीएस (RTPS) पोर्टल के माध्यम से आधिकारिक वार्षिक पारिवारिक आय प्रमाण पत्र की आवेदन प्रक्रिया।", descEn: "Regional RTPS revenue operations integration for computing and declaring legal family annual income brackets.", docsHi: ["स्व-घोषणा पत्र", "भूमि लगान रसीद / वेतन पर्ची", "आधार कार्ड"], docsEn: ["Self Declaration Affirmation", "Land Revenue Slip / Salary Record", "Aadhaar Card Reference"], noteHi: "यह प्रमाण पत्र सामान्यतः निर्गत होने की तिथि से 1 वर्ष के लिए मान्य होता है।", noteEn: "This certificate typically retains valid status for exactly 1 year post-issuance." },
    { num: 16, cat: "gov-services", hi: "जाति प्रमाण पत्र", en: "Caste Certificate", descHi: "आरक्षित श्रेणियों (SC/ST/OBC/EBC) के नागरिकों के लिए आधिकारिक जाति प्रमाण पत्र आवेदन की जानकारी।", descEn: "Revenue department channel execution for processing legal community caste declarations.", docsHi: ["पारिवारिक वंशावली / खतियान नकल", "आवेदक का आधार", "शपथ पत्र"], docsEn: ["Family Lineage Records / Khatiyan", "Applicant Aadhaar Profile", "Affidavit"], noteHi: "ओबीसी आवेदकों के लिए क्रीमीलेयर या नॉन-क्रीमीलेयर श्रेणी का निर्धारण आवश्यक है।", noteEn: "Non-Creamy Layer parameters apply specifically for dynamic OBC categories." },
    { num: 17, cat: "gov-services", hi: "निवास प्रमाण पत्र", en: "Residence Certificate", descHi: "बिहार राज्य के अंतर्गत संबंधित पते पर स्थायी या अस्थायी निवास की पुष्टि करने वाला प्रमाण पत्र।", descEn: "State portal application support for securing legitimate residential domicile verification sheets.", docsHi: ["वोटर कार्ड / आधार कार्ड", "बिजली बिल या जमीन दस्तावेज", "फोटो"], docsEn: ["Voter Card / Aadhaar Data", "Electricity Utility Sheet / Land Asset", "Photo"], noteHi: "छात्रों के लिए छात्रवृत्ति और प्रवेश प्रक्रियाओं में यह एक अनिवार्य दस्तावेज है।", noteEn: "Crucial mandatory element required across institutional academic admissions." },
    { num: 18, cat: "gov-services", hi: "EWS प्रमाण पत्र", en: "EWS Certificate", descHi: "सामान्य वर्ग के आर्थिक रूप से कमजोर नागरिकों के लिए 10% आरक्षण हेतु आवश्यक प्रमाण पत्र प्रक्रिया।", descEn: "Financial asset configuration profiling to distribute Economically Weaker Section certs.", docsHi: ["समग्र पारिवारिक आय विवरण", "जमीन का दस्तावेज (खतियान)", "पैन और आधार"], docsEn: ["Total Consolidated Income Sheet", "Land Asset Deeds", "PAN & Aadhaar Sets"], noteHi: "इसमें शहरी एवं ग्रामीण क्षेत्रों के लिए निर्धारित संपत्ति सीमाओं का पालन होता है।", noteEn: "Specific property ceiling algorithms determine evaluation criteria outcomes." },
    { num: 19, cat: "gov-services", hi: "चरित्र प्रमाण पत्र", en: "Character Certificate", descHi: "सरकारी नौकरियों, सीएससी केंद्रों अथवा व्यावसायिक ठेकों के लिए आवश्यक पुलिस सत्यापन रिपोर्ट।", descEn: "Police department verification operations setup to compile clean conduct and background checks.", docsHi: ["स्थानीय वार्ड पार्षद अनुशंसा", "पहचान पत्र", "सक्रिय मोबाइल नंबर"], docsEn: ["Local Ward Councilor Reference", "Identity Verification Copies", "Active Mobile Contact"], noteHi: "आवेदन के बाद संबंधित स्थानीय थाने द्वारा चरित्र का सत्यापन किया जाता है।", noteEn: "Local police jurisdictions execute verification checks prior to final issuance." },
    { num: 20, cat: "gov-services", hi: "आरटीपीएस सेवाएँ", en: "RTPS Services", descHi: "बिहार सरकार के राइट टू पब्लिक सर्विसेज (RTPS) के विभिन्न विविध फॉर्म्स की आवेदन स्थिति व मार्गदर्शिका।", descEn: "Consolidated access processing framework for all generic Bihar Right to Public Services configurations.", docsHi: ["आधार प्रमाणीकरण विवरण", "विशिष्ट सेवा के सहायक दस्तावेज"], docsEn: ["Aadhaar Authentication Details", "Service-Specific Supplementary Files"], noteHi: "समय पर सेवाएं न मिलने पर अपीलीय लोक प्राधिकारी के पास अपील का प्रावधान है।", noteEn: "Statutory escalation paths exist for delivery timeline compliance failures." },
    { num: 21, cat: "gov-services", hi: "भूमि रिकॉर्ड (जमाबंदी)", en: "Land Record (Jamabandi)", descHi: "बिहार भूमि पोर्टल से अपनी जमीन का खाता, खेसरा, जमाबंदी नंबर एवं रकबा देखने की प्रक्रिया।", descEn: "Land records data routing to extract state registered digital Jamabandi and ledger allocations.", docsHi: ["पुराना डीड संख्या / केवाला", "मौजा एवं अंचल नाम", "खाता/खेसरा नंबर"], docsEn: ["Old Property Deed Number", "Mauza & Anchal Nomenclature", "Khata/Khesra Values"], noteHi: "डिजिटल विसंगतियों के मामले में 'परिमार्जन' पोर्टल पर सुधार हेतु आवेदन आवश्यक होता है।", noteEn: "Data entry errors are handled externally via the state Parimarjan platform." },
    { num: 22, cat: "gov-services", hi: "एलपीसी", en: "LPC", descHi: "भूमि स्वामित्व प्रमाण पत्र (Land Possession Certificate) के ऑनलाइन आवेदन की विभागीय जानकारी।", descEn: "State land operations support for structural Land Possession Certificate allocations.", docsHi: ["अद्यतन लगान रसीद संख्या", "जमाबंदी विवरणी", "पहचान पत्र"], docsEn: ["Latest Paid Land Tax Receipt", "Jamabandi Digital Records", "KYC Sheets"], noteHi: "एलपीसी प्राप्त करने के लिए जमाबंदी का आधार से लिंक होना और लगान अपडेट होना आवश्यक है।", noteEn: "Requires fully digitized records up to date with active taxation modules." },
    { num: 23, cat: "gov-services", hi: "दाखिल-खारिज", en: "Mutation", descHi: "जमीन खरीद-बिक्री के बाद सरकारी रिकॉर्ड में नया नाम दर्ज कराने (Online Mutation) की प्रक्रिया।", descEn: "Title transfer adjustments inside revenue registers post land execution sales workflows.", docsHi: ["पंजीकृत केवाला / रजिस्ट्री डीड", "क्रेता-विक्रेता आधार", "बाउंड्री विवरण"], docsEn: ["Registered Sale Deed Document", "Buyer/Seller Aadhaar Profiles", "Boundary Matrix Description"], noteHi: "आवेदन के उपरांत राजस्व कर्मचारी और अंचलाधिकारी स्तर पर जांच की जाती है।", noteEn: "Circle Office execution channels deploy field verification audits." },
    { num: 24, cat: "gov-services", hi: "लगान रसीद", en: "Lagan Receipt", descHi: "बिहार सरकार के राजस्व विभाग को जमीन का ऑनलाइन टैक्स (लगान) भुगतान कर रसीद काटने की विधि।", descEn: "Digital payment mapping framework for agricultural or residential state land tax collections.", docsHi: ["भाग वर्तमान संख्या", "पृष्ठ संख्या वर्तमान", "जमाबंदी विवरणी"], docsEn: ["Bhag Vartaman ID", "Prishth Sankhya Marker", "Jamabandi Reference"], noteHi: "पुराना बकाया होने पर पहले अंचल कार्यालय से ऑनलाइन डेटा अपडेट कराना पड़ सकता है।", noteEn: "Legacy outstanding gaps require administrative correction initialization." },
    { num: 25, cat: "gov-services", hi: "भार-मुक्त प्रमाण पत्र", en: "Encumbrance Certificate", descHi: "जमीन पर कोई बैंक लोन या कानूनी विवाद न होने की पुष्टि करने वाले प्रमाण पत्र की जानकारी।", descEn: "Asset health certification tracking verifying absence of legal liabilities or active banking liens.", docsHi: ["रजिस्ट्री विलेख इतिहास", "संपत्ति चौहद्दी", "पहचान पत्र"], docsEn: ["Registered Property Deed History", "Geographical Boundary Coordinates", "KYC Proofs"], noteHi: "यह मुख्य रूप से बैंकों से लोन लेने अथवा संपत्ति बेचने के समय काम आता है।", noteEn: "Crucial transactional validation checkpoint for institutional lending setups." },

    // CATEGORY 2: GOVERNMENT SCHEMES (26 to 40)
    { num: 26, cat: "gov-schemes", hi: "पीएम-किसान", en: "PM-Kisan", descHi: "प्रधानमंत्री किसान सम्मान निधि योजना के अंतर्गत सालाना ₹6000 सहायता हेतु पंजीकरण एवं e-KYC मार्गदर्शिका।", descEn: "Information support for dynamic PM-Kisan status tracking, digital e-KYC updates, and registration workflows.", docsHi: ["भूमि जमाबंदी नकल", "बैंक पासबुक", "आधार लिंक मोबाइल"], docsEn: ["Land Jamabandi Document", "Bank Passbook Copy", "Aadhaar Linked Mobile Number"], noteHi: "सक्रिय बैंक खाते में NPCI डीबीटी (DBT) मैपिंग होना अनिवार्य है।", noteEn: "Direct Benefit Transfer configurations explicitly demand NPCI bank account mapping." },
    { num: 27, cat: "gov-schemes", hi: "ई-श्रम कार्ड", en: "e-Shram Card", descHi: "असंगठित क्षेत्र के श्रमिकों के लिए राष्ट्रीय डेटाबेस कार्ड पंजीकरण एवं सामाजिक सुरक्षा लाभ सूचना।", descEn: "National database tracking system registrations for unorganized labor sector welfare routing.", docsHi: ["आधार कार्ड", "बैंक खाता संख्या", "व्यवसाय श्रेणी कोड"], docsEn: ["Aadhaar Verification Card", "Bank Account Architecture Details", "Occupational Category Code"], noteHi: "ईपीएफओ (EPFO) या ईएसआईसी (ESIC) के सक्रिय सदस्य इस योजना के पात्र नहीं हैं।", noteEn: "Active members under institutional social security funds are restricted." },
    { num: 28, cat: "gov-schemes", hi: "लेबर कार्ड", en: "Labour Card", descHi: "भवन निर्माण एवं अन्य सन्निर्माण कर्मकार कल्याण बोर्ड के तहत मिलने वाली विभिन्न सहायता योजनाओं की जानकारी।", descEn: "Welfare scheme access setups under the state Construction Workers Welfare Board structural rules.", docsHi: ["90 दिनों के कार्य का प्रमाण", "नियोजक प्रमाण पत्र", "बैंक खाता", "फोटो"], docsEn: ["90 Days Labor Verification Work Slip", "Employer Attestation Certificate", "Bank Details", "Photo"], noteHi: "इसके तहत बच्चों की शिक्षा, शादी और चिकित्सा के लिए सालाना वित्तीय सहायता मिलती है।", noteEn: "Provides structured annual cash subventions for healthcare, marriage, or schooling support." },
    { num: 29, cat: "gov-schemes", hi: "आयुष्मान भारत कार्ड", en: "Ayushman Bharat Card", descHi: "सालाना ₹5 लाख तक के मुफ्त कैशलेस इलाज हेतु जन आरोग्य योजना (PM-JAY) के पात्रता और सूची की जानकारी।", descEn: "Eligibility information frameworks for securing cashless healthcare benefits up to 5 Lakhs annually under PM-JAY.", docsHi: ["राशन कार्ड (पीएम सूची नाम)", "आधार कार्ड", "सक्रिय मोबाइल"], docsEn: ["Ration Card (PM-JAY Listed)", "Aadhaar Identity Verification", "Mobile Number Link"], noteHi: "इलाज केवल योजना के तहत सूचीबद्ध (Empanelled) अस्पतालों में ही कैशलेस रूप से संभव है।", noteEn: "Directly applicable within network hospitals linked to the government infrastructure." },
    { num: 30, cat: "gov-schemes", hi: "आभा हेल्थ कार्ड", en: "ABHA Health Card", descHi: "आयुष्मान भारत डिजिटल मिशन (ABDM) के तहत बनने वाले 14 अंकों के डिजिटल हेल्थ रिकॉर्ड कार्ड की जानकारी।", descEn: "Digital Health Account (ABHA) setups for managing verified individual health logs.", docsHi: ["आधार संख्या", "ओटीपी सत्यापन फोन"], docsEn: ["Aadhaar Card Reference", "OTP Mobile Handset Access"], noteHi: "यह कार्ड आपके सभी मेडिकल पर्चे, लैब रिपोर्ट और बीमारियों का डिजिटल इतिहास सुरक्षित रखता है।", noteEn: "Serves as an interconnected encrypted archive repository for all clinical document files." },
    { num: 31, cat: "gov-schemes", hi: "राशन कार्ड", en: "Ration Card", descHi: "नए डिजिटल राशन कार्ड आवेदन, परिवार के सदस्यों का नाम जोड़ने या हटाने की प्रक्रिया।", descEn: "State food supply network systems entry management for structural ration card changes.", docsHi: ["पारिवारिक सामूहिक फोटो", "सभी सदस्यों के आधार", "आय सीमा स्व-घोषणा"], docsEn: ["Joint Family Group Photo", "Aadhaar Cards for All Members", "Income Cap Declaration Form"], noteHi: "ग्रामीण क्षेत्रों में जीविका (Jeevika) समूहों के माध्यम से भी आवेदन अग्रेषित होते हैं।", noteEn: "State rural livelihood operations assist in routing these portfolios efficiently." },
    { num: 32, cat: "gov-schemes", hi: "पेंशन आवेदन", en: "Pension Apply", descHi: "सामाजिक सुरक्षा पेंशन योजनाओं के तहत विभिन्न श्रेणियों में पात्रता मानदंडों की विस्तृत जानकारी।", descEn: "Administrative support detailing structural rules for social security pension applications.", docsHi: ["आयु/दिव्यांगता प्रमाणपत्र", "बैंक विवरण", "आय प्रमाण पत्र"], docsEn: ["Age / Disability Validation Sheets", "Bank Passbook Info", "Income Assessment Cert"], noteHi: "स्वीकृति के उपरांत भुगतान सीधे लाभार्थी के आधार सीडेड बैंक खाते में जाता है।", noteEn: "Disbursements map directly to the citizen's Aadhaar-seeded financial destination." },
    { num: 33, cat: "gov-schemes", hi: "विधवा पेंशन", en: "Widow Pension", descHi: "पति की मृत्यु के उपरांत निराश्रित महिलाओं को मिलने वाली मासिक वित्तीय सहायता योजना की जानकारी।", descEn: "Welfare tracking assistance for financial subventions allocated to destitute widowed citizens.", docsHi: ["पति का मृत्यु प्रमाण पत्र", "आवेदक का आधार", "बैंक खाता", "बीपीएल सूची संदर्भ"], docsEn: ["Husband's Legal Death Certificate", "Applicant Aadhaar Profile", "Bank Passbook Details", "BPL Reference"], noteHi: "आवेदक का पुनर्विवाह होने या सरकारी नौकरी लगने पर यह लाभ स्वतः समाप्त हो जाता है।", noteEn: "Remarriage or formal state employment status automatically discontinues the benefit." },
    { num: 34, cat: "gov-schemes", hi: "वृद्धावस्था पेंशन", en: "Old Age Pension", descHi: "60 वर्ष या उससे अधिक आयु के वरिष्ठ नागरिकों के लिए मुख्यमंत्री/मुख्यमंत्री वृद्धजन पेंशन योजना की प्रक्रिया।", descEn: "Registration workflow mapping for state senior citizen pension assistance frameworks.", docsHi: ["आयु प्रमाण (60+ आयु स्पष्ट)", "आधार कार्ड", "बैंक खाता", "वोटर आईडी"], docsEn: ["Age Document (60+ years visible)", "Aadhaar Card Copy", "Bank Account Info", "Voter Identity Details"], noteHi: "बिहार में 'लक्ष्मी बाई सामाजिक सुरक्षा पेंशन' या 'मुख्यमंत्री वृद्धजन पेंशन' के नियम लागू होते हैं।", noteEn: "Regional state mandates govern implementation protocols and strict eligibility bounds." },
    { num: 35, cat: "gov-schemes", hi: "दिव्यांग पेंशन", en: "Disability Pension", descHi: "40% या उससे अधिक की दिव्यांगता वाले व्यक्तियों के लिए मासिक सहायता योजना की जानकारी।", descEn: "Informational framework support for special disability status monthly direct cash benefit distribution.", docsHi: ["मेडिकल बोर्ड द्वारा जारी दिव्यांगता प्रमाणपत्र (40%+)", "आधार", "बैंक पासबुक"], docsEn: ["Civil Hospital Disability Cert (40%+)", "Aadhaar Card", "Bank Account Copy"], noteHi: "UDID (यूनिक डिसेबिलिटी आईडी) कार्ड धारकों को प्राथमिकता और सुगम प्रसंस्करण प्राप्त होता है।", noteEn: "Holders of global UDID profiles receive prioritized computational processing paths." },
    { num: 36, cat: "gov-schemes", hi: "उज्ज्वला योजना", en: "Ujjwala Scheme", descHi: "बीपीएल परिवारों की महिलाओं के लिए मुफ्त एलपीजी गैस कनेक्शन योजना के अंतर्गत आवेदन की जानकारी।", descEn: "Informational checklist setups to access free clean LPG cooking gas connections for BPL households.", docsHi: ["बीपीएल राशन कार्ड कॉपी", "आधार कार्ड", "बैंक खाता विवरण", "पारिवारिक घोषणा पत्र"], docsEn: ["BPL Ration Card Sheet", "Aadhaar Identity Document", "Bank Passbook Copy", "Family Tree Layout"], noteHi: "एक ही पते पर पहले से कोई अन्य घरेलू गैस कनेक्शन सक्रिय नहीं होना चाहिए।", noteEn: "Zero alternative residential active gas connection tags must exist at location." },
    { num: 37, cat: "gov-schemes", hi: "PM Awas Yojana", en: "PM Awas Yojana", descHi: "प्रधानमंत्री आवास योजना (ग्रामीण/शहरी) की लाभार्थी सूची में नाम देखने और पात्रता संबंधी दिशा-निर्देश।", descEn: "Public database search protocols and guidance metrics for central affordable housing program allocations.", docsHi: ["कच्चे मकान या भूमिहीन होने का विवरण", "आधार कार्ड", "जॉब कार्ड संख्या"], docsEn: ["Kacha House Status Log", "Aadhaar Data Sheet", "MGNREGA Job Card Code"], noteHi: "अंतिम चयन और किस्तों का भुगतान सरकारी जियो-टैगिंग (Geo-tagging) भौतिक सत्यापन के बाद होता है।", noteEn: "Disbursements occur in tranches tied explicitly to automated physical geo-tagging tracks." },
    { num: 38, cat: "gov-schemes", hi: "सुकन्या समृद्धि योजना", en: "Sukanya Samriddhi", descHi: "बालिकाओं के उज्ज्वल भविष्य और उच्च शिक्षा हेतु डाकघर या बैंक में उच्च ब्याज दर बचत खाता खोलने की जानकारी।", descEn: "Post office savings framework assistance for premium long-term welfare accounts for girls.", docsHi: ["बालिका का जन्म प्रमाण पत्र", "माता-पिता का आधार एवं पैन", "न्यूनतम जमा राशि"], docsEn: ["Girl Child Birth Document", "Parents Aadhaar & PAN Cards", "Minimum Initial Deposit Cash"], noteHi: "यह खाता बालिका की 10 वर्ष की आयु होने से पूर्व ही खोला जा सकता है।", noteEn: "Accounts must be initialized strictly prior to the child crossing the 10-year threshold." },
    { num: 39, cat: "gov-schemes", hi: "अटल पेंशन योजना", en: "Atal Pension Yojana", descHi: "18 से 40 वर्ष के नागरिकों के लिए वृद्धावस्था में ₹1000 से ₹5000 तक की निश्चित मासिक पेंशन योजना की जानकारी।", descEn: "Micro-pension configuration modeling offering guaranteed returns for unorganized workforce segments.", docsHi: ["बचत बैंक खाता संख्या", "आधार कार्ड लिंक", "सक्रिय मोबाइल फोन"], docsEn: ["Savings Bank Account Number", "Aadhaar Identity Profile", "Active Registered Mobile"], noteHi: "मासिक प्रीमियम की राशि आपके खाता खोलने की उम्र के आधार पर निर्धारित की जाती है।", noteEn: "Premium schedules auto-calculate dynamically based on initialization age vectors." },
    { num: 40, cat: "gov-schemes", hi: "NPS Registration", en: "NPS Registration", descHi: "नेशनल पेंशन सिस्टम (NPS) के तहत टियर-1 और टियर-2 निवेश खाते खोलने एवं PRAN जनरेट करने की प्रक्रिया।", descEn: "Central National Pension System interface interactions to allocate Permanent Retirement Account Numbers.", docsHi: ["पैन कार्ड", "आधार कार्ड", "कैंसिल्ड चेक / पासबुक कॉपी"], docsEn: ["PAN Card Profile", "Aadhaar Card Document", "Cancelled Cheque / Passbook Info"], noteHi: "यह एक बाजार आधारित दीर्घकालिक निवेश पेंशन योजना है जिसमें टैक्स छूट का भी लाभ मिलता है।", noteEn: "Market linked systemic pension investment tool carrying additional statutory tax reliefs." },

    // Dynamic procedural fill mapping generator for 41-110 to keep system lightweight but completely operational
    ...GenerateOperationalServiceStubs()
];

function GenerateOperationalServiceStubs() {
    const stubs = [];
    const mapping = [
        // BANKING & FINANCE (41 to 50)
        { num: 41, cat: "banking", hi: "एईपीएस नकद निकासी", en: "AEPS Cash Withdrawal", icon: "fa-building-columns" },
        { num: 42, cat: "banking", hi: "बैलेंस पूछताछ", en: "Balance Enquiry", icon: "fa-magnifying-glass-dollar" },
        { num: 43, cat: "banking", hi: "मिनी स्टेटमेंट", en: "Mini Statement", icon: "fa-file-invoice-dollar" },
        { num: 44, cat: "banking", hi: "मनी ट्रांसफर (DMT)", en: "Money Transfer (DMT)", icon: "fa-money-bill-transfer" },
        { num: 45, cat: "banking", hi: "नकद जमा", en: "Cash Deposit", icon: "fa-wallet" },
        { num: 46, cat: "banking", hi: "खाता खोलना", en: "Account Opening", icon: "fa-user-plus" },
        { num: 47, cat: "banking", hi: "पासबुक प्रिंटिंग", en: "Passbook Printing", icon: "fa-print" },
        { num: 48, cat: "banking", hi: "बीमा प्रीमियम भुगतान", en: "Insurance Premium", icon: "fa-shield-heart" },
        { num: 49, cat: "banking", hi: "लोन आवेदन", en: "Loan Apply", icon: "fa-hand-holding-dollar" },
        { num: 50, cat: "banking", hi: "ईएमआई भुगतान", en: "EMI Payment", icon: "fa-calendar-check" },

        // INSURANCE (51 to 55)
        { num: 51, cat: "insurance", hi: "जीवन बीमा", en: "Life Insurance", icon: "fa-umbrella" },
        { num: 52, cat: "insurance", hi: "स्वास्थ्य बीमा", en: "Health Insurance", icon: "fa-heart-pulse" },
        { num: 53, cat: "insurance", hi: "वाहन बीमा", en: "Vehicle Insurance", icon: "fa-car-burst" },
        { num: 54, cat: "insurance", hi: "फसल बीमा", en: "Crop Insurance", icon: "fa-wheat-awn" },
        { num: 55, cat: "insurance", hi: "दुर्घटना बीमा", en: "Accident Insurance", icon: "fa-user-ninja" },

        // EDUCATION (56 to 64)
        { num: 56, cat: "education", hi: "स्कूल एडमिशन", en: "School Admission", icon: "fa-graduation-cap" },
        { num: 57, cat: "education", hi: "कॉलेज एडमिशन", en: "College Admission", icon: "fa-building-columns" },
        { num: 58, cat: "education", hi: "विश्वविद्यालय फॉर्म", en: "University Form", icon: "fa-file-lines" },
        { num: 59, cat: "education", hi: "छात्रवृत्ति फॉर्म", en: "Scholarship Form", icon: "fa-award" },
        { num: 60, cat: "education", hi: "परीक्षा फॉर्म भरना", en: "Exam Form Fill-up", icon: "fa-pen-to-square" },
        { num: 61, cat: "education", hi: "एडमिट कार्ड प्रिंट", en: "Admit Card Print", icon: "fa-id-card" },
        { num: 62, cat: "education", hi: "रिजल्ट प्रिंट", en: "Result Print", icon: "fa-square-poll-vertical" },
        { num: 63, cat: "education", hi: "ऑनलाइन पंजीकरण", en: "Online Registration", icon: "fa-clipboard-list" },
        { num: 64, cat: "education", hi: "प्रमाण पत्र डाउनलोड", en: "Certificate Download", icon: "fa-file-arrow-down" },

        // TRAVEL SERVICES (65 to 69)
        { num: 65, cat: "travel", hi: "रेलवे टिकट", en: "Railway Ticket", icon: "fa-train" },
        { num: 66, cat: "travel", hi: "बस टिकट", en: "Bus Ticket", icon: "fa-bus" },
        { num: 67, cat: "travel", hi: "फ्लाइट टिकट", en: "Flight Ticket", icon: "fa-plane" },
        { num: 68, cat: "travel", hi: "हटल बुकिंग", en: "Hotel Booking", icon: "fa-hotel" },
        { num: 69, cat: "travel", hi: "टूर पैकेज", en: "Tour Package", icon: "fa-map-location-dot" },

        // UTILITY SERVICES (70 to 76)
        { num: 70, cat: "utility", hi: "बिजली बिल भुगतान", en: "Electricity Bill", icon: "fa-bolt" },
        { num: 71, cat: "utility", hi: "पानी बिल भुगतान", en: "Water Bill", icon: "fa-droplet" },
        { num: 72, cat: "utility", hi: "गैस बिल भुगतान", en: "Gas Bill", icon: "fa-fire-burner" },
        { num: 73, cat: "utility", hi: "मोबाइल रिचार्ज", en: "Mobile Recharge", icon: "fa-mobile-screen" },
        { num: 74, cat: "utility", hi: "डीटीएच रिचार्ज", en: "DTH Recharge", icon: "fa-tv" },
        { num: 75, cat: "utility", hi: "फास्टैग रिचार्ज", en: "FASTag Recharge", icon: "fa-tags" },
        { num: 76, cat: "utility", hi: "ब्रॉडबैंड बिल भुगतान", en: "Broadband Bill", icon: "fa-wifi" },

        // BUSINESS SERVICES (77 to 85)
        { num: 77, cat: "business", hi: "जीएसटी पंजीकरण", en: "GST Registration", icon: "fa-briefcase" },
        { num: 78, cat: "business", hi: "जीएसटी रिटर्न", en: "GST Return", icon: "fa-chart-pie" },
        { num: 79, cat: "business", hi: "उद्यम पंजीकरण", en: "Udyam Registration", icon: "fa-id-badge" },
        { num: 80, cat: "business", hi: "एमएसएमई पंजीकरण", en: "MSME Registration", icon: "fa-industry" },
        { num: 81, cat: "business", hi: "एफएसएसएआई पंजीकरण", en: "FSSAI Registration", icon: "fa-utensils" },
        { num: 82, cat: "business", hi: "ट्रेड लाइसेंस", en: "Trade Licence", icon: "fa-scroll" },
        { num: 83, cat: "business", hi: "दुकान पंजीकरण", en: "Shop Registration", icon: "fa-shop" },
        { num: 84, cat: "business", hi: "DSC (डिजिटल सिग्नेचर)", en: "DSC (Digital Signature)", icon: "fa-signature" },
        { num: 85, cat: "business", hi: "आयकर रिटर्न (ITR)", en: "Income Tax Return (ITR)", icon: "fa-calculator" },

        // ONLINE & DOCUMENT SERVICES (86 to 110)
        { num: 86, cat: "document", hi: "डिजिलॉकर", en: "DigiLocker", icon: "fa-vault" },
        { num: 87, cat: "document", hi: "ईमेल बनाना", en: "Email Creation", icon: "fa-square-envelope" },
        { num: 88, cat: "document", hi: "ऑनलाइन फॉर्म भरना", en: "Online Form Filling", icon: "fa-keyboard" },
        { num: 89, cat: "document", hi: "पीडीएफ कन्वर्जन", en: "PDF Conversion", icon: "fa-file-pdf" },
        { num: 90, cat: "document", hi: "स्कैनिंग", en: "Scanning", icon: "fa-scanner" },
        { num: 91, cat: "document", hi: "कलर प्रिंट", en: "Colour Print", icon: "fa-print" },
        { num: 92, cat: "document", hi: "ब्लैक एंड व्हाइट प्रिंट", en: "Black & White Print", icon: "fa-print" },
        { num: 93, cat: "document", hi: "फोटोकॉपी", en: "Xerox", icon: "fa-copy" },
        { num: 94, cat: "document", hi: "लेमिनेशन", en: "Lamination", icon: "fa-layer-group" },
        { num: 95, cat: "document", hi: "स्पाइरल बाइंडिंग", en: "Spiral Binding", icon: "fa-book" },
        { num: 96, cat: "document", hi: "पासपोर्ट फोटो", en: "Passport Photo", icon: "fa-user-square" },
        { num: 97, cat: "document", hi: "रिज्यूमे टाइपिंग", en: "Resume Typing", icon: "fa-file-lines" },
        { num: 98, cat: "document", hi: "ऑनलाइन जॉब फॉर्म", en: "Online Job Form", icon: "fa-laptop-code" },
        { num: 99, cat: "document", hi: "पीवीसी आधार प्रिंट", en: "PVC Aadhaar Print", icon: "fa-address-card" },
        { num: 100, cat: "document", hi: "पीवीसी पैन प्रिंट", en: "PVC PAN Print", icon: "fa-credit-card" },
        { num: 101, cat: "document", hi: "दस्तावेज अपलोड", en: "Document Upload", icon: "fa-cloud-arrow-up" },
        { num: 102, cat: "document", hi: "शपथ-पत्र टाइपिंग", en: "Affidavit Typing", icon: "fa-gavel" },
        { num: 103, cat: "document", hi: "नोटरी सहायता", en: "Notary Assistance", icon: "fa-stamp" },
        { num: 104, cat: "document", hi: "सरकारी टेंडर आवेदन", en: "Government Tender Apply", icon: "fa-file-signature" },
        { num: 105, cat: "document", hi: "ई-कोर्ट सेवाएँ", en: "E-Court Services", icon: "fa-building-columns" },
        { num: 106, cat: "document", hi: "डिजिटल भुगतान सेवाएँ", en: "Digital Payment Services", icon: "fa-qrcode" },
        { num: 107, cat: "document", hi: "सीएससी डिजिपे", en: "CSC DigiPay", icon: "fa-wallet" },
        { num: 108, cat: "document", hi: "टेलीमेडिसिन", en: "Telemedicine", icon: "fa-user-doctor" },
        { num: 109, cat: "document", hi: "कौशल विकास पंजीकरण", en: "Skill Development Registration", icon: "fa-user-gear" },
        { num: 110, cat: "document", hi: "बिहार एवं केंद्र सरकार की सभी ऑनलाइन सेवाएँ", en: "All Bihar & Central Government Online Services", icon: "fa-globe" }
    ];

    mapping.forEach(item => {
        stubs.push({
            num: item.num,
            cat: item.cat,
            hi: item.hi,
            en: item.en,
            icon: item.icon || "fa-laptop",
            descHi: `यह हमारे केंद्र द्वारा प्रदान की जाने वाली आधिकारिक ${item.hi} सेवा है। विस्तृत मार्गदर्शन, पात्रता एवं ऑनलाइन आवेदन ट्रैकिंग प्रक्रियाओं के लिए विवरण देखें।`,
            descEn: `Structural client support routing framework mapped systematically for processing ${item.en} parameters across public domain portals.`,
            docsHi: ["आधार कार्ड प्रमाणित प्रति", "सक्रिय मोबाइल नंबर", "पासपोर्ट फोटो"],
            docsEn: ["Aadhaar Valid Document Copy", "Active Mobile Number Link", "Passport Photos"],
            noteHi: "प्रसंस्करण समय और सरकारी पोर्टल शुल्क अलग-अलग हो सकते हैं।",
            noteEn: "Processing matrices and institutional portal fee structures remain dynamic."
        });
    });

    return stubs;
}

/**
 * ==========================================================================
 * STATE ENGINE AND STATE SYSTEM REGISTRIES
 * ==========================================================================
 */
let currentLanguage = localStorage.getItem("nms_lang") || "hi";
let activeCategoryFilter = "all";
let activeSearchQuery = "";
let currentFormStep = 1;
let currentSortMethod = "num";

/**
 * ==========================================================================
 * INITIALIZATION ROUTINE VIA CONTENT DOM LOADER
 * ==========================================================================
 */
document.addEventListener("DOMContentLoaded", () => {
    // Hide preloader with short duration guarantee
    setTimeout(() => {
        const loader = document.getElementById("preloader");
        if(loader) {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }
    }, 1000);

    InitializeUIState();
    RenderCategoryFilters();
    RenderServicesDirectory();
    PopulateFormServiceDropdown();
    RegisterEventListeners();
    UpdateFormStepUI();
});

function InitializeUIState() {
    // Set theme (default dark)
    const savedTheme = localStorage.getItem("nms_theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    UpdateThemeToggleIcon(savedTheme);

    // Set Language interface triggers
    document.getElementById("lang-toggle").textContent = currentLanguage === "hi" ? "EN" : "हिंदी";
    UpdateDOMTranslations();
}

/**
 * ==========================================================================
 * RENDER ENGINE METHODS
 * ==========================================================================
 */
function RenderCategoryFilters() {
    const container = document.getElementById("category-filters");
    if (!container) return;

    container.innerHTML = CATEGORIES.map(cat => `
        <button class="btn-filter ${cat.id === activeCategoryFilter ? 'active' : ''}" data-cat-id="${cat.id}">
            ${currentLanguage === 'hi' ? cat.hi : cat.en}
        </button>
    `).join('');
}

function RenderServicesDirectory() {
    const directory = document.getElementById("services-directory");
    if (!directory) return;

    // Filter rules array pipeline
    let filtered = SERVICES_DATA.filter(service => {
        const matchesCategory = activeCategoryFilter === "all" || service.cat === activeCategoryFilter;
        
        const q = activeSearchQuery.toLowerCase().trim();
        const matchesSearch = !q || 
            service.hi.toLowerCase().includes(q) || 
            service.en.toLowerCase().includes(q) ||
            service.descHi.toLowerCase().includes(q) ||
            service.descEn.toLowerCase().includes(q) ||
            service.num.toString() === q;

        return matchesCategory && matchesSearch;
    });

    // Sorting parameters algorithm execution
    if (currentSortMethod === "alpha") {
        filtered.sort((a, b) => {
            const nameA = currentLanguage === 'hi' ? a.hi : a.en;
            const nameB = currentLanguage === 'hi' ? b.hi : b.en;
            return nameA.localeCompare(nameB);
        });
    } else {
        filtered.sort((a, b) => a.num - b.num);
    }

    // Update statistics counter display layout
    const countEl = document.getElementById("result-count");
    if(countEl) {
        countEl.textContent = currentLanguage === 'hi' 
            ? `कुल सेवाएँ मिलीं: ${filtered.length}` 
            : `Total Services Found: ${filtered.length}`;
    }

    // Grid toggle for empty configurations mapping
    const noResults = document.getElementById("no-results");
    if (filtered.length === 0) {
        directory.innerHTML = "";
        if (noResults) noResults.classList.remove("hidden");
        return;
    } else {
        if (noResults) noResults.classList.add("hidden");
    }

    directory.innerHTML = filtered.map(item => {
        const catObj = CATEGORIES.find(c => c.id === item.cat);
        const catBadgeText = catObj ? (currentLanguage === 'hi' ? catObj.hi : catObj.en) : "";
        const iconClass = item.icon || "fa-file-shield";

        return `
            <div class="service-card" data-service-num="${item.num}">
                <div class="card-top">
                    <div class="card-icon-box">
                        <i class="fa-solid ${iconClass}"></i>
                    </div>
                    <span class="service-number">#${String(item.num).padStart(3, '0')}</span>
                </div>
                <span class="service-category-badge">${catBadgeText}</span>
                <h3 class="card-title-hi">${item.hi}</h3>
                <h4 class="card-title-en">${item.en}</h4>
                <p class="card-desc">${currentLanguage === 'hi' ? item.descHi : item.descEn}</p>
                <div class="card-actions-row">
                    <button type="button" class="btn btn-outline btn-view-details" data-num="${item.num}">
                        ${currentLanguage === 'hi' ? 'विवरण देखें' : 'View Details'}
                    </button>
                    <button type="button" class="btn btn-primary btn-req-trigger" data-num="${item.num}">
                        ${currentLanguage === 'hi' ? 'अनुरोध करें' : 'Request'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function PopulateFormServiceDropdown() {
    const select = document.getElementById("form-service-select");
    if (!select) return;

    // Retain initial placeholder parameter layout
    const placeholder = select.options[0];
    select.innerHTML = "";
    select.appendChild(placeholder);

    SERVICES_DATA.forEach(item => {
        const opt = document.createElement("option");
        opt.value = item.num;
        opt.textContent = `#${String(item.num).padStart(3, '0')} - ${currentLanguage === 'hi' ? item.hi : item.en}`;
        select.appendChild(opt);
    });
}

/**
 * ==========================================================================
 * TRANSLATION CORE MATRIX PIPELINE ALGORITHMS
 * ==========================================================================
 */
function UpdateDOMTranslations() {
    // Dynamic text routing tracking query parameters
    document.querySelectorAll("[data-hi][data-en]").forEach(el => {
        el.textContent = currentLanguage === "hi" ? el.getAttribute("data-hi") : el.getAttribute("data-en");
    });

    // Form inputs placeholders optimization array mappings
    document.querySelectorAll("[data-placeholder-hi][data-placeholder-en]").forEach(el => {
        el.setAttribute("placeholder", currentLanguage === "hi" ? el.getAttribute("data-placeholder-hi") : el.getAttribute("data-placeholder-en"));
    });

    // Refresh context dependent elements explicitly
    RenderCategoryFilters();
    RenderServicesDirectory();
}

/**
 * ==========================================================================
 * MULTI STEP LOGICAL WORKFLOW STATE ROUTERS
 * ==========================================================================
 */
function UpdateFormStepUI() {
    // Step line indicators tracker
    document.querySelectorAll(".step-indicator").forEach(ind => {
        const stepNum = parseInt(ind.getAttribute("data-step"));
        ind.className = "step-indicator";
        if(stepNum === currentFormStep) ind.classList.add("active");
        if(stepNum < currentFormStep) ind.classList.add("complete");
    });

    // Fill line length mapping calculations
    const fillPercent = ((currentFormStep - 1) / 3) * 100;
    const bar = document.getElementById("form-progress-bar");
    if(bar) bar.style.width = `${fillPercent}%`;

    // Active configuration panels activation routines
    document.querySelectorAll(".form-step-panel").forEach(panel => {
        panel.classList.remove("active");
        if(parseInt(panel.getAttribute("data-panel")) === currentFormStep) {
            panel.classList.add("active");
        }
    });

    // Compile dynamic review summaries instantly when step 4 activates
    if(currentFormStep === 4) CompileFormReviewSummary();
}

function ValidateStep(step) {
    const panel = document.querySelector(`.form-step-panel[data-panel="${step}"]`);
    if(!panel) return true;
    
    const requiredInputs = panel.querySelectorAll("[required]");
    let valid = true;
    
    requiredInputs.forEach(input => {
        if(!input.value.trim()) {
            valid = false;
            input.style.borderColor = "var(--email-orange)";
        } else {
            input.style.borderColor = "var(--border-color)";
        }
    });

    if(!valid) {
        ShowToast(
            currentLanguage === 'hi' ? "कृपया सभी आवश्यक फ़ील्ड भरें।" : "Please populate all mandatory framework values.", 
            "error"
        );
    }
    return valid;
}

function CompileFormReviewSummary() {
    const container = document.getElementById("review-summary");
    if(!container) return;

    const sIndex = document.getElementById("form-service-select").value;
    const serviceObj = SERVICES_DATA.find(s => s.num == sIndex);
    const serviceLabel = serviceObj ? (currentLanguage === 'hi' ? serviceObj.hi : serviceObj.en) : "Not Selected";

    const data = {
        name: document.getElementById("cust-name").value,
        phone: document.getElementById("cust-phone").value,
        location: `${document.getElementById("cust-village").value}, ${document.getElementById("cust-district").value} - ${document.getElementById("cust-pin").value}`,
        contactMethod: document.querySelector('input[name="preferred_contact"]:checked')?.value || "WhatsApp",
        service: serviceLabel,
        type: document.querySelector('input[name="request_type"]:checked')?.value || "New Application",
        docs: document.getElementById("form-doc-status").value
    };

    container.innerHTML = `
        <div class="review-item"><span class="review-label">${currentLanguage=='hi'?'ग्राहक का नाम':'Client Name'}</span><span class="review-val">${data.name}</span></div>
        <div class="review-item"><span class="review-label">${currentLanguage=='hi'?'संपर्क नंबर':'Phone Vector'}</span><span class="review-val">${data.phone}</span></div>
        <div class="review-item"><span class="review-label">${currentLanguage=='hi'?'कार्यालय क्षेत्र पते':'Mapped Address'}</span><span class="review-val">${data.location}</span></div>
        <div class="review-item"><span class="review-label">${currentLanguage=='hi'?'पसंदीदा माध्यम':'Channel Route'}</span><span class="review-val">${data.contactMethod}</span></div>
        <div class="review-item"><span class="review-label">${currentLanguage=='hi'?'चयनित सेवा':'Target Service'}</span><span class="review-val">${data.service}</span></div>
        <div class="review-item"><span class="review-label">${currentLanguage=='hi'?'अनुरोध प्रकार':'Operation Matrix'}</span><span class="review-val">${data.type}</span></div>
        <div class="review-item"><span class="review-label">${currentLanguage=='hi'?'दस्तावेज उपलब्धता':'Document Readiness'}</span><span class="review-val">${data.docs}</span></div>
    `;
}

/**
 * ==========================================================================
 * DATA AGGREGATION ARCHITECTURE & STRING COMPILER
 * ==========================================================================
 */
function AggregateFormDataPayload() {
    const sIndex = document.getElementById("form-service-select").value;
    const serviceObj = SERVICES_DATA.find(s => s.num == sIndex);
    const serviceLabel = serviceObj ? `${serviceObj.hi} (${serviceObj.en})` : "Unspecified";

    return {
        timestamp: new Date().toLocaleString(),
        name: document.getElementById("cust-name").value,
        phone: document.getElementById("cust-phone").value,
        email: document.getElementById("cust-email").value || "N/A",
        address: `${document.getElementById("cust-village").value}, ${document.getElementById("cust-district").value}, Bihar - ${document.getElementById("cust-pin").value}`,
        contactChannel: document.querySelector('input[name="preferred_contact"]:checked')?.value || "WhatsApp",
        primaryService: serviceLabel,
        additionalInfo: document.getElementById("form-service-additional").value || "None Specified",
        operationType: document.querySelector('input[name="request_type"]:checked')?.value || "New Application",
        description: document.getElementById("form-desc").value,
        documentStatus: document.getElementById("form-doc-status").value,
        timePreference: document.getElementById("form-time").value || "Anytime within business hours",
        internalNotes: document.getElementById("form-notes").value || "None"
    };
}

function BuildStructuredMessageTemplate(payload) {
    return `====================================
NEW SERVICE REQUEST - NMS DIGITAL CENTER
====================================
📅 Date/Time: ${payload.timestamp}

👤 CLIENT METADATA:
------------------------------------
• Name: ${payload.name}
• Contact Phone: ${payload.phone}
• Email Profile: ${payload.email}
• Domicile Address: ${payload.address}
• Routing Protocol Preference: ${payload.contactChannel}

🛠️ SERVICE CONFIGURATION:
------------------------------------
• Selected Service Profile: ${payload.primaryService}
• Service Variance Specs: ${payload.additionalInfo}
• Operational Target: ${payload.operationType}
• Core Description Log: ${payload.description}
• Verification Document Status: ${payload.documentStatus}
• Scheduled Timing Pref: ${payload.timePreference}
• Supplementary Client Note: ${payload.internalNotes}

====================================
System generated transmission payload via NMS Client Application Engine.
====================================`;
}

/**
 * ==========================================================================
 * MODAL INTERACTIONS ARCHITECTURE ENGINES
 * ==========================================================================
 */
let lastFocusedElement = null;

function OpenModalWithService(num) {
    const service = SERVICES_DATA.find(s => s.num === parseInt(num));
    if (!service) return;

    lastFocusedElement = document.activeElement;
    const modal = document.getElementById("service-modal");
    
    // Bind dynamic textual parameters layout configurations
    document.getElementById("modal-number").textContent = `Service #${String(service.num).padStart(3, '0')}`;
    document.getElementById("modal-title").textContent = currentLanguage === 'hi' ? service.hi : service.en;
    
    const catObj = CATEGORIES.find(c => c.id === service.cat);
    document.getElementById("modal-category").textContent = catObj ? (currentLanguage === 'hi' ? catObj.hi : catObj.en) : "";
    
    document.getElementById("modal-desc").textContent = currentLanguage === 'hi' ? service.descHi : service.descEn;
    document.getElementById("modal-note").textContent = currentLanguage === 'hi' ? service.noteHi : service.noteEn;

    // Load document checklists loop mappings
    const docContainer = document.getElementById("modal-docs");
    docContainer.innerHTML = "";
    const listSrc = currentLanguage === 'hi' ? service.docsHi : service.docsEn;
    listSrc.forEach(doc => {
        const li = document.createElement("li");
        li.textContent = doc;
        docContainer.appendChild(li);
    });

    // Build unique modal contextual WhatsApp target link
    const waMsg = encodeURIComponent(`Hello NMS, I am inquiring about Service #${service.num}: ${service.en} / ${service.hi}. Please provide current details.`);
    document.getElementById("modal-wa-btn").setAttribute("href", `https://wa.me/${CONFIG.whatsappNumber}?text=${waMsg}`);
    
    // Bind unique selection tracking parameters to CTA button directly
    document.getElementById("modal-req-btn").setAttribute("data-target-num", service.num);

    // Unveil modal UI interface
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // Scroll Lock layout
    
    // Move focus directly inside target frame boundaries
    setTimeout(() => { document.getElementById("modal-close").focus(); }, 100);
}

function CloseModal() {
    const modal = document.getElementById("service-modal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // Relinquish scroll lock loops
    
    if(lastFocusedElement) lastFocusedElement.focus();
}

/**
 * ==========================================================================
 * EVENTS SYSTEM REGISTRY AND HANDLING ARCHITECTURE
 * ==========================================================================
 */
function RegisterEventListeners() {
    // Top progress scroll tracking pipeline
    window.addEventListener("scroll", () => {
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progressEl = document.getElementById("scroll-progress");
        if(totalScroll > 0 && progressEl) {
            const percentage = (window.scrollY / totalScroll) * 100;
            progressEl.style.width = `${percentage}%`;
        }
    });

    // Language Toggle Listener Engine Interface Actions
    document.getElementById("lang-toggle").addEventListener("click", () => {
        currentLanguage = currentLanguage === "hi" ? "en" : "hi";
        localStorage.setItem("nms_lang", currentLanguage);
        document.getElementById("lang-toggle").textContent = currentLanguage === "hi" ? "EN" : "हिंदी";
        UpdateDOMTranslations();
        PopulateFormServiceDropdown();
    });

    // Light Dark Visual Optimization Mode Toggles
    document.getElementById("theme-toggle").addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const targetTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", targetTheme);
        localStorage.setItem("nms_theme", targetTheme);
        UpdateThemeToggleIcon(targetTheme);
    });

    // Responsive Mobile Hamburger Mechanics Setup
    const hamburger = document.getElementById("hamburgerMenu");
    const navMenu = document.getElementById("navMenu");
    
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        const isOpen = navMenu.classList.contains("open");
        document.body.style.overflow = isOpen ? "hidden" : "";
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            document.body.style.overflow = "";
        });
    });

    // Quick Realtime Interactive Database Text Search Routines
    const searchInput = document.getElementById("service-search");
    const clearSearchBtn = document.getElementById("clear-search");
    
    searchInput.addEventListener("input", (e) => {
        activeSearchQuery = e.target.value;
        clearSearchBtn.style.display = activeSearchQuery.length > 0 ? "block" : "none";
        RenderServicesDirectory();
    });

    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        activeSearchQuery = "";
        clearSearchBtn.style.display = "none";
        RenderServicesDirectory();
        searchInput.focus();
    });

    // Sorting parameters controllers tracking configurations
    document.getElementById("sort-num").addEventListener("click", (e) => {
        document.querySelectorAll(".btn-sort").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        currentSortMethod = "num";
        RenderServicesDirectory();
    });

    document.getElementById("sort-alpha").addEventListener("click", (e) => {
        document.querySelectorAll(".btn-sort").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        currentSortMethod = "alpha";
        RenderServicesDirectory();
    });

    // Dynamic Category Filtering Delegation Handlers
    document.getElementById("category-filters").addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-filter")) {
            document.querySelectorAll(".btn-filter").forEach(btn => btn.classList.remove("active"));
            e.target.classList.add("active");
            activeCategoryFilter = e.target.getAttribute("data-cat-id");
            RenderServicesDirectory();
        }
    });

    // Dynamic Directory Internal Service Actions Delegation Router Matrix
    document.getElementById("services-directory").addEventListener("click", (e) => {
        const detailsBtn = e.target.closest(".btn-view-details");
        const reqBtn = e.target.closest(".btn-req-trigger");
        
        if(detailsBtn) OpenModalWithService(detailsBtn.getAttribute("data-num"));
        if(reqBtn) HandleServiceRequestDirectTrigger(reqBtn.getAttribute("data-num"));
    });

    // Reusable Modal Actions Handling Interface Elements
    document.getElementById("modal-close").addEventListener("click", CloseModal);
    document.getElementById("service-modal").addEventListener("click", (e) => {
        if(e.target.id === "service-modal") CloseModal();
    });
    window.addEventListener("keydown", (e) => {
        if(e.key === "Escape" && document.getElementById("service-modal").classList.contains("open")) CloseModal();
    });

    document.getElementById("modal-req-btn").addEventListener("click", (e) => {
        const targetNum = e.target.closest("button").getAttribute("data-target-num");
        CloseModal();
        HandleServiceRequestDirectTrigger(targetNum);
    });

    // Multi step processing interaction workflow parameters listeners
    document.querySelectorAll(".btn-next-step").forEach(btn => {
        btn.addEventListener("click", () => {
            if(ValidateStep(currentFormStep)) {
                currentFormStep++;
                UpdateFormStepUI();
            }
        });
    });

    document.querySelectorAll(".btn-prev-step").forEach(btn => {
        btn.addEventListener("click", () => {
            currentFormStep--;
            UpdateFormStepUI();
        });
    });

    document.getElementById("btn-reset-form").addEventListener("click", () => {
        document.getElementById("multi-step-form").reset();
        currentFormStep = 1;
        UpdateFormStepUI();
        ShowToast(currentLanguage === 'hi' ? "फॉर्म रीसेट कर दिया गया है।" : "Form tracking structures reset completed.", "info");
    });

    // Terminal Communication Channels Transmission Cluster Submissions
    document.getElementById("submit-whatsapp").addEventListener("click", () => {
        if(!document.getElementById("form-consent").checked) {
            ShowToast(currentLanguage==='hi'?'कृपया सहमति बॉक्स को चेक करें।':'Consent confirmation required.', 'error');
            return;
        }
        const payload = AggregateFormDataPayload();
        const finalStr = BuildStructuredMessageTemplate(payload);
        window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(finalStr)}`, "_blank", "noopener,noreferrer");
        ShowToast(currentLanguage==='hi'?'WhatsApp पर रीडायरेक्ट किया जा रहा है...':'Routing transmission data pipeline to WhatsApp...', 'success');
    });

    document.getElementById("submit-email").addEventListener("click", () => {
        if(!document.getElementById("form-consent").checked) {
            ShowToast(currentLanguage==='hi'?'कृपया सहमति बॉक्स को चेक करें।':'Consent confirmation required.', 'error');
            return;
        }
        const payload = AggregateFormDataPayload();
        const finalStr = BuildStructuredMessageTemplate(payload);
        const subjectLine = `New Service Request – NMS Niyaz Multi Services`;
        window.location.href = `mailto:${CONFIG.emailRecipient}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(finalStr)}`;
        ShowToast('Mailto action interface routing triggered.', 'success');
    });

    document.getElementById("submit-copy").addEventListener("click", () => {
        const payload = AggregateFormDataPayload();
        const finalStr = BuildStructuredMessageTemplate(payload);
        navigator.clipboard.writeText(finalStr).then(() => {
            ShowToast(currentLanguage==='hi'?'अनुरोध डेटा क्लिपबोर्ड पर कॉपी हो गया!':'Structured application text copied to clipboard!', 'success');
        }).catch(() => {
            ShowToast('Clipboard structural API failure.', 'error');
        });
    });

    // Custom Interactive Accordion Trigger Modules System Layout
    document.querySelectorAll(".accordion-trigger").forEach(trigger => {
        trigger.addEventListener("click", () => {
            const item = trigger.parentElement;
            item.classList.toggle("open");
        });
    });
}

function UpdateThemeToggleIcon(theme) {
    const icon = document.querySelector("#theme-toggle i");
    if(!icon) return;
    if(theme === "dark") {
        icon.className = "fa-solid fa-sun";
    } else {
        icon.className = "fa-solid fa-moon";
    }
}

function HandleServiceRequestDirectTrigger(num) {
    const dropdown = document.getElementById("form-service-select");
    if(!dropdown) return;

    dropdown.value = num;
    currentFormStep = 2; // Route direct client tracking loops to operational category selection view
    UpdateFormStepUI();

    // Smooth transit mapping configurations
    const targetSection = document.getElementById("request-section");
    if(targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
    }

    const item = SERVICES_DATA.find(s => s.num === parseInt(num));
    const title = item ? (currentLanguage === 'hi' ? item.hi : item.en) : "";
    ShowToast(currentLanguage === 'hi' ? `${title} चयनित। आगे का विवरण भरें।` : `${title} selected inside request routing channels.`, "success");
}

/**
 * ==========================================================================
 * UTILITY NOTIFICATION COMPONENT TOAST SYSTEM PROVIDERS
 * ==========================================================================
 */
function ShowToast(msg, type = "success") {
    let container = document.getElementById("toast-container");
    if(!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        container.className = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = "toast-alert";
    
    let icon = "fa-circle-check";
    if(type === "error") {
        icon = "fa-circle-xmark";
        toast.style.borderLeftColor = "var(--email-orange)";
    } else if (type === "info") {
        icon = "fa-circle-info";
        toast.style.borderLeftColor = "var(--accent-cyan)";
    }

    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${msg}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(100%)";
        toast.style.transition = "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
        setTimeout(() => { toast.remove(); }, 400);
    }, 4000);
}