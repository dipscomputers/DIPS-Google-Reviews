/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { GOOGLE_REVIEW_URL, REVIEWS_DATA } from './data/reviews';
import { SERVICE_REVIEWS_BY_ID } from './data/serviceReviews';
import {
  Star,
  Copy,
  ExternalLink,
  RotateCw,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  Check,
  BadgeCheck,
  MessageSquare,
  Tag,
  Send,
  ThumbsUp,
  User,
  Globe,
  Share2,
  X,
  ChevronDown,
  Search,
  Volume2,
  VolumeX,
} from 'lucide-react';

type LegacyCategory = 'csc' | 'computer' | 'online';

interface ServiceOption {
  id: string;
  label: string;
  matchTerms: string[];
  searchAliases: string[];
  categories?: LegacyCategory[];
}

interface TopicCategory {
  id: string;
  icon: string;
  label: string;
  labelEn: string;
  details: string;
  defaultCategories: LegacyCategory[];
  searchAliases: string[];
  services: ServiceOption[];
}

const SERVICE_TOPICS: TopicCategory[] = [
  {
    id: 'computer',
    icon: '💻',
    label: 'Computer Courses',
    labelEn: 'Computer Courses',
    details: 'MS-CIT, Tally Prime, Excel, Graphic Designing...',
    defaultCategories: ['computer'],
    searchAliases: ['computer', 'course', 'class', 'institute', 'mkcl', 'कॉम्प्युटर', 'कोर्स', 'क्लास', 'संगणक'],
    services: [
      {
        id: 'mscit',
        label: 'MS-CIT',
        matchTerms: ['ms-cit', 'mscit'],
        searchAliases: ['mscit', 'ms-cit', 'ms cit', 'mkcl', 'एमएससीआयटी', 'एमएस सीआयटी', 'basic course', 'computer'],
      },
      {
        id: 'tally',
        label: 'Tally Prime with GST',
        matchTerms: ['tally', 'gst'],
        searchAliases: ['tally', 'tally prime', 'gst', 'accounting', 'account', 'टॅली', 'जीएसटी', 'अकाउंटिंग'],
      },
      {
        id: 'excel',
        label: 'Advanced Excel',
        matchTerms: ['excel'],
        searchAliases: ['excel', 'advanced excel', 'ms excel', 'klic excel', 'spreadsheet', 'एक्सेल', 'अॅडव्हान्स एक्सेल'],
      },
      {
        id: 'basic_computer',
        label: 'Basic Computer',
        matchTerms: ['बेसिक', 'basic', 'word', 'powerpoint'],
        searchAliases: ['basic', 'basic computer', 'ms word', 'word', 'powerpoint', 'office', 'बेसिक', 'बेसिक कॉम्प्युटर', 'वर्ड', 'पॉवरपॉईंट'],
      },
      {
        id: 'graphic_design',
        label: 'Graphic Designing',
        matchTerms: ['graphic', 'dtp', 'डिझाईन', 'कोरल', 'फोटोशॉप', 'पेजमेकर'],
        searchAliases: ['graphic', 'design', 'graphic designing', 'dtp', 'photoshop', 'corel', 'coreldraw', 'pagemaker', 'banner', 'ग्राफिक', 'डिझाईन', 'डिझायनिंग', 'कोरल', 'फोटोशॉप', 'पेजमेकर', 'डीटीपी'],
      },
      {
        id: 'hardware',
        label: 'IT Hardware Support',
        matchTerms: ['हार्डवेअर', 'hardware', 'सॉफ्टवेअर'],
        searchAliases: ['hardware', 'it hardware', 'support', 'repair', 'software', 'pc repair', 'laptop', 'हार्डवेअर', 'सॉफ्टवेअर', 'रिपेअर'],
      },
      {
        id: 'ai_digital',
        label: 'AI & Digital Skills',
        matchTerms: ['डिजिटल', 'digital', 'klic', 'इंटरनेट'],
        searchAliases: ['ai', 'digital', 'digital skills', 'chatgpt', 'gemini', 'klic', 'internet', 'एआय', 'डिजिटल', 'डिजिटल स्किल्स', 'इंटरनेट'],
      },
      {
        id: 'other_courses',
        label: 'Other Courses',
        matchTerms: [],
        searchAliases: ['other course', 'other courses', 'klic', 'itar course', 'इतर कोर्स', 'दुसरे कोर्स'],
      },
    ],
  },
  {
    id: 'aaple_sarkar',
    icon: '🏛️',
    label: 'आपले सरकार सेवा',
    labelEn: 'Aaple Sarkar Services',
    details: 'उत्पन्न, जात, डोमिसाईल, नॉन क्रिमीलेयर...',
    defaultCategories: ['csc'],
    searchAliases: ['aaple sarkar', 'csc', 'setu', 'dakhla', 'certificate', 'आपले सरकार', 'सेतू', 'दाखला', 'प्रमाणपत्र', 'सरकारी'],
    services: [
      {
        id: 'income_cert',
        label: 'उत्पन्नाचा दाखला',
        matchTerms: ['उत्पन्न', 'इन्कम', 'income'],
        searchAliases: ['utpanna', 'utpannacha', 'utpana', 'utpanna dakhla', 'utpannacha dakhla', 'income', 'income certificate', 'aay pramanpatra', 'उत्पन्न', 'उत्पन्नाचा', 'उत्पन्नाचा दाखला', 'इन्कम', 'इनकम'],
      },
      {
        id: 'caste_cert',
        label: 'जातीचा दाखला',
        matchTerms: ['जातीचा', 'जात', 'caste'],
        searchAliases: ['jat', 'jati', 'jaticha', 'jaat', 'jaticha dakhla', 'caste', 'caste certificate', 'cast', 'जात', 'जातीचा', 'जातीचा दाखला', 'कास्ट'],
      },
      {
        id: 'domicile_cert',
        label: 'डोमिसाईल प्रमाणपत्र',
        matchTerms: ['डोमिसाईल', 'रहिवासी', 'domicile', 'अधिवास'],
        searchAliases: ['domicile', 'domisail', 'rahivasi', 'rahivashi', 'adhivas', 'nationality', 'age nationality', 'डोमिसाईल', 'रहिवासी', 'अधिवास', 'राष्ट्रीयत्व', 'डोमिसाइल'],
      },
      {
        id: 'ncl_cert',
        label: 'नॉन क्रिमीलेयर प्रमाणपत्र',
        matchTerms: ['नॉन-क्रिमीलेअर', 'नॉन क्रिमीलेयर', 'non-creamy'],
        searchAliases: ['ncl', 'non creamy', 'non-creamy', 'non creamy layer', 'creamy layer', 'krimileyer', 'नॉन क्रिमीलेयर', 'नॉन-क्रिमीलेअर', 'एनसीएल'],
      },
      {
        id: 'farmer_cert',
        label: 'शेतकरी दाखला',
        matchTerms: ['शेतकरी', 'शेती'],
        searchAliases: ['shetkari', 'shetkari dakhla', 'farmer certificate', 'farmer dakhla', 'agriculturist', 'शेतकरी', 'शेतकरी दाखला', 'शेती दाखला'],
      },
      {
        id: 'aaple_other',
        label: 'इतर सेवा',
        matchTerms: [],
        searchAliases: ['other', 'itar', 'itar seva', 'csc', 'setu', 'इतर', 'इतर सेवा'],
      },
    ],
  },
  {
    id: 'krushi',
    icon: '🌾',
    label: 'कृषी सेवा',
    labelEn: 'Agriculture Services',
    details: 'महाडीबीटी, पोकरा २.०, सातबारा, पीक विमा...',
    defaultCategories: ['csc'],
    searchAliases: ['krushi', 'krishi', 'sheti', 'agriculture', 'agri', 'yojana', 'कृषी', 'शेती', 'योजना', 'शेतकरी'],
    services: [
      {
        id: 'mahadbt_krushi',
        label: 'महाडीबीटी कृषी योजना',
        matchTerms: ['अनुदान', 'शेती', 'योजना', 'mahadbt'],
        categories: ['csc', 'online'],
        searchAliases: ['mahadbt', 'maha dbt', 'mahadbt krushi', 'krushi yojana', 'anudan', 'subsidy', 'tractor', 'drip', 'महाडीबीटी', 'महाडीबीटी कृषी', 'कृषी योजना', 'अनुदान'],
      },
      {
        id: 'pocra',
        label: 'पोकरा २.० योजना',
        matchTerms: ['शेती', 'योजना', 'शेतकरी'],
        searchAliases: ['pocra', 'pokra', 'pocra 2.0', 'pokra 2', 'nanaji', 'पोकरा', 'पोकरा २.०', 'पोकरा 2.0', 'नानाजी देशमुख'],
      },
      {
        id: 'satbara',
        label: 'डिजिटल सातबारा',
        matchTerms: ['७/१२', '८अ', 'सातबारा', 'उतारे'],
        searchAliases: ['7/12', '712', '7-12', 'satbara', 'saatbara', 'digital satbara', '8a', '8-a', 'utara', 'mahabhulekh', 'bhulekh', 'ferfar', 'सातबारा', 'डिजिटल सातबारा', '७/१२', '८अ', 'उतारा', 'भूलेख', 'फेरफार'],
      },
      {
        id: 'crop_insurance',
        label: 'पीक विमा',
        matchTerms: ['पीक विमा', 'crop insurance', 'ई-पीक'],
        searchAliases: ['pik vima', 'pikvima', 'peek vima', 'crop insurance', 'vima', 'bima', 'pmfby', 'e pik', 'e pik pahani', 'पीक विमा', 'पीकविमा', 'विमा', 'ई-पीक पाहणी', 'क्रॉप इन्शुरन्स'],
      },
      {
        id: 'solar_pump',
        label: 'सौर कृषी पंप योजना',
        matchTerms: ['शेती', 'अनुदान', 'शेतकरी'],
        searchAliases: ['solar', 'solar pump', 'saur', 'saur pump', 'krushi pump', 'kusum', 'magel tyala', 'सौर', 'सौर पंप', 'सौर कृषी पंप', 'कुसुम', 'मागेल त्याला'],
      },
      {
        id: 'farmer_id',
        label: 'फार्मर आयडी नोंदणी',
        matchTerms: ['शेतकरी', 'शेती'],
        searchAliases: ['farmer', 'farmer id', 'farmerid', 'agristack', 'agri stack', 'kisan id', 'shetkari id', 'farmer registration', 'फार्मर', 'फार्मर आयडी', 'शेतकरी आयडी', 'नोंदणी', 'अॅग्रीस्टॅक'],
      },
      {
        id: 'pm_kisan',
        label: 'पीएम किसान योजना',
        matchTerms: ['pm किसान', 'pm kisan', 'किसान', 'ई-केवायसी'],
        searchAliases: ['pm kisan', 'pmkisan', 'kisan', 'ekyc', 'e-kyc', 'kisan yojana', 'namo shetkari', 'पीएम किसान', 'किसान', 'ई-केवायसी', 'नमो शेतकरी'],
      },
      {
        id: 'krushi_other',
        label: 'इतर सेवा',
        matchTerms: [],
        searchAliases: ['other krushi', 'itar krushi', 'sheti', 'इतर कृषी', 'इतर सेवा'],
      },
    ],
  },
  {
    id: 'student',
    icon: '🎓',
    label: 'Student & Career Services',
    labelEn: 'Student & Career Services',
    details: 'Scholarship, Admission, CET/NEET/JEE, Jobs...',
    defaultCategories: ['online'],
    searchAliases: ['student', 'career', 'college', 'school', 'exam', 'विद्यार्थी', 'कॉलेज', 'परीक्षा', 'करिअर'],
    services: [
      {
        id: 'scholarship',
        label: 'Scholarship Forms',
        matchTerms: ['स्कॉलरशिप', 'scholarship', 'mahadbt'],
        searchAliases: ['scholarship', 'scholership', 'mahadbt scholarship', 'shishyavrutti', 'स्कॉलरशिप', 'शिष्यवृत्ती', 'महाडीबीटी स्कॉलरशिप'],
      },
      {
        id: 'admission',
        label: 'Online Admission',
        matchTerms: ['ऍडमिशन', 'admission', 'कॉलेज'],
        searchAliases: ['admission', 'online admission', 'college admission', 'pravesh', 'fyjc', '11th', '12th', 'ऍडमिशन', 'प्रवेश', 'कॉलेज प्रवेश', 'ऑनलाइन प्रवेश'],
      },
      {
        id: 'cet_neet_jee',
        label: 'MHT-CET / NEET / JEE Forms',
        matchTerms: ['neet', 'cet', 'सीईटी', 'नीट', 'स्पर्धा परीक्षा'],
        searchAliases: ['cet', 'mht-cet', 'mhtcet', 'neet', 'jee', 'entrance', 'exam form', 'सीईटी', 'नीट', 'जेईई', 'प्रवेश परीक्षा'],
      },
      {
        id: 'govt_job',
        label: 'Government Job Forms',
        matchTerms: ['भरती', 'नोकरी', 'mpsc', 'job', 'स्पर्धा'],
        searchAliases: ['job', 'govt job', 'government job', 'bharti', 'nokri', 'naukri', 'mpsc', 'police bharti', 'talathi', 'ibps', 'tcs', 'ssc', 'भरती', 'नोकरी', 'सरकारी नोकरी', 'पोलीस भरती', 'तलाठी'],
      },
      {
        id: 'hall_ticket',
        label: 'Hall Ticket & Result',
        matchTerms: ['हॉल तिकीट', 'रिझल्ट', 'परीक्षेचे', 'एक्झाम'],
        searchAliases: ['hall ticket', 'hallticket', 'admit card', 'result', 'nikal', 'marksheet', 'हॉल तिकीट', 'रिझल्ट', 'निकाल', 'प्रवेशपत्र'],
      },
      {
        id: 'resume',
        label: 'Resume / Biodata Making',
        matchTerms: ['रिझ्युमे', 'resume', 'cv'],
        searchAliases: ['resume', 'cv', 'biodata', 'bio data', 'curriculum vitae', 'रिझ्युमे', 'बायोडाटा', 'सीव्ही'],
      },
      {
        id: 'student_other',
        label: 'Other Services',
        matchTerms: [],
        searchAliases: ['other student', 'project', 'assignment', 'इतर विद्यार्थी', 'इतर सेवा'],
      },
    ],
  },
  {
    id: 'digital',
    icon: '✍️',
    label: 'Digital & Other Services',
    labelEn: 'Digital & Other Services',
    details: 'PAN Card, Passport, Voter ID, Printing, Photo...',
    defaultCategories: ['online'],
    searchAliases: ['digital', 'online', 'cyber', 'cafe', 'print', 'डिजिटल', 'ऑनलाइन', 'सायबर'],
    services: [
      {
        id: 'pan_card',
        label: 'PAN Card Services',
        matchTerms: ['पॅन', 'pan'],
        searchAliases: ['pan', 'pancard', 'pan card', 'nsdl', 'uti', 'pan link', 'pan correction', 'new pan', 'minor pan', 'पॅन', 'पॅन कार्ड', 'पॅनकार्ड'],
      },
      {
        id: 'passport',
        label: 'Passport Services',
        matchTerms: ['पासपोर्ट', 'passport', 'pcc'],
        searchAliases: ['passport', 'passport seva', 'new passport', 'tatkal passport', 'passport renewal', 'reissue', 'pcc', 'popsk', 'ecr', 'ecnr', 'पासपोर्ट', 'नवीन पासपोर्ट', 'तत्काळ पासपोर्ट'],
      },
      {
        id: 'driving_licence',
        label: 'Driving Licence / RTO Seva',
        matchTerms: ['लायसन्स', 'आरटीओ', 'licence', 'license', 'rto', 'hsrp'],
        searchAliases: ['driving licence', 'driving license', 'dl', 'll', 'learning licence', 'learning license', 'rto', 'parivahan', 'vahan', 'hsrp', 'rc transfer', 'e challan', 'echallan', 'mparivahan', 'vehicle insurance', 'लायसन्स', 'ड्रायव्हिंग लायसन्स', 'लर्निंग लायसन्स', 'आरटीओ'],
      },
      {
        id: 'voter_id',
        label: 'Voter ID Services',
        matchTerms: ['मतदान', 'voter'],
        categories: ['csc', 'online'],
        searchAliases: ['voter', 'voter id', 'voterid', 'matdan', 'matdan card', 'election card', 'epic', 'मतदान', 'मतदान कार्ड', 'ओळखपत्र', 'व्होटर आयडी'],
      },
      {
        id: 'ration_card',
        label: 'Ration Card Services',
        matchTerms: ['रेशन', 'ration'],
        categories: ['csc', 'online'],
        searchAliases: ['ration', 'ration card', 'rationcard', 'e-ration', 'eration', 'rc', 'rcms', 'mahafood', 'reshan', 'reshan card', 'रेशन', 'रेशन कार्ड', 'ई-रेशन कार्ड', 'शिधापत्रिका'],
      },
      {
        id: 'ayushman_card',
        label: 'Ayushman Bharat Card / Health Card',
        matchTerms: ['आयुष्मान', 'आयुष्यमान', 'ayushman', 'abha', 'आभा'],
        categories: ['csc', 'online'],
        searchAliases: ['ayushman', 'ayushman card', 'ayushman bharat', 'pmjay', 'mjpjay', 'vaya vandana', 'golden card', 'health card', 'abha', 'abha card', 'आयुष्मान', 'आयुष्यमान', 'आयुष्मान कार्ड', 'वय वंदना', 'आभा कार्ड', 'हेल्थ कार्ड'],
      },
      {
        id: 'bandhkam_kamgar',
        label: 'Bandhkam Kamgar Nondani',
        matchTerms: ['बांधकाम', 'कामगार', 'bandhkam', 'kamgar', 'mahabocw'],
        categories: ['csc', 'online'],
        searchAliases: ['bandhkam', 'bandhkam kamgar', 'kamgar', 'kamgar nondani', 'mahabocw', 'bocw', 'bhandi sanch', 'safety kit', 'labour card', 'construction worker', 'बांधकाम', 'कामगार', 'बांधकाम कामगार', 'कामगार नोंदणी', 'भांडी संच'],
      },
      {
        id: 'shop_act_udyam',
        label: 'Shop Act, Udyam Aadhaar & Business Reg.',
        matchTerms: ['शॉप ॲक्ट', 'उद्यम', 'फूड लायसन्स', 'गुमास्ता', 'shop act', 'udyam', 'fssai', 'msme', 'gumasta'],
        categories: ['csc', 'online'],
        searchAliases: ['shop act', 'shopact', 'gumasta', 'form f', 'udyam', 'udyam aadhaar', 'udyam registration', 'msme', 'fssai', 'food license', 'food licence', 'business registration', 'cmegp', 'mudra', 'foscos', 'शॉप ॲक्ट', 'शॉप एक्ट', 'गुमास्ता', 'उद्यम', 'उद्यम आधार', 'उद्यम नोंदणी', 'फूड लायसन्स', 'व्यवसाय नोंदणी'],
      },
      {
        id: 'online_forms',
        label: 'Online Form Filling',
        matchTerms: ['ऑनलाइन फॉर्म', 'फॉर्म', 'form'],
        searchAliases: ['online form', 'form', 'form filling', 'apply', 'arji', 'arj', 'ऑनलाइन फॉर्म', 'फॉर्म', 'अर्ज'],
      },
      {
        id: 'xerox_print',
        label: 'Xerox, Printing & Scanning',
        matchTerms: ['प्रिंट', 'झेरॉक्स', 'स्कॅन'],
        searchAliases: ['xerox', 'zerox', 'print', 'printing', 'color print', 'scan', 'scanning', 'pdf', 'photocopy', 'झेरॉक्स', 'प्रिंट', 'प्रिंटिंग', 'स्कॅन', 'स्कॅनिंग', 'कलर प्रिंट'],
      },
      {
        id: 'passport_photo',
        label: 'Photo Studio, Passport Photo & Printing',
        matchTerms: ['पासपोर्ट साईज', 'फोटो', 'फोटो स्टुडिओ', 'photo studio', 'restoration', 'pvc card'],
        searchAliases: ['photo', 'photo studio', 'studio', 'passport photo', 'passport size', 'passport size photo', 'urgent photo', 'old photo restore', 'photo restoration', 'glossy print', 'pvc card', 'postcard photo', 'color print', 'फोटो', 'फोटो स्टुडिओ', 'स्टुडिओ', 'पासपोर्ट फोटो', 'पासपोर्ट साईज फोटो', 'पीव्हीसी कार्ड', 'जुना फोटो'],
      },
      {
        id: 'lamination',
        label: 'Lamination & Binding',
        matchTerms: ['लॅमिनेशन', 'lamination'],
        searchAliases: ['lamination', 'laminate', 'binding', 'spiral', 'spiral binding', 'लॅमिनेशन', 'बायंडिंग', 'स्पायरल'],
      },
      {
        id: 'typing',
        label: 'Marathi & English Typing',
        matchTerms: ['टायपिंग', 'typing'],
        categories: ['computer', 'online'],
        searchAliases: ['typing', 'marathi typing', 'english typing', 'typist', 'letter', 'application typing', 'टायपिंग', 'मराठी टायपिंग', 'इंग्रजी टायपिंग', 'इंग्लिश टायपिंग'],
      },
      {
        id: 'ticket_banking',
        label: 'Ticket Booking, Bill Payment & Banking',
        matchTerms: ['तिकीट', 'रेल्वे', 'बस', 'बिल', 'वीज बिल', 'बँकिंग', 'aeps', 'money transfer', 'ticket', 'fastag', 'lic'],
        categories: ['csc', 'online'],
        searchAliases: ['ticket', 'ticket booking', 'train ticket', 'railway', 'irctc', 'tatkal', 'bus ticket', 'msrtc', 'flight ticket', 'bill', 'bill payment', 'light bill', 'mahavitaran', 'lic', 'emi', 'fastag', 'recharge', 'gas booking', 'banking', 'aeps', 'money transfer', 'paynearby', 'mini statement', 'cash withdrawal', 'balance check', 'darshan pass', 'तिकीट', 'रेल्वे तिकीट', 'बस तिकीट', 'विमान तिकीट', 'बिल', 'वीज बिल', 'लाईट बिल', 'पैसे', 'मनी ट्रान्सफर', 'बँकिंग', 'फास्टॅग', 'रिचार्ज'],
      },
      {
        id: 'kalyankari_yojana',
        label: 'Shaskiya Kalyankari Yojana',
        matchTerms: ['लाडकी बहीण', 'निराधार', 'श्रावणबाळ', 'ई-श्रम', 'हयातीचा दाखला', 'विश्वकर्मा', 'वयोश्री', 'कल्याणकारी', 'ladki bahin', 'eshram', 'jeevan pramaan', 'vishwakarma', 'pension'],
        categories: ['csc', 'online'],
        searchAliases: ['kalyankari yojana', 'shaskiya yojana', 'government scheme', 'ladki bahin', 'majhi ladki bahin', 'sanjay gandhi niradhar', 'shravanbal', 'pension', 'widow pension', 'jeevan pramaan', 'life certificate', 'hayaticha dakhla', 'eshram', 'e-shram', 'e shram', 'eshram card', 'pm vishwakarma', 'vishwakarma', 'vayoshri', 'udid', 'divyang', 'lek ladki', 'sukanya', 'atal pension', 'लाडकी बहीण', 'माझी लाडकी बहीण', 'संजय गांधी निराधार', 'निराधार', 'श्रावणबाळ', 'पेन्शन', 'ई-श्रम', 'ई-श्रम कार्ड', 'हयातीचा दाखला', 'पीएम विश्वकर्मा', 'वयोश्री', 'लेक लाडकी', 'कल्याणकारी योजना', 'शासकीय योजना'],
      },
      {
        id: 'overall_general',
        label: 'Overall / General Reviews',
        matchTerms: ['सर्वसामान्य', 'दिप्स कॉम्प्युटर्स', 'overall', 'general', 'dips computers'],
        categories: ['computer', 'csc', 'online'],
        searchAliases: ['overall', 'general', 'review', 'overall review', 'general review', 'dips', 'dips computers', 'all services', 'best center', 'feedback', 'सर्वसामान्य', 'जनरल', 'एकूण', 'रिव्ह्यू', 'दिप्स', 'दिप्स कॉम्प्युटर्स'],
      },
      {
        id: 'digital_other',
        label: 'Other Services',
        matchTerms: [],
        searchAliases: ['other', 'pf', 'इतर'],
      },
    ],
  },
];

// Business configuration for DIPs Computers matching the exact reference UI
const BUSINESS_DATA = {
  prefix: "MKCL's Authorized Learning Center For,",
  name: 'DIPs Computers',
  logo: 'https://blogger.googleusercontent.com/img/a/AVvXsEgnbNMNM_EqpDyQSqW9ncSuuuTWPL4O3qTCxY6bRvfwp5r83CtUsP0FYf19hveo9KcTlvujYd5Wobnjz1nRO0-ZolOim5gRImhZQmhKHIWcrqKf6RDoQVoYwrgUxT0a6SPdBs975K3dLArV9nocqTXzCaJ92561kvcyQXbbvUSh5TwkHp7wSixT1fs-kDAR=s1600',
  tagline: 'CSC & Aaple Sarkar Seva Kendra',
  subDescription: 'MKCL Authorized Learning Center & Digital Services Hub',
  phone: '9049102035',
  whatsapp: '919049102035',
  facebook: 'https://www.facebook.com/profile.php?id=100089675709187',
  instagram: 'https://www.instagram.com/dipscomputers?srtk=MWY5eWczazNvMnFpeA==',
  website: 'https://www.dipscomputers.in/',
  google_review_url: GOOGLE_REVIEW_URL,
  business_type: 'Computer & CSC Center',
  topics: SERVICE_TOPICS,
};

// Google "G" Icon
function GoogleGIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.03h3.88c2.27-2.09 3.665-5.17 3.665-9.12z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.03c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.13C3.26 21.36 7.33 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29c-.25-.72-.38-1.49-.38-2.29s.13-1.57.38-2.29V6.58H1.25C.45 8.18 0 10.03 0 12s.45 3.82 1.25 5.42l4.03-3.13z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.13c.95-2.83 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

// Social Icons SVGs for exact reference match
function WhatsAppIcon({ className = 'w-4.5 h-4.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function FacebookIcon({ className = 'w-4.5 h-4.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-4.5 h-4.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

export default function App() {
  // Rating: 0 = unrated, 1-5 = stars
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);

  // Sound mute preference persisted across visits
  const [isSoundMuted, setIsSoundMuted] = useState<boolean>(() => {
    try {
      return localStorage.getItem('dips_sound_muted') === 'true';
    } catch {
      return false;
    }
  });

  const toggleSoundMute = () => {
    setIsSoundMuted((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('dips_sound_muted', String(next));
      } catch {
        // storage fallback
      }
      return next;
    });
  };

  // Search input for quick Marathi + English + Hinglish service lookup
  const [serviceSearch, setServiceSearch] = useState<string>('');
  // Expanded topic accordion id
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(null);
  // Selected service ids across topics
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  // Custom text box input keyword & radio selection state
  const [customKeyword, setCustomKeyword] = useState<string>('');
  const [isCustomSelected, setIsCustomSelected] = useState<boolean>(false);

  // Lookup helper to resolve a selected service id to its topic and service metadata
  const findServiceById = useMemo(() => {
    const map = new Map<string, { topic: TopicCategory; service: ServiceOption }>();
    for (const topic of SERVICE_TOPICS) {
      for (const service of topic.services) {
        map.set(service.id, { topic, service });
      }
    }
    return map;
  }, []);

  // Ranked Marathi + English + Hinglish service search across all 37 services
  const searchResults = useMemo(() => {
    const rawQuery = serviceSearch.trim().toLowerCase();
    if (!rawQuery) return [];

    const compact = (s: string) => s.toLowerCase().replace(/[\s\-_/.,()]/g, '');
    const normalizedQuery = rawQuery.replace(/\s+/g, ' ');
    const compactQuery = compact(rawQuery);
    const queryWords = normalizedQuery.split(' ').filter(Boolean);

    const scored: { topic: TopicCategory; service: ServiceOption; score: number }[] = [];

    for (const topic of SERVICE_TOPICS) {
      const topicTerms = [topic.label, topic.labelEn, ...topic.searchAliases].map((t) => t.toLowerCase());

      for (const service of topic.services) {
        const aliases = [service.label, ...service.searchAliases].map((t) => t.toLowerCase());
        const compactAliases = aliases.map(compact);
        let bestScore = 0;

        for (let i = 0; i < aliases.length; i++) {
          const alias = aliases[i];
          const cAlias = compactAliases[i];
          if (alias === normalizedQuery || (compactQuery.length >= 2 && cAlias === compactQuery)) {
            bestScore = Math.max(bestScore, 100);
          } else if (alias.startsWith(normalizedQuery) || (compactQuery.length >= 2 && cAlias.startsWith(compactQuery))) {
            bestScore = Math.max(bestScore, 80);
          } else if (alias.includes(normalizedQuery) || (compactQuery.length >= 2 && cAlias.includes(compactQuery))) {
            bestScore = Math.max(bestScore, 55);
          }
        }

        // Check multi-word match across combined service + topic text
        if (bestScore === 0 && queryWords.length > 1) {
          const combinedText = `${aliases.join(' ')} ${topicTerms.join(' ')}`;
          const compactCombined = compact(combinedText);
          if (queryWords.every((w) => combinedText.includes(w) || compactCombined.includes(compact(w)))) {
            bestScore = 40;
          }
        }

        // Fallback: match topic name/alias
        if (bestScore === 0) {
          const topicMatched = topicTerms.some(
            (t) => t.includes(normalizedQuery) || (compactQuery.length >= 2 && compact(t).includes(compactQuery))
          );
          if (topicMatched) {
            bestScore = 25;
          }
        }

        if (bestScore > 0) {
          scored.push({ topic, service, score: bestScore });
        }
      }
    }

    return scored.sort((a, b) => b.score - a.score);
  }, [serviceSearch]);

  // Generated reviews state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedReviews, setGeneratedReviews] = useState<string[]>([]);
  const [selectedReviewIndex, setSelectedReviewIndex] = useState<number>(-1);

  // Low rating feedback form
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackPhone, setFeedbackPhone] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  // Font size preference for reviews: 'normal' (14.5px), 'large' (17px - default), 'xlarge' (20px)
  const [reviewFontSize, setReviewFontSize] = useState<'normal' | 'large' | 'xlarge'>('large');

  // Track used reviews across sessions in localStorage so no review repeats
  const [usedReviews, setUsedReviews] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('dips_used_reviews_list');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Track already-shown (displayed) reviews in localStorage so "More Reviews" never repeats until the full pool is cycled
  const [seenReviews, setSeenReviews] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('dips_seen_reviews_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Get dynamic font size classes for the review text
  const getReviewTextClass = () => {
    switch (reviewFontSize) {
      case 'normal':
        return 'text-[14px] sm:text-[15px] leading-relaxed';
      case 'xlarge':
        return 'text-[18px] sm:text-[20px] leading-relaxed font-semibold';
      case 'large':
      default:
        return 'text-[16px] sm:text-[17.5px] leading-relaxed font-semibold';
    }
  };

  // DOM element refs for automatic smooth scrolling without manual user scrolling
  const optionsSectionRef = useRef<HTMLDivElement>(null);
  const reviewsSectionRef = useRef<HTMLDivElement>(null);
  const bottomActionsRef = useRef<HTMLDivElement>(null);
  const feedbackSectionRef = useRef<HTMLDivElement>(null);

  // Helper to mark a review as used and save to localStorage
  const markReviewAsUsed = (reviewText: string) => {
    if (!reviewText) return;
    setUsedReviews((prev) => {
      if (prev.includes(reviewText)) return prev;
      const updated = [...prev, reviewText];
      try {
        localStorage.setItem('dips_used_reviews_list', JSON.stringify(updated));
      } catch {
        // quota fallback
      }
      return updated;
    });
  };

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Show Toast helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Universal robust smooth scroll helper that works reliably across all mobile browsers, iframes, and overflow containers
  const smoothScrollToElement = (element: HTMLElement | null, offset = -20) => {
    if (!element) return;

    const performScroll = () => {
      try {
        const rect = element.getBoundingClientRect();
        const scrollTop =
          window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
        const targetTop = Math.max(0, rect.top + scrollTop + offset);

        window.scrollTo({
          top: targetTop,
          behavior: 'smooth',
        });
      } catch {
        try {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } catch {
          // fallback
        }
      }
    };

    performScroll();
    requestAnimationFrame(performScroll);
    setTimeout(performScroll, 60);
    setTimeout(performScroll, 180);
  };

  // Auto-scroll directly down to the action buttons (Review us on Google, More Reviews, Reset)
  const scrollToGeneratedButtons = () => {
    const target = bottomActionsRef.current || document.getElementById('generated-bottom-actions');
    if (!target) {
      const fallback = reviewsSectionRef.current || document.getElementById('generated-reviews-section');
      if (fallback) smoothScrollToElement(fallback, -16);
      return;
    }

    const performScroll = () => {
      try {
        const rect = target.getBoundingClientRect();
        const scrollTop =
          window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
        // Scroll so that the bottom action buttons are in the lower portion of the viewport with comfortable clearance
        const targetTop = Math.max(0, rect.bottom + scrollTop - window.innerHeight + 24);

        window.scrollTo({
          top: targetTop,
          behavior: 'smooth',
        });
      } catch {
        // fallback
      }

      try {
        target.scrollIntoView({ behavior: 'smooth', block: 'end' });
      } catch {
        // fallback
      }
    };

    performScroll();
    requestAnimationFrame(performScroll);
    setTimeout(performScroll, 70);
    setTimeout(performScroll, 180);
    setTimeout(performScroll, 320);
  };

  // Auto-scroll directly down to the action buttons whenever reviews are created or loaded
  useEffect(() => {
    if (generatedReviews.length > 0) {
      const scrollTimer = setTimeout(() => {
        scrollToGeneratedButtons();
      }, 50);
      return () => clearTimeout(scrollTimer);
    }
  }, [generatedReviews]);

  // Handle star selection - Automatically scrolls smoothly to options so user doesn't have to scroll down!
  const handleRatingSelect = (rating: number) => {
    setSelectedRating(rating);
    setGeneratedReviews([]);
    setSelectedReviewIndex(-1);
    setFeedbackSubmitted(false);

    // Play star chime audio effect (magical arpeggio for 5 stars)
    playStarChimeSound(rating);

    if (rating >= 4) {
      confetti({
        particleCount: rating === 5 ? 50 : 30,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#7c3aed', '#4f46e5', '#fbbf24', '#34A853'],
      });

      // Auto-scroll directly to options so user doesn't have to scroll manually
      setTimeout(() => {
        smoothScrollToElement(optionsSectionRef.current, -20);
      }, 50);
    } else {
      setTimeout(() => {
        smoothScrollToElement(feedbackSectionRef.current, -20);
      }, 50);
    }
  };

  // Reset rating, keywords and reviews state to starting point
  const handleReset = () => {
    setSelectedRating(0);
    setHoverRating(0);
    setGeneratedReviews([]);
    setSelectedReviewIndex(-1);
    setSelectedKeywords([]);
    setExpandedTopicId(null);
    setServiceSearch('');
    setCustomKeyword('');
    setIsCustomSelected(false);
    setFeedbackSubmitted(false);
    setFeedbackMessage('');
    triggerToast('🔄 Reset successfully!');
  };

  // Toggle service selection inside a topic (Enforce max 1 or 2 options at a time)
  const toggleKeyword = (serviceId: string) => {
    if (selectedKeywords.includes(serviceId)) {
      setSelectedKeywords(selectedKeywords.filter((k) => k !== serviceId));
    } else {
      const currentTotal = selectedKeywords.length + (isCustomSelected ? 1 : 0);
      if (currentTotal >= 2) {
        triggerToast('⚠️ कमाल २ पर्याय निवडता येतील (Maximum 2 options allowed)');
        return;
      }
      setSelectedKeywords([...selectedKeywords, serviceId]);
    }
  };

  // Toggle accordion expansion for a topic category
  const toggleTopicExpand = (topicId: string) => {
    setExpandedTopicId((prev) => (prev === topicId ? null : topicId));
  };

  // Toggle Custom Reviews Text Box (Enforce max 1 or 2 options at a time)
  const toggleCustomSelection = () => {
    if (isCustomSelected) {
      setIsCustomSelected(false);
    } else {
      const currentTotal = selectedKeywords.length;
      if (currentTotal >= 2) {
        triggerToast('⚠️ कमाल २ पर्याय निवडता येतील (Maximum 2 options allowed)');
        return;
      }
      setIsCustomSelected(true);
      setExpandedTopicId(null);
    }
  };

  // Fair Fisher-Yates shuffle helper for unbiased randomization
  const shuffleArray = <T,>(items: T[]): T[] => {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  // Helper to get matching review pool for a selected service (strictly prioritizes dedicated curated reviews)
  const getPoolForService = (
    serviceId: string
  ): { id: string | number; text: string; lang?: 'mr' | 'en' | 'hi' }[] => {
    const dedicated = SERVICE_REVIEWS_BY_ID[serviceId];
    if (dedicated && dedicated.length > 0) {
      return dedicated;
    }

    const entry = findServiceById.get(serviceId);
    if (!entry) return REVIEWS_DATA;

    const allowedCategories = entry.service.categories ?? entry.topic.defaultCategories;
    const categoryPool = REVIEWS_DATA.filter((r) => allowedCategories.includes(r.category));

    if (entry.service.matchTerms.length > 0) {
      const keywordPool = categoryPool.filter((r) => {
        const lower = r.text.toLowerCase();
        return entry.service.matchTerms.some((term) => lower.includes(term.toLowerCase()));
      });
      if (keywordPool.length >= 3) return keywordPool;
      // Top up with category pool if fewer than 3 exact matches exist
      if (keywordPool.length > 0) {
        const seen = new Set(keywordPool.map((r) => r.id));
        const extra = categoryPool.filter((r) => !seen.has(r.id));
        return [...keywordPool, ...extra];
      }
    }

    return categoryPool.length > 0 ? categoryPool : REVIEWS_DATA;
  };

  // Generate AI Reviews strictly based on selected services and custom text without repeating
  const handleGenerateAIReviews = () => {
    const totalSelected = selectedKeywords.length + (isCustomSelected ? 1 : 0);

    // If nothing selected, guide user to select 1 or 2 options
    if (totalSelected === 0) {
      triggerToast('⚠️ कृपया १ किंवा कमाल २ सेवा निवडा');
      return;
    }

    // Play crisp futuristic AI magic sound effect on click
    playGenerateReviewsSound();

    setIsGenerating(true);

    setTimeout(() => {
      const activeServices = selectedKeywords;
      const trimmedCustom = isCustomSelected ? customKeyword.trim() : '';

      const nextSeenSet = new Set(seenReviews);
      const persistSeen = (pickedTexts: string[]) => {
        for (const text of pickedTexts) {
          nextSeenSet.add(text);
        }
        const updated = Array.from(nextSeenSet);
        setSeenReviews(updated);
        try {
          localStorage.setItem('dips_seen_reviews_v1', JSON.stringify(updated));
        } catch {
          // quota fallback
        }
      };

      let finalReviews: string[] = [];

      // SCENARIO 1: Standard service(s) selected (1 or 2 services)
      if (activeServices.length > 0) {
        const pickFromPool = (
          pool: { id: string | number; text: string; lang?: 'mr' | 'en' | 'hi' }[],
          count: number,
          exclude: string[],
          preferMultiLang = false
        ): string[] => {
          if (count <= 0 || pool.length === 0) return [];
          const excludeSet = new Set(exclude);
          const currentVisibleSet = new Set(generatedReviews);

          // Step 1: Strictly unseen & unused (and not currently visible)
          let candidates = pool.filter(
            (r) =>
              !nextSeenSet.has(r.text) &&
              !usedReviews.includes(r.text) &&
              !excludeSet.has(r.text) &&
              !currentVisibleSet.has(r.text)
          );

          // Step 2: If this pool ran out of unseen reviews, reset ONLY this pool's seen entries
          if (candidates.length < count) {
            const poolTexts = new Set(pool.map((r) => r.text));
            for (const text of Array.from(nextSeenSet)) {
              if (poolTexts.has(text)) {
                nextSeenSet.delete(text);
              }
            }
            // Keep unused/fresh preference while excluding current screen and already-picked batch items
            candidates = pool.filter(
              (r) =>
                !nextSeenSet.has(r.text) &&
                !excludeSet.has(r.text) &&
                !currentVisibleSet.has(r.text)
            );
            // Final safety fallback if pool size is tiny
            if (candidates.length < count) {
              candidates = pool.filter((r) => !excludeSet.has(r.text));
            }
          }

          // Multi-language balanced selection (1 Marathi + 1 English + 1 Hindi when available)
          const hasMultiLang = preferMultiLang && candidates.some((r) => r.lang);
          if (hasMultiLang && count === 3) {
            const picked: string[] = [];
            const langOrder = shuffleArray<'mr' | 'en' | 'hi'>(['mr', 'en', 'hi']);
            for (const lang of langOrder) {
              const langCandidates = candidates.filter(
                (r) => r.lang === lang && !picked.includes(r.text)
              );
              if (langCandidates.length > 0) {
                picked.push(shuffleArray(langCandidates)[0].text);
              }
            }
            if (picked.length < count) {
              const leftovers = shuffleArray(
                candidates.filter((r) => !picked.includes(r.text))
              );
              for (const item of leftovers) {
                if (picked.length >= count) break;
                picked.push(item.text);
              }
            }
            return picked;
          }

          return shuffleArray(candidates)
            .slice(0, count)
            .map((r) => r.text);
        };

        const combinedPoolMap = new Map<
          string | number,
          { id: string | number; text: string; lang?: 'mr' | 'en' | 'hi' }
        >();
        for (const sId of activeServices) {
          for (const item of getPoolForService(sId)) {
            combinedPoolMap.set(item.id, item);
          }
        }
        const combinedPool = Array.from(combinedPoolMap.values());

        // If user also checked custom box AND wrote custom review (>= 5 chars):
        if (isCustomSelected && trimmedCustom.length >= 5) {
          const otherTwo = pickFromPool(combinedPool, 2, [trimmedCustom], false);
          finalReviews = [trimmedCustom, ...otherTwo];
          persistSeen(otherTwo);
        } else if (activeServices.length === 2) {
          const pool1 = getPoolForService(activeServices[0]);
          const pool2 = getPoolForService(activeServices[1]);

          const firstPick = pickFromPool(pool1, 1, [], false);
          const secondPick = pickFromPool(pool2, 1, firstPick, false);
          const thirdSource = Math.random() > 0.5 ? pool1 : pool2;
          const thirdPick = pickFromPool(thirdSource, 1, [...firstPick, ...secondPick], false);

          finalReviews = [...firstPick, ...secondPick, ...thirdPick];

          if (finalReviews.length < 3) {
            const extra = pickFromPool(combinedPool, 3 - finalReviews.length, finalReviews, false);
            finalReviews = [...finalReviews, ...extra];
          }
          persistSeen(finalReviews);
        } else {
          finalReviews = pickFromPool(combinedPool, 3, [], true);
          persistSeen(finalReviews);
        }
      }
      // SCENARIO 2: Only Custom Reviews Text Box is selected (no standard service)
      else if (isCustomSelected) {
        if (trimmedCustom.length >= 5) {
          const searchLower = trimmedCustom.toLowerCase();
          const keywordMatches = REVIEWS_DATA.filter((r) =>
            r.text.toLowerCase().includes(searchLower)
          );

          if (keywordMatches.length >= 2) {
            const shuffled = shuffleArray(keywordMatches);
            finalReviews = [trimmedCustom, shuffled[0].text, shuffled[1].text];
          } else {
            const words = searchLower.split(/\s+/).filter((w) => w.length >= 3);
            const partialMatches = REVIEWS_DATA.filter((r) =>
              words.some((w) => r.text.toLowerCase().includes(w))
            );
            const pool = partialMatches.length >= 2 ? partialMatches : REVIEWS_DATA;
            const shuffled = shuffleArray(pool);
            finalReviews = [trimmedCustom, shuffled[0].text, shuffled[1].text];
          }
        } else {
          // Prompt user to enter their custom review text
          triggerToast('✍️ कृपया तुमचा रिव्ह्यू किंवा कीवर्ड टाईप करा');
          setIsGenerating(false);
          return;
        }
      }

      setGeneratedReviews(finalReviews);
      setSelectedReviewIndex(0); // Auto-select first review
      setIsGenerating(false);

      triggerToast('✨ निवडलेले रिव्ह्यूज तयार झाले!');

      // Auto-scroll directly down to the generated action buttons (Review us on Google & More Reviews/Reset)
      setTimeout(() => {
        scrollToGeneratedButtons();
      }, 50);
    }, 450);
  };

  // Safe copy to clipboard helper that runs synchronously without extension messaging timeouts
  const copyToClipboard = (text: string): boolean => {
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.setAttribute('readonly', '');
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      if (successful) return true;
    } catch {
      // Fall through to standalone fallback
    }

    try {
      if (typeof window !== 'undefined' && window.self === window.top && navigator?.clipboard?.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
    } catch {
      // Ignore clipboard write rejection
    }

    return true;
  };

  // Subtle pleasant notification 'ping' sound effect using Web Audio API
  const playPingSound = () => {
    if (isSoundMuted) return;
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;

      const audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }

      const now = audioCtx.currentTime;

      // Two pleasant harmonious oscillators (sweet bell / chime ping)
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(880, now); // A5 note
      osc1.frequency.exponentialRampToValueAtTime(1320, now + 0.09);

      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(1760, now); // Harmonic shimmer
      osc2.frequency.exponentialRampToValueAtTime(880, now + 0.12);

      // Gentle volume envelope: subtle non-intrusive ping
      gainNode.gain.setValueAtTime(0.001, now);
      gainNode.gain.linearRampToValueAtTime(0.12, now + 0.015);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

      osc1.connect(gainNode);
      osc2.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.3);
      osc2.stop(now + 0.3);

      setTimeout(() => {
        try {
          audioCtx.close();
        } catch {}
      }, 400);
    } catch {
      // Audio fallback
    }
  };

  // 1. Futuristic AI Magic Whiz & Sparkle Sound when clicking 'Generate AI Reviews'
  const playGenerateReviewsSound = () => {
    if (isSoundMuted) return;
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;

      const audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }

      const now = audioCtx.currentTime;

      // Magical futuristic pitch sweep (350Hz to 1100Hz)
      const sweepOsc = audioCtx.createOscillator();
      const sweepGain = audioCtx.createGain();

      sweepOsc.type = 'sine';
      sweepOsc.frequency.setValueAtTime(350, now);
      sweepOsc.frequency.exponentialRampToValueAtTime(1100, now + 0.14);

      sweepGain.gain.setValueAtTime(0.001, now);
      sweepGain.gain.linearRampToValueAtTime(0.22, now + 0.03);
      sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

      sweepOsc.connect(sweepGain);
      sweepGain.connect(audioCtx.destination);
      sweepOsc.start(now);
      sweepOsc.stop(now + 0.2);

      // Sparkle chime pings immediately following sweep
      const pings = [1046.50, 1318.51, 1567.98]; // C6, E6, G6
      pings.forEach((freq, idx) => {
        const pingStart = now + 0.1 + idx * 0.055;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, pingStart);

        gain.gain.setValueAtTime(0.001, pingStart);
        gain.gain.linearRampToValueAtTime(0.2, pingStart + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, pingStart + 0.3);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(pingStart);
        osc.stop(pingStart + 0.32);
      });

      setTimeout(() => {
        try {
          audioCtx.close();
        } catch {}
      }, 700);
    } catch {
      // Audio fallback
    }
  };

  // 2. Premium sparkling crystal star chime sound for star ratings (5-Star & others)
  const playStarChimeSound = (rating: number) => {
    if (isSoundMuted) return;
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;

      const audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }

      const now = audioCtx.currentTime;

      if (rating === 5) {
        // Glorious 5-star crystal sparkle chord cascade (F#5, A#5, C#6, F#6, A#6)
        const notes = [739.99, 932.33, 1108.73, 1479.98, 1864.66];
        notes.forEach((freq, idx) => {
          const noteStart = now + idx * 0.05;
          const osc1 = audioCtx.createOscillator();
          const osc2 = audioCtx.createOscillator();
          const gain = audioCtx.createGain();

          osc1.type = 'sine';
          osc1.frequency.setValueAtTime(freq, noteStart);

          osc2.type = 'triangle';
          osc2.frequency.setValueAtTime(freq * 2, noteStart); // Shimmering harmonic octave

          gain.gain.setValueAtTime(0.001, noteStart);
          gain.gain.linearRampToValueAtTime(0.25, noteStart + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.42);

          osc1.connect(gain);
          osc2.connect(gain);
          gain.connect(audioCtx.destination);

          osc1.start(noteStart);
          osc2.start(noteStart);
          osc1.stop(noteStart + 0.45);
          osc2.stop(noteStart + 0.45);
        });
      } else if (rating === 4) {
        const notes = [659.25, 830.61, 987.77, 1318.51];
        notes.forEach((freq, idx) => {
          const noteStart = now + idx * 0.06;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, noteStart);

          gain.gain.setValueAtTime(0.001, noteStart);
          gain.gain.linearRampToValueAtTime(0.2, noteStart + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.35);

          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(noteStart);
          osc.stop(noteStart + 0.38);
        });
      } else {
        // Gentle double tap ping for 1-3 stars
        [523.25, 659.25].forEach((freq, idx) => {
          const noteStart = now + idx * 0.08;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, noteStart);

          gain.gain.setValueAtTime(0.001, noteStart);
          gain.gain.linearRampToValueAtTime(0.15, noteStart + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.25);

          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(noteStart);
          osc.stop(noteStart + 0.28);
        });
      }

      setTimeout(() => {
        try {
          audioCtx.close();
        } catch {}
      }, 900);
    } catch {
      // Audio fallback
    }
  };

  // 3. Triumphant celebratory pop + major fanfare chime for 'Review us on Google' button
  const playGoogleReviewFanfareSound = () => {
    if (isSoundMuted) return;
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;

      const audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }

      const now = audioCtx.currentTime;

      // Initial satisfying click pop
      const popOsc = audioCtx.createOscillator();
      const popGain = audioCtx.createGain();
      popOsc.type = 'sine';
      popOsc.frequency.setValueAtTime(320, now);
      popOsc.frequency.exponentialRampToValueAtTime(950, now + 0.04);

      popGain.gain.setValueAtTime(0.001, now);
      popGain.gain.linearRampToValueAtTime(0.25, now + 0.005);
      popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

      popOsc.connect(popGain);
      popGain.connect(audioCtx.destination);
      popOsc.start(now);
      popOsc.stop(now + 0.07);

      // Bright major chord victory sequence (G5, C6, E6, G6)
      const fanfare = [
        { freq: 783.99, delay: 0.05 },  // G5
        { freq: 1046.50, delay: 0.11 }, // C6
        { freq: 1318.51, delay: 0.17 }, // E6
        { freq: 1567.98, delay: 0.23 }, // G6
      ];

      fanfare.forEach(({ freq, delay }) => {
        const noteStart = now + delay;
        const osc = audioCtx.createOscillator();
        const harmOsc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, noteStart);

        harmOsc.type = 'triangle';
        harmOsc.frequency.setValueAtTime(freq * 1.25, noteStart); // Major 3rd harmonic richness

        gain.gain.setValueAtTime(0.001, noteStart);
        gain.gain.linearRampToValueAtTime(0.28, noteStart + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.5);

        osc.connect(gain);
        harmOsc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(noteStart);
        harmOsc.start(noteStart);
        osc.stop(noteStart + 0.52);
        harmOsc.stop(noteStart + 0.52);
      });

      setTimeout(() => {
        try {
          audioCtx.close();
        } catch {}
      }, 1000);
    } catch {
      // Audio fallback
    }
  };

  // Copy specific review text with rewarding celebratory confetti and audio ping
  const handleCopyReview = async (text: string, index: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    copyToClipboard(text);
    markReviewAsUsed(text);
    setCopiedIndex(index);
    setSelectedReviewIndex(index);
    triggerToast('✅ Review copied to clipboard!');

    // Trigger subtle ping sound simultaneously with confetti
    playPingSound();

    // Rewarding confetti burst on successful copy
    try {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.7 },
        colors: ['#7c3aed', '#4f46e5', '#38bdf8', '#34d399', '#f59e0b'],
      });
    } catch {
      // safe fallback
    }

    setTimeout(() => {
      setCopiedIndex(null);
    }, 2500);
  };

  // Submit Private Low Rating Feedback with rewarding thank-you confetti and ping
  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackMessage.trim()) {
      triggerToast('Please write your feedback message');
      return;
    }

    setFeedbackSubmitted(true);
    triggerToast('✅ Feedback submitted successfully!');

    // Trigger subtle ping sound simultaneously with confetti
    playPingSound();

    // Warm, appreciative confetti for sharing valuable feedback
    try {
      confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.65 },
        colors: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'],
      });
    } catch {
      // safe fallback
    }
  };

  // Click handler for Google Review button with grand celebratory confetti and audio chime
  const handleReviewOnGoogleClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (selectedReviewIndex < 0 || !generatedReviews[selectedReviewIndex]) {
      e.preventDefault();
      triggerToast('⚠️ Please select a review to share');
      return;
    }

    const reviewText = generatedReviews[selectedReviewIndex];
    copyToClipboard(reviewText);
    markReviewAsUsed(reviewText);
    triggerToast('✅ Review copied to clipboard! Opening Google...');

    // Trigger audio celebration fanfare simultaneously with confetti
    playGoogleReviewFanfareSound();

    try {
      // Google 4-color grand celebration
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.65 },
        colors: ['#4285F4', '#34A853', '#FBBC05', '#EA4335'],
      });

      // Side sparkle bursts
      setTimeout(() => {
        try {
          confetti({
            particleCount: 35,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.7 },
            colors: ['#7c3aed', '#4285F4', '#34A853'],
          });
          confetti({
            particleCount: 35,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.7 },
            colors: ['#7c3aed', '#FBBC05', '#EA4335'],
          });
        } catch {
          // safe fallback
        }
      }, 180);
    } catch {
      // safe fallback if confetti fails
    }
  };

  return (
    <div className="min-h-screen bg-[#7c3aed0a] relative flex flex-col items-center justify-start p-3 sm:p-6 overflow-x-hidden font-['Inter',sans-serif]">
      {/* Decorative top gradient accent bar matching reference */}
      <div
        className="absolute top-0 left-0 right-0 h-64 opacity-15 pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)' }}
      />

      {/* Main Container */}
      <div className="w-full max-w-lg relative z-10 py-4 sm:py-8">
        {/* Single Unified Card matching the reference screenshot */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-[0_25px_50px_-12px_rgba(124,58,237,0.15)]">
          {/* Card Header with Purple/Indigo Gradient */}
          <div
            className="p-8 pb-7 text-center text-white relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)' }}
          >
            {/* Ambient decorative circles */}
            <div className="absolute top-0 right-0 w-36 h-36 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-28 h-28 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            {/* Sound Mute / Unmute Toggle */}
            <button
              type="button"
              onClick={toggleSoundMute}
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer"
              title={isSoundMuted ? 'Sound On' : 'Mute Sound'}
              aria-label={isSoundMuted ? 'Unmute sounds' : 'Mute sounds'}
              aria-pressed={isSoundMuted}
            >
              {isSoundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <div className="relative z-10">
              {/* Logo Box matching reference design */}
              <div className="mb-3.5 inline-block">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl p-1 bg-white/20 backdrop-blur-md shadow-lg flex items-center justify-center">
                  <div className="w-full h-full rounded-xl bg-white flex items-center justify-center p-1.5 shadow-inner relative overflow-hidden">
                    <img
                      src={BUSINESS_DATA.logo}
                      alt="DIPs Computers Logo"
                      className="w-full h-full rounded-lg object-contain"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>

              {/* MKCL Authorized Prefix */}
              <p className="text-amber-200 text-xs sm:text-[13px] font-semibold tracking-wide drop-shadow-xs mb-0.5">
                {BUSINESS_DATA.prefix}
              </p>

              {/* Business Name with Official Green Verified Tick Badge */}
              <h1 className="text-2xl sm:text-3xl font-extrabold mb-1 tracking-tight drop-shadow-sm flex items-center justify-center gap-1.5">
                <span>{BUSINESS_DATA.name}</span>
                <span className="inline-flex items-center justify-center shrink-0" title="Official Verified Center">
                  <svg className="w-5.5 h-5.5 sm:w-6 sm:h-6 text-emerald-400 drop-shadow-sm" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                    <path d="m9 12 2 2 4-4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </span>
              </h1>

              {/* Center & Services Subtitle */}
              <div className="mt-1">
                <p className="text-white text-xs sm:text-[13.5px] font-semibold tracking-wide drop-shadow-xs px-2">
                  {BUSINESS_DATA.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-6 sm:p-8">
            {/* Social Links Row with smooth staggered float & hover wiggle animations */}
            <div className="flex items-center justify-center gap-3.5 sm:gap-4.5 mb-6 pb-6 border-b border-gray-100 flex-wrap">
              <a
                href={`https://wa.me/${BUSINESS_DATA.whatsapp}?text=Hello%20DIPs%20Computers`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ animationDelay: '0ms' }}
                className="group animate-social-float w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100/80 hover:bg-emerald-100 hover:scale-110 hover:shadow-lg hover:shadow-emerald-200/80 active:scale-95 transition-all duration-200 shadow-sm flex items-center justify-center cursor-pointer"
                title="WhatsApp"
              >
                <span className="social-icon-inner flex items-center justify-center">
                  <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8" />
                </span>
              </a>

              <a
                href={BUSINESS_DATA.facebook}
                target="_blank"
                rel="noopener noreferrer"
                style={{ animationDelay: '220ms' }}
                className="group animate-social-float w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100/80 hover:bg-blue-100 hover:scale-110 hover:shadow-lg hover:shadow-blue-200/80 active:scale-95 transition-all duration-200 shadow-sm flex items-center justify-center cursor-pointer"
                title="Facebook"
              >
                <span className="social-icon-inner flex items-center justify-center">
                  <FacebookIcon className="w-7 h-7 sm:w-8 sm:h-8" />
                </span>
              </a>

              <a
                href={BUSINESS_DATA.instagram}
                target="_blank"
                rel="noopener noreferrer"
                style={{ animationDelay: '440ms' }}
                className="group animate-social-float w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-pink-50 text-pink-600 border border-pink-100/80 hover:bg-pink-100 hover:scale-110 hover:shadow-lg hover:shadow-pink-200/80 active:scale-95 transition-all duration-200 shadow-sm flex items-center justify-center cursor-pointer"
                title="Instagram"
              >
                <span className="social-icon-inner flex items-center justify-center">
                  <InstagramIcon className="w-7 h-7 sm:w-8 sm:h-8" />
                </span>
              </a>

              <a
                href={BUSINESS_DATA.website}
                target="_blank"
                rel="noopener noreferrer"
                style={{ animationDelay: '660ms' }}
                className="group animate-social-float w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-purple-50 text-purple-600 border border-purple-100/80 hover:bg-purple-100 hover:scale-110 hover:shadow-lg hover:shadow-purple-200/80 active:scale-95 transition-all duration-200 shadow-sm flex items-center justify-center cursor-pointer"
                title="Official Website - dipscomputers.in"
              >
                <span className="social-icon-inner flex items-center justify-center">
                  <Globe className="w-7 h-7 sm:w-8 sm:h-8" />
                </span>
              </a>
            </div>

            {/* Rating Section */}
            <div className="mb-4">
              <h2 className="text-center font-bold text-gray-800 mb-4 text-lg sm:text-xl">
                How was your experience?
              </h2>

              {/* 5 Stars Rating Row with smooth hover & scale */}
              <div className="flex justify-center gap-2 sm:gap-3 mb-3">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isFilled =
                    hoverRating > 0 ? star <= hoverRating : star <= selectedRating;
                  const shouldPop = selectedRating > 0 && star <= selectedRating && hoverRating === 0;
                  const shouldInvite = selectedRating === 0 && hoverRating === 0;
                  const starDelay = `${(star - 1) * 70}ms`;
                  return (
                    <button
                      key={`${star}-${selectedRating}`}
                      type="button"
                      onClick={() => handleRatingSelect(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      style={{ animationDelay: starDelay }}
                      className={`text-4xl sm:text-5xl transition-all duration-200 cursor-pointer select-none focus:outline-hidden ${
                        shouldPop
                          ? 'text-amber-400 animate-star-pop'
                          : isFilled
                          ? 'text-amber-400 scale-110 drop-shadow-xs'
                          : shouldInvite
                          ? 'text-gray-300 animate-star-invite hover:text-amber-200'
                          : 'text-gray-300 hover:text-amber-200 hover:scale-115'
                      }`}
                      aria-label={`${star} star`}
                    >
                      ★
                    </button>
                  );
                })}
              </div>

              {/* Rating Label */}
              <div className="flex justify-center">
                {selectedRating === 0 ? (
                  <p className="text-center text-xs sm:text-sm font-medium text-gray-400">
                    Tap a star to rate
                  </p>
                ) : selectedRating === 5 ? (
                  <span
                    key={`badge-${selectedRating}`}
                    className="relative overflow-hidden badge-shimmer animate-badge-pop inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 border border-amber-300/80 text-amber-900 text-xs sm:text-[13px] font-bold whitespace-nowrap shadow-xs"
                  >
                    <span className="inline-flex items-center gap-0.5">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <span
                          key={i}
                          className="animate-mini-star text-[12px]"
                          style={{ animationDelay: `${i * 130}ms` }}
                        >
                          ⭐
                        </span>
                      ))}
                    </span>
                    <span>5 Stars • Outstanding!</span>
                  </span>
                ) : selectedRating === 4 ? (
                  <span
                    key={`badge-${selectedRating}`}
                    className="relative overflow-hidden badge-shimmer animate-badge-pop inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 border border-amber-200/90 text-amber-800 text-xs sm:text-[13px] font-bold whitespace-nowrap shadow-xs"
                  >
                    <span className="inline-flex items-center gap-0.5">
                      {[0, 1, 2, 3].map((i) => (
                        <span
                          key={i}
                          className="animate-mini-star text-[12px]"
                          style={{ animationDelay: `${i * 130}ms` }}
                        >
                          ⭐
                        </span>
                      ))}
                    </span>
                    <span>4 Stars • Very Good!</span>
                  </span>
                ) : (
                  <span
                    key={`badge-${selectedRating}`}
                    className="animate-badge-pop inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-xs sm:text-[13px] font-semibold whitespace-nowrap"
                  >
                    {`You selected ${selectedRating} star${selectedRating > 1 ? 's' : ''}`}
                  </span>
                )}
              </div>
            </div>

            {/* FLOW 1: 1-3 Stars -> Private Feedback Form */}
            {selectedRating > 0 && selectedRating <= 3 && !feedbackSubmitted && (
              <div ref={feedbackSectionRef} className="pt-5 border-t border-gray-100 animate-fadeIn scroll-mt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600">
                    <MessageSquare className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">
                      Help Us Improve
                    </h3>
                    <p className="text-xs text-gray-500">
                      We value your honest feedback • तुमचा अभिप्राय महत्त्वाचा आहे
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmitFeedback} className="space-y-3.5">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 mb-1.5 block">
                      Your Feedback <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      value={feedbackMessage}
                      onChange={(e) => setFeedbackMessage(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all text-sm resize-none"
                      placeholder="Tell us what went wrong and how we can improve..."
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-gray-700 mb-1 block">
                        Your Name <span className="text-gray-400 font-normal">(optional)</span>
                      </label>
                      <input
                        type="text"
                        value={feedbackName}
                        onChange={(e) => setFeedbackName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all text-xs sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-700 mb-1 block">
                        Phone <span className="text-gray-400 font-normal">(optional)</span>
                      </label>
                      <input
                        type="tel"
                        value={feedbackPhone}
                        onChange={(e) => setFeedbackPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={!feedbackMessage.trim()}
                    className="w-full py-4 rounded-xl font-bold text-white text-sm shadow-md transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                    style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)' }}
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Feedback</span>
                  </button>
                </form>
              </div>
            )}

            {/* FLOW 1 SUCCESS: Private Feedback Received */}
            {feedbackSubmitted && (
              <div className="pt-5 border-t border-gray-100 text-center py-6 animate-fadeIn">
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 bg-purple-50 text-purple-600">
                  <CheckCircle2 className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Thank You!
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm max-w-xs mx-auto">
                  Your feedback has been received privately. We will work on improving your experience.
                </p>
              </div>
            )}

            {/* FLOW 2: 4-5 Stars -> 6 Topics (5 Expandable Service Categories + Custom Reviews Text Box) */}
            {selectedRating >= 4 && generatedReviews.length === 0 && (
              <div ref={optionsSectionRef} className="pt-5 border-t border-gray-100 animate-fadeIn scroll-mt-6">
                {/* Section Header */}
                <div className="flex items-center gap-2.5 sm:gap-3 mb-3.5">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                    <Tag className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-gray-900 text-[15px] sm:text-base leading-tight">
                      कीवर्ड किंवा सेवा निवडा
                    </h3>
                    <p className="text-[10.5px] sm:text-xs text-gray-500 mt-0.5 leading-snug whitespace-nowrap tracking-[-0.01em]">
                      विषयावर क्लिक करून १ किंवा कमाल २ सेवा निवडा
                    </p>
                  </div>
                </div>

                {/* 🔍 Search Service Box (Marathi + English + Hinglish) */}
                <div className="relative mb-3">
                  <Search className="w-4 h-4 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={serviceSearch}
                    onChange={(e) => setServiceSearch(e.target.value)}
                    placeholder="तुम्ही घेतलेली सेवा शोधा..."
                    className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-purple-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all shadow-2xs"
                    aria-label="Search services"
                  />
                  {serviceSearch && (
                    <button
                      type="button"
                      onClick={() => setServiceSearch('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Search Results Panel (shown when typing in Search Box) */}
                {serviceSearch.trim().length > 0 && (
                  <div className="mb-5 animate-fadeIn">
                    {searchResults.length > 0 ? (
                      <div className="space-y-2 max-h-72 overflow-y-auto pr-0.5">
                        {searchResults.map(({ topic, service }) => {
                          const isServiceSelected = selectedKeywords.includes(service.id);
                          return (
                            <button
                              key={service.id}
                              type="button"
                              onClick={() => toggleKeyword(service.id)}
                              className={`w-full px-3 py-2.5 rounded-xl text-left transition-all duration-150 cursor-pointer border flex items-center justify-between gap-2.5 select-none ${
                                isServiceSelected
                                  ? 'text-white border-transparent shadow-sm shadow-purple-500/20'
                                  : 'bg-white hover:bg-purple-50/70 hover:border-purple-200 text-slate-800 border-slate-200/90 active:scale-99'
                              }`}
                              style={{
                                background: isServiceSelected
                                  ? 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)'
                                  : undefined,
                              }}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-base shrink-0 ${
                                    isServiceSelected
                                      ? 'bg-white/20'
                                      : 'bg-slate-50 border border-slate-200/60'
                                  }`}
                                >
                                  {topic.icon}
                                </span>
                                <div className="min-w-0">
                                  <span className="text-xs sm:text-[13px] font-bold leading-snug block truncate">
                                    {service.label}
                                  </span>
                                  <span
                                    className={`text-[11px] block truncate ${
                                      isServiceSelected ? 'text-purple-100' : 'text-slate-500'
                                    }`}
                                  >
                                    {topic.label}
                                  </span>
                                </div>
                              </div>
                              <span className="shrink-0">
                                {isServiceSelected ? (
                                  <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-xs">
                                    <Check className="w-3 h-3 text-purple-600 stroke-[3]" />
                                  </span>
                                ) : (
                                  <span className="w-5 h-5 rounded-full border-2 border-slate-300 block" />
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-center">
                        <p className="text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                          {`"${serviceSearch.trim()}" साठी कोणतीही सेवा सापडली नाही`}
                        </p>
                        <div className="flex items-center justify-center gap-2 mt-2.5 flex-wrap">
                          <button
                            type="button"
                            onClick={() => {
                              const q = serviceSearch.trim();
                              setServiceSearch('');
                              if (!isCustomSelected && selectedKeywords.length < 2) {
                                setIsCustomSelected(true);
                                setCustomKeyword(q);
                              }
                            }}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold text-white cursor-pointer shadow-xs"
                            style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)' }}
                          >
                            कस्टम बॉक्समध्ये लिहा
                          </button>
                          <button
                            type="button"
                            onClick={() => setServiceSearch('')}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer"
                          >
                            सर्च साफ करा
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* The 6 Topics List */}
                <div className={`space-y-2.5 mb-5 ${serviceSearch.trim().length > 0 ? 'hidden' : ''}`}>
                  {/* Topics 1 to 5: Expandable Service Accordions */}
                  {BUSINESS_DATA.topics.map((topic) => {
                    const isExpanded = expandedTopicId === topic.id;
                    const selectedInTopic = topic.services.filter((s) =>
                      selectedKeywords.includes(s.id)
                    );
                    const hasSelection = selectedInTopic.length > 0;

                    return (
                      <div
                        key={topic.id}
                        className={`w-full rounded-2xl transition-all duration-200 border overflow-hidden ${
                          hasSelection
                            ? 'border-purple-300 bg-purple-50/40 shadow-sm shadow-purple-500/10'
                            : isExpanded
                            ? 'border-purple-200 bg-white shadow-sm'
                            : 'bg-slate-50/90 hover:bg-purple-50/40 hover:border-purple-200 border-slate-200/80'
                        }`}
                      >
                        {/* Topic Header Row */}
                        <button
                          type="button"
                          onClick={() => toggleTopicExpand(topic.id)}
                          className={`w-full p-3 sm:p-3.5 text-left transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 relative select-none ${
                            hasSelection
                              ? 'text-white'
                              : isExpanded
                              ? 'bg-purple-50/60 text-slate-900'
                              : 'text-slate-800 active:scale-99'
                          }`}
                          style={{
                            background: hasSelection
                              ? 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)'
                              : undefined,
                          }}
                          aria-expanded={isExpanded}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0 ${
                                hasSelection
                                  ? 'bg-white/20'
                                  : 'bg-white shadow-xs border border-slate-200/60'
                              }`}
                            >
                              {topic.icon}
                            </div>
                            <div className="min-w-0">
                              <span className="font-bold text-[13px] sm:text-sm leading-tight block">
                                {topic.label}
                              </span>
                              <p
                                className={`text-[11px] sm:text-xs leading-snug mt-0.5 truncate ${
                                  hasSelection ? 'text-purple-100 font-medium' : 'text-slate-500'
                                }`}
                              >
                                {hasSelection
                                  ? selectedInTopic.map((s) => s.label).join(' • ')
                                  : topic.details}
                              </p>
                            </div>
                          </div>

                          <div className="shrink-0 pl-1 flex items-center gap-2">
                            {hasSelection ? (
                              <span className="w-5.5 h-5.5 rounded-full bg-white text-purple-700 text-[11px] font-extrabold flex items-center justify-center shadow-xs">
                                {selectedInTopic.length}
                              </span>
                            ) : (
                              <span className="text-[11px] font-semibold text-slate-400 bg-white border border-slate-200/70 px-1.5 py-0.5 rounded-md">
                                {topic.services.length}
                              </span>
                            )}
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              } ${hasSelection ? 'text-white' : 'text-slate-400'}`}
                            />
                          </div>
                        </button>

                        {/* Expandable Sub-Services List */}
                        {isExpanded && (
                          <div className="p-2.5 sm:p-3 bg-white border-t border-purple-100 animate-fadeIn">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {topic.services.map((service) => {
                                const isServiceSelected = selectedKeywords.includes(service.id);
                                return (
                                  <button
                                    key={service.id}
                                    type="button"
                                    onClick={() => toggleKeyword(service.id)}
                                    className={`w-full px-3 py-2.5 rounded-xl text-left transition-all duration-150 cursor-pointer border flex items-center justify-between gap-2 select-none ${
                                      isServiceSelected
                                        ? 'text-white border-transparent shadow-sm shadow-purple-500/20'
                                        : 'bg-slate-50/90 hover:bg-purple-50/70 hover:border-purple-200 text-slate-800 border-slate-200/80 active:scale-98'
                                    }`}
                                    style={{
                                      background: isServiceSelected
                                        ? 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)'
                                        : undefined,
                                    }}
                                  >
                                    <span className="text-xs sm:text-[13px] font-semibold leading-snug">
                                      {service.label}
                                    </span>
                                    <span className="shrink-0">
                                      {isServiceSelected ? (
                                        <span className="w-4.5 h-4.5 rounded-full bg-white flex items-center justify-center shadow-xs">
                                          <Check className="w-3 h-3 text-purple-600 stroke-[3]" />
                                        </span>
                                      ) : (
                                        <span className="w-4.5 h-4.5 rounded-full border-2 border-slate-300 block" />
                                      )}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Topic 6: 📝 Custom Reviews Text Box with Radio Button & Expandable Textarea */}
                  <div
                    className={`w-full rounded-2xl transition-all duration-200 border overflow-hidden ${
                      isCustomSelected
                        ? 'border-purple-300 bg-purple-50/40 shadow-xs'
                        : 'bg-slate-50/90 hover:bg-purple-50/50 hover:border-purple-200 border-slate-200/80'
                    }`}
                  >
                    {/* Header Row Clickable as Radio Button */}
                    <button
                      type="button"
                      onClick={toggleCustomSelection}
                      className={`w-full p-3 sm:p-3.5 text-left transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 relative select-none ${
                        isCustomSelected
                          ? 'text-white'
                          : 'text-slate-800 active:scale-99'
                      }`}
                      style={{
                        background: isCustomSelected
                          ? 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)'
                          : undefined,
                      }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0 ${
                            isCustomSelected ? 'bg-white/20' : 'bg-white shadow-xs border border-slate-200/60'
                          }`}
                        >
                          📝
                        </div>
                        <div className="min-w-0">
                          <span className="font-bold text-[13px] sm:text-sm leading-tight block">
                            Custom Reviews Text Box
                          </span>
                          <p
                            className={`text-[11px] sm:text-xs leading-snug mt-0.5 truncate ${
                              isCustomSelected ? 'text-purple-100 font-medium' : 'text-slate-500'
                            }`}
                          >
                            स्वतःचा रिव्ह्यू लिहा किंवा कीवर्ड टाईप करा
                          </p>
                        </div>
                      </div>

                      {/* Matching Radio Button Circle */}
                      <div className="shrink-0 pl-1">
                        {isCustomSelected ? (
                          <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-xs">
                            <Check className="w-3.5 h-3.5 text-purple-600 stroke-[3]" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                        )}
                      </div>
                    </button>

                    {/* Expandable Text Box - Opens when radio button / card is clicked */}
                    {isCustomSelected && (
                      <div className="p-3 sm:p-3.5 pt-2.5 bg-white/95 border-t border-purple-100 animate-fadeIn">
                        <div className="relative">
                          <textarea
                            rows={3}
                            autoFocus
                            value={customKeyword}
                            onChange={(e) => setCustomKeyword(e.target.value)}
                            placeholder="उदा. शिरपूर जैन मधील सर्वात उत्तम कॉम्प्युटर क्लास आणि आपले सरकार सेवा केंद्र! काम वेळेत आणि अचूक होते, दिपक सरांचे मार्गदर्शन खूप छान आहे..."
                            className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none bg-slate-50/50 text-slate-900 placeholder:text-slate-400 transition-all resize-none leading-relaxed"
                          />
                          <div className="flex items-center justify-between pt-1.5 px-0.5 text-[11px] text-slate-400">
                            <span>{customKeyword.length} अक्षरे (characters)</span>
                            {customKeyword && (
                              <button
                                type="button"
                                onClick={() => setCustomKeyword('')}
                                className="text-purple-600 hover:text-purple-800 font-semibold cursor-pointer"
                              >
                                Clear
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Clean selection counter bar */}
                <div className="bg-slate-50/90 border border-slate-200/80 rounded-xl px-3 py-2 mb-4 flex items-center justify-between gap-2 shadow-xs">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-700">Selected:</span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-bold text-xs transition-all ${
                        selectedKeywords.length + (isCustomSelected ? 1 : 0) === 2
                          ? 'bg-purple-100 text-purple-900 border border-purple-300'
                          : selectedKeywords.length + (isCustomSelected ? 1 : 0) === 1
                          ? 'bg-purple-50 text-purple-800 border border-purple-200'
                          : 'bg-white text-slate-500 border border-slate-200'
                      }`}
                    >
                      {selectedKeywords.length + (isCustomSelected ? 1 : 0)}/2
                    </span>
                  </div>

                  {(selectedKeywords.length > 0 || isCustomSelected) && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedKeywords([]);
                        setCustomKeyword('');
                        setIsCustomSelected(false);
                      }}
                      className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-slate-600 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-all border border-slate-200/80 hover:border-purple-200 shadow-2xs active:scale-95 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3 text-slate-500 hover:text-purple-600 transition-colors" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>

                {/* Generate AI Reviews Button */}
                <button
                  type="button"
                  onClick={() => handleGenerateAIReviews()}
                  disabled={isGenerating}
                  className="w-full py-4.5 rounded-2xl font-bold text-white text-sm sm:text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                  style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)' }}
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Generating AI Reviews...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 text-amber-300" />
                      <span>Generate AI Reviews</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* FLOW 2 (Part 2): Generated AI Reviews Display */}
            {selectedRating >= 4 && generatedReviews.length > 0 && (
              <div
                ref={reviewsSectionRef}
                id="generated-reviews-section"
                className="pt-5 border-t border-gray-100 animate-fadeIn space-y-4 scroll-mt-6"
              >
                {/* AI Status Badge & Change Topic Link */}
                <div className="flex items-center justify-between mb-2">
                  <div className="px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2 bg-purple-50 text-purple-700 border border-purple-100">
                    <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                    <span>AI-Powered Reviews Ready</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setGeneratedReviews([]);
                      setSelectedReviewIndex(-1);
                      setTimeout(() => {
                        smoothScrollToElement(optionsSectionRef.current, -20);
                      }, 50);
                    }}
                    className="text-xs text-purple-600 hover:text-purple-800 font-semibold cursor-pointer underline underline-offset-2 flex items-center gap-1"
                  >
                    <span>विषय बदला</span>
                  </button>
                </div>

                {/* Selected Keywords Tags */}
                {(selectedKeywords.length > 0 || (isCustomSelected && customKeyword.trim().length > 0)) && (
                  <div className="p-3 rounded-xl bg-purple-50/70 border border-purple-100">
                    <p className="text-[11px] font-semibold text-purple-900 mb-1.5">
                      Reviews strictly based on your selection:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedKeywords.map((serviceId) => {
                        const entry = findServiceById.get(serviceId);
                        return (
                          <span
                            key={serviceId}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white shadow-2xs flex items-center gap-1.5"
                            style={{ background: '#7c3aed' }}
                          >
                            <span>{entry?.topic.icon}</span>
                            <span>{entry?.service.label}</span>
                          </span>
                        );
                      })}
                      {isCustomSelected && customKeyword.trim() && (
                        <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white shadow-2xs flex items-center gap-1.5 bg-indigo-600">
                          <span>📝</span>
                          <span>"{customKeyword.trim()}"</span>
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Review Selection Header with Font Size Controls */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <label className="text-xs sm:text-sm font-bold text-gray-700 flex items-center gap-2">
                      <ThumbsUp className="w-4 h-4 text-purple-600" />
                      <span>Select a review to share:</span>
                    </label>

                    {/* Font Size Selector (A / A+ / A++) */}
                    <div className="flex items-center gap-1 bg-gray-100/90 p-1 rounded-xl border border-gray-200 shrink-0">
                      <span className="text-[11px] font-semibold text-gray-600 px-1 hidden xs:inline">फॉन्ट:</span>
                      <button
                        type="button"
                        onClick={() => setReviewFontSize('normal')}
                        className={`px-2 py-0.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          reviewFontSize === 'normal'
                            ? 'bg-white text-purple-700 shadow-2xs border border-gray-200'
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                        title="Normal font size (15px)"
                      >
                        A
                      </button>
                      <button
                        type="button"
                        onClick={() => setReviewFontSize('large')}
                        className={`px-2 py-0.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          reviewFontSize === 'large'
                            ? 'bg-[#7c3aed] text-white shadow-2xs'
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                        title="Large font size (17.5px - Default)"
                      >
                        A+
                      </button>
                      <button
                        type="button"
                        onClick={() => setReviewFontSize('xlarge')}
                        className={`px-2 py-0.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          reviewFontSize === 'xlarge'
                            ? 'bg-[#7c3aed] text-white shadow-2xs'
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                        title="Extra Large font size (20px)"
                      >
                        A++
                      </button>
                    </div>
                  </div>

                  {/* Reviews List */}
                  <div className="space-y-3">
                    {generatedReviews.map((review, index) => {
                      const isSelected = selectedReviewIndex === index;
                      const isCopied = copiedIndex === index;
                      return (
                        <div
                          key={index}
                          onClick={() => setSelectedReviewIndex(index)}
                          className={`w-full text-left p-4 sm:p-5 pr-24 sm:pr-28 rounded-2xl border-2 transition-all duration-200 cursor-pointer relative ${
                            isSelected
                              ? 'border-[#7c3aed] bg-[#7c3aed]/5 shadow-sm'
                              : 'border-gray-200 hover:border-gray-300 bg-gray-50/50'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            {/* Number Badge */}
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                                isSelected
                                  ? 'bg-[#7c3aed] text-white shadow-2xs'
                                  : 'bg-gray-200 text-gray-700'
                              }`}
                            >
                              {index + 1}
                            </div>

                            {/* Review Text */}
                            <div className="min-w-0 flex-1">
                              {isCustomSelected && customKeyword.trim() && review === customKeyword.trim() && (
                                <div className="mb-1.5">
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 text-purple-800">
                                    <Sparkles className="w-3 h-3 text-purple-600" />
                                    <span>तुमचा कस्टम रिव्ह्यू (Your Custom Review)</span>
                                  </span>
                                </div>
                              )}
                              <p className={`${getReviewTextClass()} text-gray-900 tracking-normal`}>
                                "{review}"
                              </p>
                            </div>
                          </div>

                          {/* Individual Copy Button on each card */}
                          <button
                            type="button"
                            onClick={(e) => handleCopyReview(review, index, e)}
                            className="absolute right-2.5 top-2.5 sm:right-3 sm:top-3 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 flex items-center gap-1.5 text-xs font-semibold shadow-2xs transition-transform active:scale-95 cursor-pointer z-10"
                            title="Copy Review"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span className="text-xs text-emerald-700 font-bold">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-gray-500" />
                                <span className="text-xs">Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Main Action Buttons Container: Review us on Google + More Reviews & Reset */}
                <div ref={bottomActionsRef} id="generated-bottom-actions" className="space-y-2.5 pt-1 scroll-mt-6">
                  {/* Main Action: Review us on Google Button matching reference */}
                  <a
                    href={GOOGLE_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleReviewOnGoogleClick}
                    className="w-full py-4.5 rounded-2xl font-bold text-white text-sm sm:text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-3 no-underline"
                    style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)' }}
                  >
                    <GoogleGIcon className="w-5 h-5 shrink-0" />
                    <span>Review us on Google</span>
                  </a>

                  {/* 2 Action Buttons: Left is More Reviews, Right is Reset - Perfectly Aligned */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {/* Left Button: More Reviews */}
                    <button
                      type="button"
                      onClick={() => handleGenerateAIReviews()}
                      disabled={isGenerating}
                      className="h-11 sm:h-12 w-full rounded-xl border border-purple-200 bg-purple-50/90 hover:bg-purple-100/90 active:scale-98 text-purple-700 font-bold text-xs sm:text-[13px] flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3 whitespace-nowrap transition-all cursor-pointer shadow-2xs hover:border-purple-300 disabled:opacity-50"
                    >
                      <RotateCw className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-600 shrink-0 ${isGenerating ? 'animate-spin' : ''}`} />
                      <span className="truncate">More Reviews</span>
                    </button>

                    {/* Right Button: Reset */}
                    <button
                      type="button"
                      onClick={handleReset}
                      className="h-11 sm:h-12 w-full rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 active:scale-98 text-gray-700 font-bold text-xs sm:text-[13px] flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3 whitespace-nowrap transition-all cursor-pointer shadow-2xs hover:border-gray-300"
                    >
                      <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 shrink-0" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Toast Notification matching reference bottom toast */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-gray-900 text-white px-5 py-3 rounded-2xl shadow-2xl z-50 flex items-center gap-2.5 animate-fadeIn text-xs sm:text-sm font-semibold">
          <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
