import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring
} from 'framer-motion';
import {
  Phone,
  Mail,
  ChevronDown,
  ArrowRight,
  Play,
  Star,
  CheckCircle2,
  Search,
  Clock,
  Award,
  BookOpen,
  Sparkles,
  X,
  Calendar,
  MapPin,
  ShieldCheck,
  Briefcase,
  Brain,
  MessageCircle,
  Globe,
  Filter,
  ChevronRight,
  Check,
  Layers,
  Video,
  Calculator,
  Menu,
  ExternalLink,
  Bot,
  Send,
  GraduationCap,
  FileText,
  ZoomIn,
  TrendingUp,
  Users,
  Activity,
  Compass,
  HeartHandshake
} from 'lucide-react';

// ============================================================================
// EXACT REFERENCE PALETTE TOKENS (from image_895db5.jpg)
// Deep Abyss Teal:    #003135 (hero background, footer, dark sections, ink)
// Deep Ocean Teal:    #024950 (elevated glass cards, dark headers, depth)
// Terracotta Copper:  #964734 (primary conversion CTAs, live badges)
// Luminous Cyan Teal: #0FA4AF (interactive highlights, glow, active tabs, AI)
// Pale Mist Aqua:     #AFDDE5 (crisp text on dark, borders, soft surface tint)
// ============================================================================

const COURSES = [
  // Certification Courses (7)
  {
    id: 'cert-school',
    title: 'Certificate in School Counselling',
    category: 'Certification Courses',
    duration: '6 Months',
    level: 'Beginners',
    tag: 'High Demand',
    emi: '₹499/mo',
    fullFee: '₹14,999',
    summary: 'Master student guidance, adolescent mental health, exam stress management, and parent-teacher collaboration.',
    modules: [
      'Foundations of School Counselling & Ethics',
      'Child & Adolescent Developmental Psychology',
      'Managing Exam Anxiety, Bullying & Peer Pressure',
      'Learning Disabilities & Inclusive Education',
      'Parent & Teacher Consultation Frameworks',
      'Live School Case Discussions & Practicum'
    ],
    internship: '4-Week Guided School Counselling Observation & Case Study Submission'
  },
  {
    id: 'cert-counselling',
    title: 'Certificate in Counselling Psychology | 6-Month Practical Training',
    category: 'Certification Courses',
    duration: '6 Months',
    level: 'Beginners',
    tag: 'Bestseller',
    emi: '₹599/mo',
    fullFee: '₹17,999',
    summary: 'Step-by-step practical training in active listening, empathy, CBT basics, and real-life counselling sessions.',
    modules: [
      'Core Counselling Skills & Therapeutic Alliance',
      'Active Listening, Empathy & Questioning Techniques',
      'Introduction to CBT & Humanistic Approaches',
      'Handling Grief, Stress & Emotional Overwhelm',
      'Ethical Boundaries in the Indian Cultural Context',
      'Role-Play Lab & Supervised Mock Sessions'
    ],
    internship: '6-Week Practical Case-Handling Internship with Live Feedback'
  },
  {
    id: 'cert-positive',
    title: 'Certificate in Positive Psychology | 6-Month Practical Course',
    category: 'Certification Courses',
    duration: '6 Months',
    level: 'Working Professionals',
    tag: 'Trending',
    emi: '₹549/mo',
    fullFee: '₹15,999',
    summary: 'Apply the science of happiness, resilience, gratitude, and strengths-based coaching to transform lives.',
    modules: [
      'Foundations of Positive Psychology & PERMA Model',
      'Emotional Intelligence & Resilience Building',
      'Mindfulness, Gratitude & Habit Architecture',
      'Strengths-Based Coaching for Career & Life',
      'Designing Workplace Well-being Workshops',
      'Applied Positive Psychology Capstone Project'
    ],
    internship: 'Guided Workshop Design & Peer Coaching Practicum'
  },
  {
    id: 'cert-child',
    title: 'Certificate in Child Psychology',
    category: 'Certification Courses',
    duration: '6 Months',
    level: 'Beginners',
    tag: 'Popular',
    emi: '₹499/mo',
    fullFee: '₹14,999',
    summary: 'Understand childhood milestones, behavioral patterns, attachment theory, and early emotional intervention.',
    modules: [
      'Cognitive & Emotional Development (Ages 0–12)',
      'Attachment Styles & Family Systems in India',
      'Identifying Anxiety, ADHD & Autism Spectrum Traits',
      'Play Therapy & Creative Expression Techniques',
      'Positive Discipline & Behavior Modification',
      'Real-World Child Case Formulation'
    ],
    internship: '4-Week Child Observation & Intervention Planning'
  },
  {
    id: 'cert-coaching',
    title: 'Certificate in Life Coaching',
    category: 'Certification Courses',
    duration: '4 Months',
    level: 'Working Professionals',
    tag: 'Flexible',
    emi: '₹499/mo',
    fullFee: '₹12,999',
    summary: 'Empower individuals to overcome limiting beliefs, set clear goals, and achieve personal and career breakthroughs.',
    modules: [
      'Coaching vs Counselling: Scope & Ethics',
      'GROW Model & Goal-Setting Frameworks',
      'NLP Basics & Cognitive Reframing',
      'Building Confidence & Overcoming Procrastination',
      'Launching Your Independent Coaching Practice',
      'Live Practice Coaching Pods'
    ],
    internship: '20 Hours of Supervised Peer Coaching Logs'
  },
  {
    id: 'cert-therapy',
    title: 'Certificate in Therapy',
    category: 'Certification Courses',
    duration: '6 Months',
    level: 'Clinical Practice',
    tag: 'Intensive',
    emi: '₹699/mo',
    fullFee: '₹19,999',
    summary: 'Deep dive into evidence-based therapeutic modalities including CBT, DBT, mindfulness, and trauma-informed care.',
    modules: [
      'Overview of Modern Psychotherapies',
      'Cognitive Behavioral Therapy (CBT) Interventions',
      'DBT Emotional Regulation & Distress Tolerance',
      'Trauma-Informed Care & Safety Planning',
      'Somatic Grounding & Anxiety Protocols',
      'Live Clinical Case Conceptualization'
    ],
    internship: 'Clinical Case Review Panel & Supervised Role-Plays'
  },
  {
    id: 'cert-applied',
    title: '3-Month Certificate Course in Applied Psychology & Mental Well-being',
    category: 'Certification Courses',
    duration: '3 Months',
    level: 'Beginners',
    tag: 'Fast Track',
    emi: '₹499/mo',
    fullFee: '₹9,999',
    summary: 'A crisp, beginner-friendly gateway into human behavior, stress management, and everyday emotional wellness.',
    modules: [
      'How the Mind Works: Thought-Emotion-Behavior Loop',
      'Understanding Stress, Burnout & Digital Fatigue',
      'Effective Communication & Healthy Boundaries',
      'Practical Self-Care & Mental First-Aid Tools'
    ],
    internship: 'Personal Wellness Action Plan & Live Q&A Clinics'
  },

  // Short Courses (3)
  {
    id: 'short-couples',
    title: 'Relationship & Couples Counseling Skills',
    category: 'Short Courses',
    duration: '6 Weeks',
    level: 'Beginners',
    tag: 'Weekend Live',
    emi: '₹499/mo',
    fullFee: '₹6,999',
    summary: 'Learn attachment dynamics, conflict resolution, trust rebuilding, and communication tools for couples.',
    modules: [
      'Adult Attachment Styles & Relationship Loops',
      'De-escalating Conflict & Non-Violent Communication',
      'Rebuilding Trust After Infidelity or Betrayal',
      'Navigating Indian Family & In-Law Dynamics'
    ],
    internship: 'Live Couples Role-Play Workshops'
  },
  {
    id: 'short-parenting',
    title: 'Child Behavior Management Course | Parenting Psychology',
    category: 'Short Courses',
    duration: '6 Weeks',
    level: 'Beginners',
    tag: 'Practical',
    emi: '₹499/mo',
    fullFee: '₹5,999',
    summary: 'Decode tantrums, screen addiction, and emotional outbursts with calm, science-backed parenting psychology.',
    modules: [
      'Understanding the Child Brain & Triggers',
      'Positive Boundaries Without Yelling or Guilt',
      'Managing Screen Time, Anger & Homework Battles',
      'Building Emotional Resilience in Children'
    ],
    internship: 'Weekly Q&A Clinics with Child Psychologists'
  },
  {
    id: 'short-leadership',
    title: 'Psychology of Leadership & Emotional Intelligence',
    category: 'Short Courses',
    duration: '6 Weeks',
    level: 'Working Professionals',
    tag: 'Executive',
    emi: '₹499/mo',
    fullFee: '₹7,499',
    summary: 'Lead high-trust teams using emotional intelligence, psychological safety, and empathetic communication.',
    modules: [
      'Self-Awareness & Emotional Regulation Under Pressure',
      'Building Psychological Safety in Teams',
      'Giving Constructive Feedback & Handling Burnout',
      'Influencing Stakeholders with Behavioral Insights'
    ],
    internship: 'Workplace Leadership Case Lab'
  },

  // Diploma Courses (7)
  {
    id: 'dip-counselling',
    title: 'Diploma in Counseling Psychology',
    category: 'Diploma Courses',
    duration: '1 Year',
    level: 'Clinical Practice',
    tag: 'Flagship',
    emi: '₹999/mo',
    fullFee: '₹34,999',
    summary: 'Comprehensive 1-year practical mastery covering assessment, therapy modalities, and real client management.',
    modules: [
      'Foundations of Psychology & Psychopathology',
      'Counselling Skills, Ethics & Intake Interviews',
      'CBT, Person-Centered & Solution-Focused Therapy',
      'Crisis Intervention & Suicide Risk Assessment',
      'Couples, Family & Adolescent Counselling',
      'Practice Management & Private Clinic Setup'
    ],
    internship: '12-Week Verified Counselling Internship & Supervision'
  },
  {
    id: 'dip-child',
    title: 'Diploma in Child Psychology and Parenting',
    category: 'Diploma Courses',
    duration: '1 Year',
    level: 'Beginners',
    tag: 'In-Depth',
    emi: '₹899/mo',
    fullFee: '₹29,999',
    summary: 'Become a specialist in child development, neurodiversity, behavioral therapy, and mindful Indian parenting.',
    modules: [
      'Developmental Milestones & Attachment Disorders',
      'Childhood Anxiety, Phobias & Mood Concerns',
      'Art, Play & Storytelling Therapy',
      'Parent Coaching & Family Dynamics',
      'School Collaboration & IEP Planning'
    ],
    internship: '10-Week Child & Parenting Case Practicum'
  },
  {
    id: 'dip-io',
    title: 'Diploma in Industrial & Organizational Psychology',
    category: 'Diploma Courses',
    duration: '1 Year',
    level: 'Working Professionals',
    tag: 'Corporate',
    emi: '₹999/mo',
    fullFee: '₹32,999',
    summary: 'Bridge psychology with corporate HR, leadership development, employee well-being, and organizational culture.',
    modules: [
      'Organizational Behavior & Workplace Motivation',
      'Psychometric Testing in Talent Acquisition',
      'Burnout Prevention & Corporate EAP Design',
      'Conflict Resolution & Leadership Coaching',
      'Change Management & Diversity Psychology'
    ],
    internship: 'Corporate Well-being Audit & Capstone Project'
  },
  {
    id: 'dip-clinical',
    title: 'Diploma in Counselling & Clinical Psychology',
    category: 'Diploma Courses',
    duration: '1 Year',
    level: 'Clinical Practice',
    tag: 'Advanced',
    emi: '₹1,199/mo',
    fullFee: '₹39,999',
    summary: 'Rigorous training in clinical assessment, DSM-5-TR awareness, psychopathology, and structured psychotherapy.',
    modules: [
      'Abnormal Psychology & Differential Diagnosis',
      'Clinical Interviewing & Mental Status Examination',
      'Evidence-Based Interventions (CBT, REBT, ACT)',
      'Trauma, PTSD & Personality Disorders Overview',
      'Documentation, Ethics & Referral Protocols'
    ],
    internship: '16-Week Supervised Clinical Case Formulation'
  },
  {
    id: 'dip-guidance',
    title: 'Diploma in Guidance and Counselling',
    category: 'Diploma Courses',
    duration: '1 Year',
    level: 'Beginners',
    tag: 'Educators',
    emi: '₹899/mo',
    fullFee: '₹28,999',
    summary: 'Designed for teachers, educators, and aspiring counsellors supporting holistic academic and emotional growth.',
    modules: [
      'Principles of Educational Guidance & Counselling',
      'Psychometric Assessment of Aptitude & Interest',
      'Adolescent Mental Health & Substance Prevention',
      'Career Guidance Frameworks for Indian Students',
      'Setting Up a School Guidance Cell'
    ],
    internship: '8-Week Educational Institution Practicum'
  },
  {
    id: 'dip-psychotherapy',
    title: 'Diploma in Psychotherapy (1 Year)',
    category: 'Diploma Courses',
    duration: '1 Year',
    level: 'Clinical Practice',
    tag: 'Mastery',
    emi: '₹1,299/mo',
    fullFee: '₹42,999',
    summary: 'Heal, guide, and transform lives with multi-modal psychotherapy training rooted in clinical depth and empathy.',
    modules: [
      'Psychodynamic, Humanistic & Existential Therapies',
      'CBT, DBT & Mindfulness-Based Cognitive Therapy',
      'Trauma Processing & EMDR Fundamentals',
      'Therapeutic Rupture, Repair & Transference',
      'Supervised Live Case Conferences'
    ],
    internship: '16-Week Intensive Psychotherapy Supervision'
  },
  {
    id: 'dip-career',
    title: 'Diploma in Career Psychology',
    category: 'Diploma Courses',
    duration: '1 Year',
    level: 'Working Professionals',
    tag: 'High ROI',
    emi: '₹849/mo',
    fullFee: '₹27,999',
    summary: 'Combine psychology with modern career coaching to guide students, graduates, and mid-career switchers.',
    modules: [
      'Career Development Theories & Life Design',
      'Personality, Aptitude & Values Assessments',
      'Handling Career Anxiety & Imposter Syndrome',
      'Mid-Career Transition & Executive Coaching',
      'Building a Thriving Career Counselling Practice'
    ],
    internship: '10 Live Career Assessment Case Studies'
  },

  // Master's Course (1)
  {
    id: 'master-psych',
    title: 'Master in Psychology',
    category: "Master's Course",
    duration: '2 Years',
    level: 'Clinical Practice',
    tag: 'Comprehensive',
    emi: '₹1,999/mo',
    fullFee: '₹79,999',
    summary: 'An end-to-end postgraduate journey combining deep theoretical rigor, research methods, and real clinical practice.',
    modules: [
      'Advanced Cognitive & Social Psychology',
      'Research Methodology & Biostatistics',
      'Clinical Psychopathology & Psychodiagnostics',
      'Psychotherapy Practicum (CBT, DBT, Trauma)',
      'Specialization Track (Clinical / I-O / Counselling)',
      'Dissertation & Supervised Field Internship'
    ],
    internship: '24-Week Capstone Research & Clinical Field Internship'
  }
];

const CERTIFICATES = [
  {
    id: 'cert-1',
    title: 'NuroSpark Official Course Certificate',
    subtitle: 'Navy Gold Recognized Credential',
    url: 'https://nurospark.com/admin/uploads/certifications/1756889853_Navy%20Gold%20Simple%20Elegant%20Certificate%20Portrait%20(1).jpg'
  },
  {
    id: 'cert-2',
    title: 'Certificate of Incorporation (MCA)',
    subtitle: 'CIN: U85499UP2024PTC213800',
    url: 'https://nurospark.com/admin/uploads/certifications/1756752122_The%20Corporate%20Identity%20Number%20of%20the%20company%20is%20U85499UP2024PTC213800%20The%20Permanent%20Account%20Number%20(PAN)%20of%20the%20company%20is%20AAKCN0583A%20The%20Tax%20Deduction%20and%20Collection%20Account%20Number%20(TAN)%20of%20the%20c%20(2).jpg'
  },
  {
    id: 'cert-3',
    title: 'Corporate Registration & Compliance',
    subtitle: 'PAN: AAKCN0583A · Govt. of India',
    url: 'https://nurospark.com/admin/uploads/certifications/1756752138_The%20Corporate%20Identity%20Number%20of%20the%20company%20is%20U85499UP2024PTC213800%20The%20Permanent%20Account%20Number%20(PAN)%20of%20the%20company%20is%20AAKCN0583A%20The%20Tax%20Deduction%20and%20Collection%20Account%20Number%20(TAN)%20of%20the%20c%20(1).jpg'
  },
  {
    id: 'cert-4',
    title: 'ISO / Quality Accreditation',
    subtitle: 'Global Standard Education Verification',
    url: 'https://nurospark.com/admin/uploads/certifications/1756752165_The%20Corporate%20Identity%20Number%20of%20the%20company%20is%20U85499UP2024PTC213800%20The%20Permanent%20Account%20Number%20(PAN)%20of%20the%20company%20is%20AAKCN0583A%20The%20Tax%20Deduction%20and%20Collection%20Account%20Number%20(TAN)%20of%20the%20c%20(3).jpg'
  },
  {
    id: 'cert-5',
    title: 'MSME / Startup Recognition',
    subtitle: 'Ministry of MSME Verified',
    url: 'https://nurospark.com/admin/uploads/certifications/1756752181_The%20Corporate%20Identity%20Number%20of%20the%20company%20is%20U85499UP2024PTC213800%20The%20Permanent%20Account%20Number%20(PAN)%20of%20the%20company%20is%20AAKCN0583A%20The%20Tax%20Deduction%20and%20Collection%20Account%20Number%20(TAN)%20of%20the%20c.jpg'
  },
  {
    id: 'cert-6',
    title: 'Legal Compliance Charter',
    subtitle: 'Neurospark Counselling Services Pvt. Ltd.',
    url: 'https://nurospark.com/admin/uploads/certifications/1756753165_Disclaimer%20This%20certificate%20only%20evidences%20incorporation%20of%20the%20company%20on%20the%20basis%20of%20documents%20and%20declarations%20of%20the%20applicant(s).%20This%20certificate%20is%20neither%20a%20license%20nor%20permission%20to%20cond%20(5).jpg'
  }
];

const ACCREDITATION_LOGOS = [
  'https://nurospark.com/admin/uploads/accreditations/1756746866_Untitled%20design%20(43).jpg',
  'https://nurospark.com/admin/uploads/accreditations/1756743636_Untitled%20design%20(35).jpg',
  'https://nurospark.com/admin/uploads/accreditations/1756744580_Untitled%20design%20(37).jpg',
  'https://nurospark.com/admin/uploads/accreditations/1756743671_Untitled%20design%20(34).jpg',
  'https://nurospark.com/admin/uploads/accreditations/1755781661_am_1726058496.png',
  'https://nurospark.com/admin/uploads/accreditations/1756744771_Untitled%20design%20(38).jpg',
  'https://nurospark.com/admin/uploads/accreditations/1756746837_Untitled%20design%20(44).jpg',
  'https://nurospark.com/admin/uploads/accreditations/1756746217_Untitled%20design%20(39).jpg',
  'https://nurospark.com/admin/uploads/accreditations/1756746413_Untitled%20design%20(40).jpg',
  'https://nurospark.com/admin/uploads/accreditations/1756746491_Untitled%20design%20(36).jpg',
  'https://nurospark.com/admin/uploads/accreditations/1756746634_Untitled%20design%20(42).jpg'
];

const ALUMNI_LOGOS = [
  'https://nurospark.com/admin/uploads/learners/1756755850_18.png',
  'https://nurospark.com/admin/uploads/learners/1756755865_17.png',
  'https://nurospark.com/admin/uploads/learners/1756755870_16.png',
  'https://nurospark.com/admin/uploads/learners/1756755876_12.png',
  'https://nurospark.com/admin/uploads/learners/1756755889_10.png',
  'https://nurospark.com/admin/uploads/learners/1756755894_8.png',
  'https://nurospark.com/admin/uploads/learners/1756755899_1.png',
  'https://nurospark.com/admin/uploads/learners/1756755904_wcf.png',
  'https://nurospark.com/admin/uploads/learners/1756756184_digite-chip-it-services-logo.png'
];

const FACULTY_AND_COUNSELLORS = [
  {
    id: 'varnica',
    name: 'Mrs. Varnica Kotnala Singh',
    role: 'Clinical Psychologist & Lead Faculty',
    experience: '6+ years experience',
    type: ['faculty', 'counsellor'],
    languages: ['English', 'Hindi'],
    specializations: ['Clinical Psychology', 'CBT', 'Trauma Therapy', 'Autism & Child Dev', 'Assessment'],
    bio: 'Bridges clinical theory with compassionate, evidence-based therapeutic practice for children, adolescents, and adults.',
    img: 'https://nurospark.com/admin/uploads/faculty/1781283684_Screenshot%202026-04-17%20at%2011.12.45%E2%80%AFAM.png',
    fee: '₹1,200 / session'
  },
  {
    id: 'kriti',
    name: 'Kriti Kamal',
    role: 'Counselling Psychologist & Senior Trainer',
    experience: '10+ years experience',
    type: ['faculty', 'counsellor'],
    languages: ['English', 'Hindi', 'Punjabi'],
    specializations: ['Relationship & Couple', 'Emotional Wellness', 'CBT', 'Personal Growth'],
    bio: 'Helps individuals and couples untangle emotional patterns, strengthen communication, and build lasting resilience.',
    img: 'https://nurospark.com/admin/uploads/faculty/1781283456_WhatsApp%20Image%202026-06-09%20at%2015.06.13%20(1).jpeg',
    fee: '₹1,400 / session'
  },
  {
    id: 'radhika',
    name: 'Ms. Radhika Kapoor',
    role: 'Senior Psychology Faculty',
    experience: '8 years experience',
    type: ['faculty'],
    languages: ['English', 'Hindi'],
    specializations: ['Counselling Skills', 'Case Conceptualization', 'Indian Context'],
    bio: 'Renowned for turning complex psychological concepts into intuitive, story-driven live classroom experiences.',
    img: 'https://nurospark.com/admin/uploads/faculty/1756761153_Untitled%20design%20(1).jpg',
    fee: 'Faculty Mentor'
  },
  {
    id: 'kavita',
    name: 'Kavita Menon',
    role: 'Psychology Educator & Practicum Mentor',
    experience: '7+ years experience',
    type: ['faculty'],
    languages: ['English', 'Hindi'],
    specializations: ['Applied Psychology', 'Positive Psychology', 'Life Coaching'],
    bio: 'Guides beginners and career restarters step-by-step from foundational theory to confident real-world practice.',
    img: 'https://nurospark.com/admin/uploads/faculty/1756761109_Untitled%20design%20(6).jpg',
    fee: 'Faculty Mentor'
  },
  {
    id: 'manish',
    name: 'Manish Arora',
    role: 'Trauma & PTSD Specialist · EMDR Practitioner',
    experience: '9+ years experience',
    type: ['counsellor'],
    languages: ['English', 'Hindi', 'Punjabi'],
    specializations: ['Trauma & PTSD', 'Military & Accident Trauma', 'Panic & Anxiety', 'EMDR'],
    bio: 'Specializes in high-stakes trauma recovery, emotional regulation, and helping clients reclaim calm and control.',
    img: 'https://nurospark.com/admin/uploads/faculty/1758026635_WhatsApp%20Image%202025-09-16%20at%2018.13.39.jpeg',
    fee: '₹1,600 / session'
  }
];

const ASSESSMENTS = [
  {
    title: 'Psychology Test',
    desc: 'This short test uses real Indian life situations (family, exams, relationships, anxiety) to gauge your readiness.',
    img: 'https://nurospark.com/admin/uploads/counsellors/1773608897_English%20Language%20Arts%20Syllabus%20Presentation.jpg',
    link: 'https://nurospark.com/assessment/start/11'
  },
  {
    title: 'Parenting Style & Skills Assessment',
    desc: 'Understand your parenting style and how it impacts your child’s emotional development and resilience.',
    img: 'https://nurospark.com/admin/uploads/faculty/1758010848_Red%20Blue%20and%20Yellow%20Modern%20Parenting%20Tips%20Presentation.jpg',
    link: 'https://nurospark.com/assessment/start/10'
  },
  {
    title: 'Stress Awareness Test',
    desc: 'Feeling drained or overwhelmed? Take this quick stress check to understand how stress is affecting your daily life.',
    img: 'https://nurospark.com/admin/uploads/faculty/1758011688_White%20And%20Dark%20Green%20Modern%20Managing%20Stress%20Awareness%20Presentation.jpg',
    link: 'https://nurospark.com/assessment/start/9'
  }
];

const BLOGS = [
  {
    title: 'Rebuilding Confidence After Failure | Psychology Insights by NuroSpark',
    img: 'https://nurospark.com/admin/uploads/blog/1757094943_Krishna%20Janmashtami%20YouTube%20Thumbnail.jpg',
    link: 'https://nurospark.com/blog-details/rebuilding-confidence-after-failure-%7C-psychology-insights-by-nurospark'
  },
  {
    title: 'How Therapy Helps in Managing Digital Stress',
    img: 'https://nurospark.com/admin/uploads/blog/1757095453_METHODS%20OF%20PSYCHOLOGY%20%20&%20SELF%20AWARNESS.pdf%20(1).jpg',
    link: 'https://nurospark.com/blog-details/how-therapy-helps-in-managing-digital-stress'
  },
  {
    title: 'Psychologist vs. Psychiatrist: Understanding the Key Differences',
    img: 'https://nurospark.com/admin/uploads/blog/1757095957_METHODS%20OF%20PSYCHOLOGY%20%20&%20SELF%20AWARNESS.pdf%20(2).jpg',
    link: 'https://nurospark.com/blog-details/psychologist-vs-psychiatrist:-understanding-the-key-differences'
  }
];

const TESTIMONIALS = [
  {
    name: 'Deepak, Shimla',
    role: 'Student · NuroSpark',
    quote: 'Mental health is something we usually ignore, but after attending NuroSpark’s program, I realized how important it is. The team is professional, warm, and truly passionate about making a difference.',
    img: 'https://nurospark.com/admin/uploads/testimonial/1778356957_istockphoto-1455343282-612x612.jpg'
  },
  {
    name: 'Sudha Bose',
    role: 'Working Professional',
    quote: 'I joined a webinar on “Breaking the Stress Cycle” and it was powerful. The speaker explained complex topics in such simple language that I could immediately apply the learnings in my work life.',
    img: 'https://nurospark.com/admin/uploads/testimonial/1778356817_indian-woman-posing-cute-stylish-outfit-camera-smiling.jpg'
  },
  {
    name: 'Nanditha, Tamil Nadu',
    role: 'Psychology Learner',
    quote: 'Every session felt like a creative journey. The way NuroSpark used visuals, case-based drawings, and infographics made me fall in love with psychology.',
    img: 'https://nurospark.com/admin/uploads/testimonial/1778357034_woman-doing-close-up-photoshoot-studio.jpg'
  }
];

const FAQS = [
  {
    q: 'Do I need a psychology background to join?',
    a: "No, this course is specifically designed for beginners. Whether you're a student, working professional, or someone restarting their career — you can start with zero prior knowledge."
  },
  {
    q: 'Is this course practical or just theory?',
    a: 'This course is heavily practical. It includes real-life case discussions, live interactive sessions, and hands-on practice scenarios — not just textbook learning.'
  },
  {
    q: 'Will I get a certification?',
    a: 'Yes, certification is provided upon completing specific modules and assessments during the course. These certifications validate your learning and practical understanding of key topics.'
  },
  {
    q: 'Is there an application requirement?',
    a: 'There is no strict application requirement. Simply enroll, and our team will guide you through the onboarding process to get you started in the next available batch.'
  },
  {
    q: 'Can I study while working a full-time job?',
    a: 'Absolutely. The program is designed to be flexible so working professionals can balance it alongside their current commitments. Live class recordings are also made available.'
  },
  {
    q: 'What are the career opportunities after completion?',
    a: 'After completing the course, you can work as a counsellor in schools, NGOs, or wellness centers, start your own practice, or apply psychological skills to roles in HR, teaching, and management.'
  }
];

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'When someone close to you feels overwhelmed, what is your natural instinct?',
    options: [
      { text: 'Listen deeply and help them unpack the root emotional cause', track: 'clinical' },
      { text: 'Guide them gently with structure, patience, and encouragement', track: 'child' },
      { text: 'Help them reframe the problem and build an actionable plan', track: 'corporate' }
    ]
  },
  {
    id: 2,
    question: 'Which environment excites you the most for your future career?',
    options: [
      { text: 'A calm private clinic or mental health wellness center', track: 'clinical' },
      { text: 'A school, university, NGO, or family guidance space', track: 'child' },
      { text: 'Corporate organizations, HR teams, or executive coaching', track: 'corporate' }
    ]
  },
  {
    id: 3,
    question: 'Which topic would you love to master first?',
    options: [
      { text: 'CBT, trauma recovery, anxiety & therapeutic healing', track: 'clinical' },
      { text: 'Child behavior, adolescent stress & mindful parenting', track: 'child' },
      { text: 'Emotional intelligence, leadership & burnout prevention', track: 'corporate' }
    ]
  }
];

const QUIZ_RESULTS = {
  clinical: {
    title: 'Clinical & Counselling Specialist',
    description: 'You have deep emotional attunement and the calm presence to hold safe spaces. Ideal for 1-on-1 therapy, private practice, or wellness clinics.',
    recommendedCourse: 'Diploma in Counselling & Clinical Psychology'
  },
  child: {
    title: 'Child & School Specialist',
    description: 'Your empathy and nurturing clarity make you a natural mentor for children, teens, parents, and educational institutions.',
    recommendedCourse: 'Certificate in School Counselling'
  },
  corporate: {
    title: 'Leadership & Corporate Coach',
    description: 'You combine psychological insight with strategic problem-solving. You will thrive in HR, I/O psychology, EAPs, and executive life coaching.',
    recommendedCourse: 'Diploma in Industrial & Organizational Psychology'
  }
};

const CATEGORIES = ['All', 'Certification Courses', 'Diploma Courses', 'Short Courses', "Master's Course"];
const GOALS = ['All', 'Beginners', 'Working Professionals', 'Clinical Practice'];

// --- REUSABLE 3D TILT CARD COMPONENT ---
function TiltCard({ children, className = '', onClick }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotate({ x: -y * 10, y: x * 10 });
  };
  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={() => setRotate({ x: 0, y: 0 })}
      animate={{ rotateX: rotate.x, rotateY: rotate.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// --- COMPLETE INLINE SVG ROBOT AVATAR (Zero External URLs) ---
function RobotAvatar({ size = 40, animate = true, className = '' }) {
  const Wrapper = animate ? motion.div : 'div';
  const animateProps = animate
    ? {
        animate: { y: [0, -3, 0] },
        transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' }
      }
    : {};

  return (
    <Wrapper
      {...animateProps}
      style={{ width: size, height: size }}
      className={`relative shrink-0 select-none ${className}`}
    >
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
        {/* Antenna Stem */}
        <line x1="50" y1="22" x2="50" y2="10" stroke="#003135" strokeWidth="4" strokeLinecap="round" />
        {/* Pulsing Beacon Tip */}
        <circle cx="50" cy="9" r="5" fill="#0FA4AF">
          <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="50" cy="9" r="8" fill="#0FA4AF" opacity="0.25">
          <animate attributeName="r" values="6;11;6" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.35;0;0.35" dur="2s" repeatCount="indefinite" />
        </circle>

        {/* Side Ear Pods */}
        <rect x="10" y="42" width="9" height="22" rx="4.5" fill="#024950" stroke="#003135" strokeWidth="2.5" />
        <rect x="81" y="42" width="9" height="22" rx="4.5" fill="#024950" stroke="#003135" strokeWidth="2.5" />

        {/* Rounded Ceramic Head */}
        <rect x="18" y="22" width="64" height="58" rx="22" fill="#F5EFE6" stroke="#003135" strokeWidth="3.5" />
        {/* Subtle Head Highlight */}
        <path d="M29 31C35 26 48 25 60 27" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.85" />

        {/* Dark Visor Screen */}
        <rect x="26" y="34" width="48" height="26" rx="12" fill="#003135" />

        {/* Glowing Cyan Visor Eyes */}
        <ellipse cx="40" cy="46" rx="4.5" ry="5.5" fill="#0FA4AF" />
        <ellipse cx="60" cy="46" rx="4.5" ry="5.5" fill="#0FA4AF" />
        <circle cx="41.5" cy="44" r="1.6" fill="#FFFFFF" />
        <circle cx="61.5" cy="44" r="1.6" fill="#FFFFFF" />

        {/* Friendly Smile Indicator */}
        <path d="M41 53.5C44.5 57 55.5 57 59 53.5" stroke="#AFDDE5" strokeWidth="2.8" strokeLinecap="round" />

        {/* Warm Terracotta Cheek Dots */}
        <circle cx="32" cy="67" r="2.6" fill="#964734" opacity="0.55" />
        <circle cx="68" cy="67" r="2.6" fill="#964734" opacity="0.55" />

        {/* Neck / Collar Base */}
        <rect x="38" y="80" width="24" height="8" rx="4" fill="#024950" />
        <path d="M28 94C32 86 68 86 72 94" stroke="#003135" strokeWidth="3.5" strokeLinecap="round" fill="#0FA4AF" />
      </svg>
    </Wrapper>
  );
}

// --- ANIMATED COUNTER ---
function Counter({ target, suffix = '' }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const step = Math.max(1, Math.ceil(target / (duration / 16)));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return <span>{val.toLocaleString()}{suffix}</span>;
}

// --- MAIN APPLICATION ---
export default function App() {
  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });
  const heroParallax = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

  // Menus
  const [coursesMenuOpen, setCoursesMenuOpen] = useState(false);
  const [resourcesMenuOpen, setResourcesMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Business Comparison Toggle
  const [compareMode, setCompareMode] = useState('solution');

  // Course Explorer
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedGoal, setSelectedGoal] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);

  // EMI Simulator
  const [emiMonths, setEmiMonths] = useState(12);
  const emiAmount = useMemo(() => Math.max(499, Math.round(14999 / emiMonths)), [emiMonths]);

  // Lightbox for Certificates
  const [lightboxCert, setLightboxCert] = useState(null);

  // Modals & Drawers
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [enrollCourseName, setEnrollCourseName] = useState('Free Counselling Call');
  const [enrollSubmitted, setEnrollSubmitted] = useState(false);
  const [enrollForm, setEnrollForm] = useState({ name: '', phone: '', email: '', role: 'Student' });

  // Faculty / Counsellors
  const [directoryMode, setDirectoryMode] = useState('counsellor');
  const [bookingPerson, setBookingPerson] = useState(null);
  const [bookingDate, setBookingDate] = useState('Tomorrow');
  const [bookingSlot, setBookingSlot] = useState('05:00 PM');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Career Quiz
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [quizResult, setQuizResult] = useState(null);

  // FAQ
  const [faqSearch, setFaqSearch] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  // Toast
  const [toast, setToast] = useState(null);

  // --- FLOATING GEMINI AI INQUIRY AGENT ---
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      role: 'model',
      text: 'Namaste! I am NuroSpark’s AI Business & Admissions Advisor. Ask me anything about our 18 psychology courses, EMI from ₹499/mo, the 29 August 2026 cohort, official certificates, or 1-on-1 counselling sessions.'
    }
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiMessages, aiLoading]);

  const sendAiMessage = async (customText) => {
    const promptText = (customText ?? aiInput).trim();
    if (!promptText || aiLoading) return;
    setAiInput('');
    const newHistory = [...aiMessages, { role: 'user', text: promptText }];
    setAiMessages(newHistory);
    setAiLoading(true);

    const systemPrompt = `You are NuroSpark's warm, executive AI Inquiry & Admissions Advisor.
Use these exact real facts about NuroSpark (https://nurospark.com/):
- Contact: +91 9220391856 | wecare@nurospark.com | HQ: GSN Infratech, D-80, Sector-2, Noida 201301
- Next Batch: 29 August 2026 (Limited Seats Available)
- Stats: 5,240+ Active Learners, 15+ Countries, 98% Satisfaction Rate, 4.9/5 rating
- EMI: Easy EMI starting from ₹499/month. No-cost EMI on select plans.
- Eligibility: Zero prior psychology degree needed for beginner courses & certifications.
- 18 Courses:
  * 7 Certification Courses: Certificate in School Counselling, Counselling Psychology (6-mo), Positive Psychology (6-mo), Child Psychology, Life Coaching, Therapy, 3-Month Applied Psychology & Mental Well-being.
  * 7 Diploma Courses (1-Year): Counseling Psychology, Child Psychology and Parenting, Industrial & Organizational Psychology, Counselling & Clinical Psychology, Guidance and Counselling, Psychotherapy (1 Year), Career Psychology.
  * 3 Short Courses: Relationship & Couples Counseling Skills, Child Behavior Management | Parenting Psychology, Psychology of Leadership & Emotional Intelligence.
  * 1 Master's Course: Master in Psychology (2 Years).
- Faculty & Counsellors: Mrs. Varnica Kotnala Singh (Clinical, 6+ yrs), Kriti Kamal (Counselling, 10+ yrs), Ms. Radhika Kapoor (8 yrs), Kavita Menon, Manish Arora (Trauma/PTSD & EMDR).
- Legal Docs: CIN U85499UP2024PTC213800, PAN AAKCN0583A.
- Payment link: https://pages.razorpay.com/pl_PuTrb2BdrubPvv/view
Keep replies crisp, high-value, and structured (2–4 sentences or short bullets). Encourage booking a free counselling call or enrolling when appropriate.`;

    try {
      const apiKey = '';
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
      const payload = {
        contents: newHistory.map((m) => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }]
        })),
        systemInstruction: { parts: [{ text: systemPrompt }] }
      };

      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        'I can help you explore our 18 courses, EMI plans from ₹499/mo, or book a free counselling call at +91 9220391856!';
      setAiMessages((prev) => [...prev, { role: 'model', text: reply }]);
    } catch {
      setAiMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text: 'Our next cohort starts on 29 August 2026 with Easy EMI from ₹499/mo. No prior psychology degree is needed! For instant help, call/WhatsApp +91 9220391856 or click "Enroll Now".'
        }
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const filteredCourses = useMemo(() => {
    return COURSES.filter((c) => {
      const catOk = activeCategory === 'All' || c.category === activeCategory;
      const goalOk = selectedGoal === 'All' || c.level === selectedGoal;
      const qOk =
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.summary.toLowerCase().includes(searchQuery.toLowerCase());
      return catOk && goalOk && qOk;
    });
  }, [activeCategory, selectedGoal, searchQuery]);

  const displayedPeople = useMemo(
    () => FACULTY_AND_COUNSELLORS.filter((p) => p.type.includes(directoryMode)),
    [directoryMode]
  );

  const filteredFaqs = useMemo(() => {
    if (!faqSearch.trim()) return FAQS;
    return FAQS.filter(
      (f) =>
        f.q.toLowerCase().includes(faqSearch.toLowerCase()) ||
        f.a.toLowerCase().includes(faqSearch.toLowerCase())
    );
  }, [faqSearch]);

  const openEnroll = (title = 'Free Counselling Call') => {
    setEnrollCourseName(title);
    setEnrollSubmitted(false);
    setEnrollModalOpen(true);
  };

  const handleQuizSelect = (track) => {
    const next = [...quizAnswers, track];
    setQuizAnswers(next);
    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      const counts = next.reduce((acc, t) => ({ ...acc, [t]: (acc[t] || 0) + 1 }), {});
      const winner = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
      setQuizResult(QUIZ_RESULTS[winner]);
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelectedCourse(null);
        setLightboxCert(null);
        setDemoModalOpen(false);
        setEnrollModalOpen(false);
        setBookingPerson(null);
        setCoursesMenuOpen(false);
        setResourcesMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen bg-[#F2F9FA] text-[#003135] font-sans selection:bg-[#0FA4AF]/25 overflow-x-hidden">
      {/* Typography & Keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .font-display { font-family: 'Instrument Serif', Georgia, serif; }
        .font-sans { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 34s linear infinite;
        }
        .animate-marquee-reverse {
          display: flex;
          width: max-content;
          animation: marquee-reverse 38s linear infinite;
        }
        .animate-marquee:hover, .animate-marquee-reverse:hover { animation-play-state: paused; }
      `}</style>

      {/* Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0FA4AF] via-[#AFDDE5] to-[#964734] origin-left z-[60]"
      />

      {/* 1. LIVE BUSINESS TELEMETRY TICKER */}
      <div className="bg-[#003135] text-[#AFDDE5] text-[11px] sm:text-xs py-2 px-4 border-b border-[#AFDDE5]/15">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <Activity className="w-3.5 h-3.5 text-[#0FA4AF] animate-pulse" />
              5,240+ Learners Active
            </span>
            <span className="hidden sm:inline text-[#AFDDE5]/50">•</span>
            <span className="hidden md:inline font-medium">18 Accredited Programs · 15+ Countries</span>
            <span className="hidden lg:inline text-[#AFDDE5]/50">•</span>
            <a href="tel:+919220391856" className="flex items-center gap-1 hover:text-white transition">
              <Phone className="w-3 h-3 text-[#0FA4AF]" /> +91 9220391856
            </a>
            <a href="mailto:wecare@nurospark.com" className="hidden xl:flex items-center gap-1 hover:text-white transition">
              <Mail className="w-3 h-3 text-[#0FA4AF]" /> wecare@nurospark.com
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#964734] text-white font-bold text-[10px] sm:text-[11px] tracking-wide shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#AFDDE5] animate-ping" />
              Next Cohort: 29 Aug 2026
            </span>
          </div>
        </div>
      </div>

      {/* 2. STICKY FROSTED GLASS MEGA-NAVBAR (WARM BEIGE THEME) */}
      <header className="sticky top-0 z-40 bg-[#F2EAE0]/95 backdrop-blur-xl border-b border-[#D8CBB8] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <img
              src="https://nurospark.com/assets/img/images/ns-logo.png"
              alt="NuroSpark"
              className="h-9 w-auto object-contain"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <span className="font-display text-2xl sm:text-3xl text-[#1A1614] tracking-tight">NuroSpark</span>
          </a>

          <nav className="hidden lg:flex items-center gap-5 text-[13px] font-semibold text-[#1A1614]">
            <a href="#top" className="hover:text-[#0FA4AF] transition">Home</a>
            <a href="#assessment" className="hover:text-[#0FA4AF] transition">Eligibility Test</a>

            {/* Courses Mega-Menu */}
            <div
              className="relative"
              onMouseEnter={() => setCoursesMenuOpen(true)}
              onMouseLeave={() => setCoursesMenuOpen(false)}
            >
              <button
                onClick={() => setCoursesMenuOpen(!coursesMenuOpen)}
                className="flex items-center gap-1 py-4 hover:text-[#0FA4AF] transition"
              >
                Courses <ChevronDown className={`w-3.5 h-3.5 transition-transform ${coursesMenuOpen ? 'rotate-180 text-[#0FA4AF]' : ''}`} />
              </button>
              <AnimatePresence>
                {coursesMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="fixed left-1/2 -translate-x-1/2 top-[104px] w-[min(92vw,960px)] rounded-2xl bg-[#003135] border border-[#0FA4AF]/30 shadow-2xl p-6 grid grid-cols-1 md:grid-cols-4 gap-6 z-50 text-left"
                  >
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#0FA4AF] mb-3">Certification Courses (7)</p>
                      <ul className="space-y-2 text-[11px] text-[#AFDDE5]">
                        {COURSES.filter((c) => c.category === 'Certification Courses').map((c) => (
                          <li key={c.id}>
                            <button onClick={() => { setSelectedCourse(c); setCoursesMenuOpen(false); }} className="text-left hover:text-white transition">
                              {c.title.split('|')[0]}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#0FA4AF] mb-3">1-Year Diplomas (7)</p>
                      <ul className="space-y-2 text-[11px] text-[#AFDDE5]">
                        {COURSES.filter((c) => c.category === 'Diploma Courses').map((c) => (
                          <li key={c.id}>
                            <button onClick={() => { setSelectedCourse(c); setCoursesMenuOpen(false); }} className="text-left hover:text-white transition">
                              {c.title}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#0FA4AF] mb-3">Short Courses (3)</p>
                      <ul className="space-y-2 text-[11px] text-[#AFDDE5] mb-5">
                        {COURSES.filter((c) => c.category === 'Short Courses').map((c) => (
                          <li key={c.id}>
                            <button onClick={() => { setSelectedCourse(c); setCoursesMenuOpen(false); }} className="text-left hover:text-white transition">
                              {c.title.split('|')[0]}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-[#024950] rounded-xl p-4 flex flex-col justify-between border border-[#AFDDE5]/15">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#0FA4AF] mb-2">Master's Course (1)</p>
                        <button
                          onClick={() => { setSelectedCourse(COURSES.find((c) => c.category === "Master's Course")); setCoursesMenuOpen(false); }}
                          className="text-sm font-bold text-white hover:text-[#AFDDE5] transition text-left"
                        >
                          Master in Psychology (2 Years) →
                        </button>
                        <p className="text-[11px] text-[#AFDDE5]/80 mt-2">
                          EMI starting from ₹499/mo. Zero prior psychology degree needed.
                        </p>
                      </div>
                      <a href="#courses" onClick={() => setCoursesMenuOpen(false)} className="mt-4 py-2 rounded-lg bg-[#964734] text-white text-xs font-bold text-center hover:brightness-110 transition">
                        Explore All 18 Programs
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a href="#business-impact" className="hover:text-[#0FA4AF] transition">About Us</a>
            <a href="#directory" className="hover:text-[#0FA4AF] transition">Counselling</a>
            <a href="#certificates" className="hover:text-[#0FA4AF] transition">Certificates</a>
            <a href="#blogs" className="hover:text-[#0FA4AF] transition">Resources</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAiOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#003135] text-[#AFDDE5] border border-[#0FA4AF]/50 hover:bg-[#024950] text-xs font-bold transition"
            >
              <Bot className="w-3.5 h-3.5 text-[#0FA4AF]" /> AI Advisor
            </button>
            <button
              onClick={() => openEnroll('Contact Us — Free Counselling Call')}
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#964734] hover:bg-[#7d3929] text-white text-xs font-bold shadow-md transition"
            >
              Contact Us
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-[#003135] hover:bg-[#024950]/10"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#003135] text-[#AFDDE5] px-5 py-4 space-y-3 overflow-hidden"
            >
              <a href="#top" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-semibold">Home</a>
              <a href="#courses" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-semibold">All 18 Courses</a>
              <a href="#certificates" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-semibold">Official Certificates</a>
              <a href="#directory" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-semibold">Counselling & Faculty</a>
              <a href="#assessment" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-semibold">Eligibility Test</a>
              <a href="#enrollSection" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-semibold">Enroll Now</a>
              <button onClick={() => { setMobileMenuOpen(false); setAiOpen(true); }} className="w-full py-2.5 rounded-xl bg-[#0FA4AF] text-[#003135] font-bold text-sm">
                Open AI Advisor
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 3. EXECUTIVE ASYMMETRICAL HERO WITH 3D BUSINESS DASHBOARD STACK */}
      <section id="top" className="relative bg-gradient-to-br from-[#003135] via-[#024950] to-[#003135] text-white pt-14 pb-24 lg:pt-20 lg:pb-28 px-4 sm:px-6 overflow-hidden">
        {/* Moving ambient orbs */}
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -25, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -right-24 w-[480px] h-[480px] bg-[#0FA4AF]/20 rounded-full blur-[130px] pointer-events-none"
        />
        <motion.div
          animate={{ x: [0, -25, 0], y: [0, 20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 -left-24 w-[400px] h-[400px] bg-[#964734]/20 rounded-full blur-[130px] pointer-events-none"
        />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-xl border border-[#AFDDE5]/25 text-xs font-semibold text-[#AFDDE5] mb-6">
              <Star className="w-3.5 h-3.5 fill-[#0FA4AF] text-[#0FA4AF]" />
              4.9/5 Rated · 5,240+ Active Learners · 98% Satisfaction
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.6rem] leading-[1.03] text-white mb-5">
              Become a <span className="italic text-[#AFDDE5]">Certified Counsellor</span> & Build a Meaningful Career
            </h1>

            <p className="text-base sm:text-lg text-[#AFDDE5]/90 max-w-xl leading-relaxed mb-7">
              Learn practical psychology, counselling skills, and real-life case handling — <span className="text-white font-semibold underline decoration-[#0FA4AF]">even if you're a beginner.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 mb-8">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openEnroll('Enroll Now — 29 Aug 2026 Cohort')}
                className="px-7 py-4 rounded-xl bg-[#964734] hover:bg-[#7d3929] text-white font-bold text-sm sm:text-base shadow-xl shadow-[#964734]/30 transition flex items-center justify-center gap-2"
              >
                Enroll Now <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setDemoModalOpen(true)}
                className="px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-[#AFDDE5]/25 text-white font-semibold text-sm sm:text-base transition flex items-center justify-center gap-2.5"
              >
                <span className="w-7 h-7 rounded-full bg-[#0FA4AF]/30 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                </span>
                Watch Free Demo Class
              </motion.button>
            </div>

            <div className="flex items-center gap-3">
              <img src="https://nurospark.com/assets/img/images/ios.png" alt="iOS App" className="h-9 w-auto rounded-lg border border-white/15" />
              <img src="https://nurospark.com/assets/img/images/android.png" alt="Android App" className="h-9 w-auto rounded-lg border border-white/15" />
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Business Dashboard Stack */}
          <motion.div style={{ y: heroParallax }} className="lg:col-span-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Live Learner Growth Mini-Chart (Warm Beige Card) */}
              <TiltCard className="rounded-3xl bg-[#F5EFE6] border border-[#D8CBB8] p-5 shadow-2xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5C5349]">Learner Growth</span>
                  <TrendingUp className="w-4 h-4 text-[#0FA4AF]" />
                </div>
                <p className="text-3xl font-extrabold text-[#1A1614] mb-1"><Counter target={5240} suffix="+" /></p>
                <p className="text-[11px] text-[#003135] font-semibold mb-4">Active across 15+ Countries</p>
                <div className="flex items-end gap-1.5 h-16">
                  {[35, 48, 42, 65, 58, 82, 95].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 0.2 + i * 0.08, duration: 0.6 }}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-[#003135] to-[#0FA4AF]"
                    />
                  ))}
                </div>
              </TiltCard>

              {/* Verified Certificate 3D Preview (Warm Beige Card) */}
              <TiltCard
                onClick={() => setLightboxCert(CERTIFICATES[0])}
                className="cursor-pointer rounded-3xl bg-[#F5EFE6] border border-[#D8CBB8] p-3 shadow-2xl flex flex-col justify-between group"
              >
                <img
                  src={CERTIFICATES[0].url}
                  alt="Official NuroSpark Certificate"
                  className="w-full h-32 object-cover rounded-2xl border border-[#D8CBB8] group-hover:scale-[1.02] transition"
                />
                <div className="pt-3 px-1 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#1A1614]">Verified Credential</p>
                    <p className="text-[10px] text-[#5C5349]">Click to inspect</p>
                  </div>
                  <Award className="w-5 h-5 text-[#964734]" />
                </div>
              </TiltCard>
            </div>

            {/* Interactive EMI Calculator (Warm Beige Card) */}
            <div className="rounded-3xl bg-[#F5EFE6] border border-[#D8CBB8] p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#003135] text-[#0FA4AF] flex items-center justify-center">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1A1614]">Easy EMI Calculator</p>
                    <p className="text-xs text-[#5C5349]">No-cost EMI available on select plans</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-extrabold text-[#964734]">₹{emiAmount}</span>
                  <span className="text-xs text-[#5C5349]">/mo</span>
                </div>
              </div>
              <input
                type="range"
                min={6}
                max={24}
                step={3}
                value={emiMonths}
                onChange={(e) => setEmiMonths(Number(e.target.value))}
                className="w-full accent-[#0FA4AF] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#5C5349] mt-1">
                <span>6 Months</span>
                <span className="text-[#1A1614] font-bold">{emiMonths} Months Tenure</span>
                <span>24 Months</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. BUSINESS IMPACT & COMPARISON BENTO GRID */}
      <section id="business-impact" className="relative py-20 px-4 sm:px-6 bg-[#003135] text-white border-b border-[#0FA4AF]/20 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[420px] h-[420px] bg-[#0FA4AF]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Animated Stat Counters */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {[
              { label: 'Learners Empowered', value: 5000, suffix: '+' },
              { label: 'Countries Reached', value: 15, suffix: '+' },
              { label: 'Satisfaction Rate', value: 98, suffix: '%' },
              { label: 'Practical Training', value: 100, suffix: '%' }
            ].map((stat) => (
              <div key={stat.label} className="rounded-3xl bg-[#F5EFE6] border border-[#D8CBB8] p-6 text-center hover:border-[#0FA4AF] hover:-translate-y-1 transition shadow-xl">
                <p className="font-display text-4xl sm:text-5xl text-[#1A1614] font-bold">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs font-bold text-[#003135] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Interactive Comparison Toggle */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0FA4AF]">Data Storytelling</span>
              <h2 className="font-display text-4xl sm:text-5xl text-white mt-1">Why NuroSpark Outperforms Traditional Study</h2>
            </div>
            <div className="inline-flex p-1.5 rounded-full bg-[#024950]/80 border border-[#0FA4AF]/25">
              <button
                onClick={() => setCompareMode('solution')}
                className={`px-5 py-2 rounded-full text-xs font-bold transition ${compareMode === 'solution' ? 'bg-[#0FA4AF] text-[#003135]' : 'text-[#AFDDE5]'}`}
              >
                The 6-Pillar Solution
              </button>
              <button
                onClick={() => setCompareMode('gap')}
                className={`px-5 py-2 rounded-full text-xs font-bold transition ${compareMode === 'gap' ? 'bg-[#964734] text-white' : 'text-[#AFDDE5]'}`}
              >
                Why People Feel Stuck
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {compareMode === 'solution' ? (
              <motion.div
                key="solution"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="grid md:grid-cols-3 gap-6"
              >
                {[
                  { title: 'Practical Learning', desc: 'Not just theory — every lesson is grounded in real-world application and case studies you can immediately apply.' },
                  { title: 'Real-Life Case Discussions', desc: 'Analyze genuine scenarios and learn how to handle complex emotional situations with confidence and empathy.' },
                  { title: 'Live Interactive Classes', desc: 'Engage directly with expert instructors in live sessions — ask questions, practice skills, and grow in real time.' },
                  { title: 'Internship & Practice', desc: 'Get hands-on experience through curated internship programs that build your professional portfolio.' },
                  { title: 'Indian Context-Based Learning', desc: 'Curriculum designed around Indian cultural dynamics — because psychology is deeply tied to context and culture.' },
                  { title: 'Skills + Real-World Application', desc: 'Our focus is never just a certificate — it is on making you a genuinely capable, confident counsellor.' }
                ].map((item) => (
                  <TiltCard key={item.title} className="rounded-3xl bg-[#F5EFE6] border border-[#D8CBB8] p-6 hover:border-[#0FA4AF] transition shadow-xl">
                    <div className="w-10 h-10 rounded-xl bg-[#003135] text-[#0FA4AF] flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-[#1A1614] mb-2">{item.title}</h3>
                    <p className="text-sm text-[#4A423A] leading-relaxed">{item.desc}</p>
                  </TiltCard>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="gap"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="grid md:grid-cols-3 gap-6"
              >
                {[
                  { title: 'Stress & Anxiety Are Increasing', desc: 'People struggle every day but do not know how to manage their emotions or where to turn for help.' },
                  { title: 'No Practical Psychology Education', desc: 'Colleges teach outdated theory, not real-life counselling skills that actually help people.' },
                  { title: 'Desire to Help, But No Direction', desc: 'Many people want to make a difference but lack the skills, confidence, and structured guidance.' }
                ].map((item) => (
                  <div key={item.title} className="rounded-3xl bg-[#F5EFE6] border-2 border-[#964734]/40 p-6 shadow-xl">
                    <h3 className="font-bold text-[#964734] mb-2">{item.title}</h3>
                    <p className="text-sm text-[#4A423A] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 5. INTERACTIVE COURSE CATALOG (ALL 18 REAL COURSES) */}
      <section id="courses" className="relative py-20 px-4 sm:px-6 bg-gradient-to-b from-[#024950] via-[#003135] to-[#003135] text-white border-b border-[#0FA4AF]/20 overflow-hidden">
        <div className="absolute -left-20 top-1/3 w-[380px] h-[380px] bg-[#0FA4AF]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0FA4AF]">Accredited Learning OS</span>
              <h2 className="font-display text-4xl sm:text-5xl text-white mt-1">Explore All 18 Psychology Courses</h2>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#AFDDE5]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search CBT, Child, Diploma..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#003135]/90 border border-[#0FA4AF]/30 text-sm text-white placeholder:text-[#AFDDE5]/60 focus:outline-none focus:ring-2 focus:ring-[#0FA4AF]/50"
              />
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-9">
            <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#024950]/80 border border-[#0FA4AF]/25 w-fit shadow-lg">
              {CATEGORIES.map((cat) => {
                const count = cat === 'All' ? COURSES.length : COURSES.filter((c) => c.category === cat).length;
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative px-4 py-2 rounded-xl text-xs font-bold transition ${active ? 'text-[#003135]' : 'text-[#AFDDE5] hover:text-white'}`}
                  >
                    {active && (
                      <motion.div
                        layoutId="nuroActiveTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#0FA4AF] rounded-xl"
                      />
                    )}
                    <span className="relative z-10">{cat} ({count})</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-[#0FA4AF]" />
              {GOALS.map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGoal(g)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                    selectedGoal === g ? 'bg-[#964734] text-white border-[#964734]' : 'bg-[#024950]/60 text-[#AFDDE5] border-[#0FA4AF]/25 hover:border-[#0FA4AF]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <TiltCard
                key={course.id}
                onClick={() => setSelectedCourse(course)}
                className="group cursor-pointer rounded-3xl bg-[#F5EFE6] border border-[#D8CBB8] hover:border-[#0FA4AF] p-6 shadow-xl transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#003135] text-[#AFDDE5]">
                      {course.tag}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-[#5C5349]">
                      <Clock className="w-3.5 h-3.5 text-[#0FA4AF]" /> {course.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-[#1A1614] group-hover:text-[#003135] transition leading-snug mb-2">
                    {course.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A423A] leading-relaxed mb-6">{course.summary}</p>
                </div>

                <div className="pt-4 border-t border-[#D8CBB8] flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-medium text-[#6B6155]">{course.level}</p>
                    <p className="text-sm font-extrabold text-[#964734]">EMI {course.emi}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#003135] group-hover:text-[#964734] group-hover:translate-x-1 transition">
                    Syllabus <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ALL 6 OFFICIAL CERTIFICATES & LEGAL DOCS GALLERY */}
      <section id="certificates" className="relative py-20 px-4 sm:px-6 bg-[#003135] text-white border-b border-[#0FA4AF]/20 overflow-hidden">
        <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-[#964734]/15 rounded-full blur-[130px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#0FA4AF] mb-2">
              <ShieldCheck className="w-4 h-4" /> Official Credentials & Compliance
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white">Recognized Certificates & Incorporation Docs</h2>
            <p className="text-sm text-[#AFDDE5]/80 mt-2">Click any credential to inspect full resolution in our Lightbox Viewer.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTIFICATES.map((cert) => (
              <TiltCard
                key={cert.id}
                onClick={() => setLightboxCert(cert)}
                className="group cursor-pointer rounded-3xl bg-[#F5EFE6] border border-[#D8CBB8] hover:border-[#0FA4AF] overflow-hidden shadow-xl transition"
              >
                <div className="relative h-56 bg-[#EDE3D5] p-3">
                  <img src={cert.url} alt={cert.title} className="w-full h-full object-contain rounded-xl group-hover:scale-105 transition duration-300" />
                  <div className="absolute inset-0 bg-[#003135]/0 group-hover:bg-[#003135]/50 transition flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0FA4AF] text-[#003135] text-xs font-bold shadow-lg">
                      <ZoomIn className="w-4 h-4" /> Inspect Document
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#1A1614] text-sm mb-1">{cert.title}</h3>
                  <p className="text-xs text-[#5C5349]">{cert.subtitle}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INFINITE MARQUEES: 11 ACCREDITATIONS & 9 ALUMNI WORKPLACES */}
      <section className="py-14 bg-[#024950] border-b border-[#0FA4AF]/20 overflow-hidden">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#AFDDE5] mb-6">Accreditations & Recognitions</p>
        <div className="animate-marquee mb-10">
          {[...ACCREDITATION_LOGOS, ...ACCREDITATION_LOGOS].map((url, idx) => (
            <div key={idx} className="mx-4 h-14 px-4 rounded-xl bg-[#003135]/80 border border-[#0FA4AF]/20 flex items-center justify-center shrink-0">
              <img src={url} alt="Accreditation" className="h-9 w-auto object-contain brightness-95 hover:brightness-110 transition" />
            </div>
          ))}
        </div>

        <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#AFDDE5] mb-6">Where Our Alumni Work</p>
        <div className="animate-marquee-reverse">
          {[...ALUMNI_LOGOS, ...ALUMNI_LOGOS].map((url, idx) => (
            <div key={idx} className="mx-4 h-12 px-4 rounded-xl bg-[#003135]/80 border border-[#0FA4AF]/20 flex items-center justify-center shrink-0">
              <img src={url} alt="Alumni Company" className="h-8 w-auto object-contain brightness-95 hover:brightness-110 transition" />
            </div>
          ))}
        </div>
      </section>

      {/* 8. 60-SECOND INTERACTIVE CAREER QUIZ + 3 OFFICIAL ASSESSMENTS */}
      <section id="assessment" className="relative py-20 px-4 sm:px-6 bg-[#003135] text-white border-b border-[#0FA4AF]/20 overflow-hidden">
        <div className="absolute left-1/3 top-0 w-[440px] h-[440px] bg-[#0FA4AF]/10 rounded-full blur-[130px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="rounded-[2rem] bg-[#024950]/80 backdrop-blur-xl text-white p-7 sm:p-12 shadow-2xl border border-[#0FA4AF]/25">
            <div className="text-center mb-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0FA4AF]/20 text-[#AFDDE5] text-xs font-bold uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Interactive Eligibility Test
              </span>
              <h2 className="font-display text-3xl sm:text-5xl text-white">Discover Your Psychology Career Potential</h2>
            </div>

            {!quizResult ? (
              <div>
                <div className="flex justify-between text-xs text-[#AFDDE5] mb-2">
                  <span>Question {quizStep + 1} of {QUIZ_QUESTIONS.length}</span>
                  <span>{Math.round(((quizStep + 1) / QUIZ_QUESTIONS.length) * 100)}%</span>
                </div>
                <div className="w-full h-2 bg-[#003135] rounded-full overflow-hidden mb-7">
                  <motion.div className="h-full bg-[#0FA4AF]" initial={{ width: 0 }} animate={{ width: `${((quizStep + 1) / QUIZ_QUESTIONS.length) * 100}%` }} />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-5">{QUIZ_QUESTIONS[quizStep].question}</h3>
                <div className="space-y-3">
                  {QUIZ_QUESTIONS[quizStep].options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuizSelect(opt.track)}
                      className="w-full text-left p-4 rounded-2xl bg-[#003135]/80 hover:bg-[#0FA4AF]/25 border border-[#0FA4AF]/25 transition flex items-center justify-between"
                    >
                      <span className="text-sm sm:text-base">{opt.text}</span>
                      <ChevronRight className="w-4 h-4 text-[#0FA4AF]" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center bg-[#003135]/80 rounded-2xl p-8 border border-[#0FA4AF]/30">
                <span className="inline-block px-3 py-1 rounded-full bg-[#0FA4AF] text-[#003135] text-xs font-bold uppercase mb-3">Personalized Match</span>
                <h3 className="font-display text-3xl sm:text-4xl mb-2">{quizResult.title}</h3>
                <p className="text-sm text-[#AFDDE5] max-w-lg mx-auto mb-5">{quizResult.description}</p>
                <p className="text-sm font-bold text-white mb-6">Recommended: <span className="text-[#AFDDE5] underline">{quizResult.recommendedCourse}</span></p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button onClick={() => openEnroll(`Full Report: ${quizResult.title}`)} className="px-6 py-3 rounded-xl bg-[#964734] text-white font-bold text-sm">Unlock Full Report</button>
                  <button onClick={() => { setQuizStep(0); setQuizAnswers([]); setQuizResult(null); }} className="px-6 py-3 rounded-xl border border-[#0FA4AF]/40 text-[#AFDDE5] text-sm font-semibold">Retake Test</button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div id="assessments" className="max-w-7xl mx-auto mt-16 grid md:grid-cols-3 gap-6 relative z-10">
          {ASSESSMENTS.map((a) => (
            <div key={a.title} className="rounded-3xl bg-[#F5EFE6] border border-[#D8CBB8] hover:border-[#0FA4AF] transition overflow-hidden flex flex-col shadow-xl">
              <img src={a.img} alt={a.title} className="h-44 w-full object-cover" />
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h4 className="font-bold text-[#1A1614] mb-2">{a.title}</h4>
                  <p className="text-xs text-[#4A423A] mb-4">{a.desc}</p>
                </div>
                <a href={a.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#964734] hover:underline">
                  Start Assessment <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. DUAL-MODE FACULTY & COUNSELLORS DIRECTORY */}
      <section id="directory" className="relative py-20 px-4 sm:px-6 bg-gradient-to-b from-[#024950] to-[#003135] text-white border-b border-[#0FA4AF]/20 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0FA4AF]">Real Practitioners</span>
              <h2 className="font-display text-4xl sm:text-5xl text-white mt-1">Meet Our Faculty & Counsellors</h2>
            </div>
            <div className="inline-flex p-1.5 rounded-full bg-[#003135]/90 border border-[#0FA4AF]/25 w-fit">
              <button onClick={() => setDirectoryMode('counsellor')} className={`px-5 py-2 rounded-full text-xs font-bold transition ${directoryMode === 'counsellor' ? 'bg-[#0FA4AF] text-[#003135]' : 'text-[#AFDDE5]'}`}>
                1-on-1 Licensed Counsellors
              </button>
              <button onClick={() => setDirectoryMode('faculty')} className={`px-5 py-2 rounded-full text-xs font-bold transition ${directoryMode === 'faculty' ? 'bg-[#0FA4AF] text-[#003135]' : 'text-[#AFDDE5]'}`}>
                Teaching Faculty
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedPeople.map((person) => (
              <TiltCard key={person.id} className="rounded-3xl bg-[#F5EFE6] border border-[#D8CBB8] hover:border-[#0FA4AF] p-6 flex flex-col justify-between shadow-xl transition">
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <img src={person.img} alt={person.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-[#0FA4AF]/60" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                    <div>
                      <h3 className="font-bold text-[#1A1614]">{person.name}</h3>
                      <p className="text-xs text-[#964734] font-semibold">{person.role}</p>
                      <span className="text-[11px] font-bold text-[#003135]">{person.experience}</span>
                    </div>
                  </div>
                  <p className="text-xs text-[#4A423A] leading-relaxed mb-4">{person.bio}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {person.languages.map((l) => (
                      <span key={l} className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#003135] text-[#AFDDE5]">{l}</span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {person.specializations.map((sp) => (
                      <span key={sp} className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-[#EDE3D5] border border-[#D8CBB8] text-[#1A1614]">{sp}</span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-[#D8CBB8] flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#1A1614]">{person.fee}</span>
                  <button onClick={() => { setBookingPerson(person); setBookingConfirmed(false); }} className="px-4 py-2 rounded-xl bg-[#964734] hover:bg-[#7d3929] text-white text-xs font-bold flex items-center gap-1.5 shadow-md">
                    <Calendar className="w-3.5 h-3.5" /> Book Session
                  </button>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS, BLOGS & SEARCHABLE FAQ */}
      <section id="blogs" className="relative py-20 px-4 sm:px-6 bg-[#003135] text-white border-b border-[#0FA4AF]/20 overflow-hidden">
        <div className="absolute right-10 top-1/4 w-[360px] h-[360px] bg-[#0FA4AF]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0FA4AF]">Verified Learners</span>
            <h2 className="font-display text-4xl sm:text-5xl text-white mt-1">What Our Students Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-3xl bg-[#F5EFE6] border border-[#D8CBB8] p-6 flex flex-col justify-between shadow-xl">
                <p className="text-sm text-[#1A1614] italic leading-relaxed mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-[#D8CBB8]">
                  <img src={t.img} alt={t.name} className="w-11 h-11 rounded-full object-cover border-2 border-[#0FA4AF]" />
                  <div>
                    <p className="text-sm font-bold text-[#1A1614]">{t.name}</p>
                    <p className="text-xs text-[#964734] font-semibold">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mb-20">
            <h2 className="font-display text-4xl text-white mb-8">Latest Insights & Updates</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {BLOGS.map((b) => (
                <a key={b.title} href={b.link} target="_blank" rel="noreferrer" className="group rounded-3xl bg-[#F5EFE6] border border-[#D8CBB8] overflow-hidden hover:border-[#0FA4AF] transition shadow-xl">
                  <img src={b.img} alt={b.title} className="h-44 w-full object-cover group-hover:scale-105 transition duration-300" />
                  <div className="p-5">
                    <h3 className="font-bold text-[#1A1614] text-sm mb-2 group-hover:text-[#003135] transition">{b.title}</h3>
                    <span className="text-xs font-bold text-[#964734]">Read Article →</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div id="faq" className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-white text-center mb-6">Frequently Asked Questions</h2>
            <div className="relative mb-6">
              <Search className="w-4 h-4 text-[#5C5349] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search eligibility, certification, jobs..."
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F5EFE6] border border-[#D8CBB8] text-sm text-[#1A1614] placeholder:text-[#786D5F] focus:outline-none focus:ring-2 focus:ring-[#0FA4AF]/50"
              />
            </div>
            <div className="space-y-3">
              {filteredFaqs.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={idx} className="rounded-2xl bg-[#F5EFE6] border border-[#D8CBB8] overflow-hidden shadow-md">
                    <button onClick={() => setOpenFaq(open ? -1 : idx)} className="w-full px-5 py-4 text-left flex items-center justify-between font-bold text-sm text-[#1A1614]">
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-[#964734] transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {open && <p className="px-5 pb-4 text-sm text-[#4A423A]">{faq.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 11. INTEGRATED CONVERSION ENGINE (#enrollSection) */}
      <section id="enrollSection" className="py-20 px-4 sm:px-6 bg-gradient-to-br from-[#024950] to-[#003135] text-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#964734] text-white text-[11px] font-bold uppercase tracking-wider mb-4">
              Next Batch: 29 August 2026
            </span>
            <h2 className="font-display text-4xl sm:text-5xl mb-4">Start Your Journey Today</h2>
            <p className="text-sm text-[#AFDDE5] mb-6 leading-relaxed">
              Join thousands of learners transforming lives. Get your personalised course details, fee structure, and Easy EMI starting from ₹499/month.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="https://pages.razorpay.com/pl_PuTrb2BdrubPvv/view" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-xl bg-[#0FA4AF] text-[#003135] font-bold text-sm inline-flex items-center gap-2 hover:brightness-110 transition">
                Pay Fee (Razorpay) <ExternalLink className="w-4 h-4" />
              </a>
              <a href="https://wa.me/919220391856" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-xl border border-[#AFDDE5]/35 text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-white/10 transition">
                <MessageCircle className="w-4 h-4 text-[#0FA4AF]" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-[#F5EFE6] border border-[#D8CBB8] text-[#1A1614] p-7 shadow-2xl">
            <h3 className="font-display text-3xl mb-1 text-[#1A1614]">Enroll Now</h3>
            <p className="text-xs text-[#5C5349] mb-5">Fill this form to get your free counselling call & syllabus.</p>
            <form onSubmit={(e) => { e.preventDefault(); showToast('Thank you! Our counsellor will contact you on WhatsApp shortly.'); }} className="space-y-3">
              <input required type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl bg-white border border-[#D8CBB8] text-sm text-[#1A1614] placeholder:text-[#786D5F] focus:outline-none focus:border-[#0FA4AF]" />
              <input required type="tel" placeholder="WhatsApp Number" className="w-full px-4 py-3 rounded-xl bg-white border border-[#D8CBB8] text-sm text-[#1A1614] placeholder:text-[#786D5F] focus:outline-none focus:border-[#0FA4AF]" />
              <input required type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl bg-white border border-[#D8CBB8] text-sm text-[#1A1614] placeholder:text-[#786D5F] focus:outline-none focus:border-[#0FA4AF]" />
              <button type="submit" className="w-full py-3.5 rounded-xl bg-[#964734] hover:bg-[#7d3929] text-white font-bold text-sm shadow-lg transition">
                Reserve My Seat Now
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 12. DEEP ABYSSAL TEAL FOOTER */}
      <footer className="bg-[#003135] text-[#AFDDE5] pt-16 pb-24 lg:pb-12 px-4 sm:px-6 border-t border-[#AFDDE5]/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#AFDDE5]/15 text-sm">
            <div>
              <h3 className="font-display text-3xl text-white mb-3">NuroSpark</h3>
              <p className="text-xs leading-relaxed text-[#AFDDE5]/80 mb-4">
                Practical psychology education, accredited counselling training, and 1-on-1 mental wellness support rooted in the Indian context.
              </p>
              <div className="flex items-center gap-3">
                <a href="https://nurospark.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#024950] text-[#AFDDE5] hover:text-white transition" aria-label="Facebook">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="https://nurospark.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#024950] text-[#AFDDE5] hover:text-white transition" aria-label="Instagram">
                  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a href="https://nurospark.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#024950] text-[#AFDDE5] hover:text-white transition" aria-label="YouTube">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#024950"/></svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#0FA4AF] mb-4">Website Info</h4>
              <ul className="space-y-2.5 text-xs">
                <li><a href="#top" className="hover:text-white transition">Home</a></li>
                <li><a href="#courses" className="hover:text-white transition">All 18 Courses</a></li>
                <li><a href="#directory" className="hover:text-white transition">1-on-1 Counselling</a></li>
                <li><a href="#certificates" className="hover:text-white transition">Official Certificates</a></li>
                <li><a href="#assessment" className="hover:text-white transition">Eligibility Test</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#0FA4AF] mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-xs">
                <li><a href="https://nurospark.com/privacy-and-policy" target="_blank" rel="noreferrer" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="https://nurospark.com/refund-policy" target="_blank" rel="noreferrer" className="hover:text-white transition">Refund Policy</a></li>
                <li><a href="https://nurospark.com/terms-and-conditions" target="_blank" rel="noreferrer" className="hover:text-white transition">Terms & Conditions</a></li>
                <li><a href="https://nurospark.com/disclaimer" target="_blank" rel="noreferrer" className="hover:text-white transition">Disclaimer</a></li>
                <li><a href="https://pages.razorpay.com/pl_PuTrb2BdrubPvv/view" target="_blank" rel="noreferrer" className="text-[#0FA4AF] font-bold hover:underline">Pay Fee (Razorpay)</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#0FA4AF] mb-4">Get In Touch</h4>
              <ul className="space-y-3 text-xs">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#0FA4AF] shrink-0 mt-0.5" />
                  <span>GSN Infratech, D-80, Sector-2, Noida 201301</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#0FA4AF] shrink-0" />
                  <a href="tel:+919220391856" className="hover:text-white transition">+91 9220391856</a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#0FA4AF] shrink-0" />
                  <a href="mailto:wecare@nurospark.com" className="hover:text-white transition">wecare@nurospark.com</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#AFDDE5]/70">
            <p>© 2026 Neurospark Counselling Services Private Limited. All Rights Reserved.</p>
            <p>CIN: U85499UP2024PTC213800</p>
          </div>
        </div>
      </footer>

      {/* 13. FLOATING GEMINI-POWERED AI INQUIRY AGENT (BEIGE CHAT + COMPLETE ROBOT AVATAR) */}
      <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end">
        <AnimatePresence>
          {aiOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.94 }}
              className="mb-3 w-[calc(100vw-2rem)] sm:w-96 rounded-3xl bg-[#F5EFE6] border border-[#D8CBB8] shadow-2xl overflow-hidden flex flex-col max-h-[540px]"
            >
              {/* Beige Chat Header */}
              <div className="px-4 py-3.5 bg-[#EDE3D5] border-b border-[#D8CBB8] flex items-center justify-between text-[#1A1614]">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <RobotAvatar size={38} animate={true} />
                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#0FA4AF] border-2 border-[#EDE3D5]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-none text-[#1A1614]">NuroSpark AI Assistant</p>
                    <p className="text-[10px] text-[#003135] font-medium flex items-center gap-1 mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0FA4AF] animate-pulse" /> Online • Powered by Gemini
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setAiOpen(false)}
                  className="p-1.5 rounded-full text-[#1A1614] hover:bg-[#D8CBB8]/60 transition"
                  aria-label="Close AI Chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Warm Beige Message Thread */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F5EFE6]">
                {aiMessages.map((m, i) => (
                  <div key={i} className={`flex items-end gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {m.role !== 'user' && (
                      <RobotAvatar size={28} animate={false} className="mb-0.5" />
                    )}
                    <div
                      className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                        m.role === 'user'
                          ? 'bg-[#964734] text-white rounded-br-sm'
                          : 'bg-[#FFFFFF] text-[#1A1614] border border-[#D8CBB8] rounded-bl-sm'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
                {aiLoading && (
                  <div className="flex items-center gap-2 text-[11px] text-[#003135] italic px-1">
                    <RobotAvatar size={24} animate={true} />
                    <span>Thinking...</span>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Warm Beige Quick-Prompt Chips */}
              <div className="px-3 py-2 bg-[#EDE3D5]/70 flex gap-1.5 overflow-x-auto border-t border-[#D8CBB8]">
                {['Which course is best for beginners?', 'Fee & EMI options?', 'Career scope after Diploma?', 'Book 1-on-1 counselling'].map((q) => (
                  <button
                    key={q}
                    onClick={() => sendAiMessage(q)}
                    className="shrink-0 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#FAF6F0] text-[#1A1614] border border-[#D8CBB8] hover:bg-[#003135] hover:text-white transition"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Warm Beige Input Bar */}
              <form onSubmit={(e) => { e.preventDefault(); sendAiMessage(); }} className="p-3 bg-[#EDE3D5] border-t border-[#D8CBB8] flex gap-2">
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="Ask about courses, fees, EMI..."
                  className="flex-1 px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-[#D8CBB8] text-xs text-[#1A1614] placeholder:text-[#786D5F] focus:outline-none focus:border-[#0FA4AF]"
                />
                <button type="submit" disabled={aiLoading} className="p-2.5 rounded-xl bg-[#964734] text-white hover:brightness-110 transition">
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Complete Robot Avatar Floating Launcher Button */}
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setAiOpen(!aiOpen)}
          className="relative flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-[#F5EFE6] hover:bg-[#EDE3D5] text-[#1A1614] border-2 border-[#D8CBB8] shadow-2xl transition"
          aria-label="Open NuroSpark AI Assistant"
        >
          <span className="relative flex items-center justify-center">
            <RobotAvatar size={42} animate={true} />
            <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-[#0FA4AF] border-2 border-[#F5EFE6] animate-pulse" />
          </span>
          <div className="hidden sm:flex flex-col items-start text-left leading-tight">
            <span className="text-xs font-extrabold text-[#1A1614]">Ask AI Advisor</span>
            <span className="text-[10px] font-semibold text-[#003135]">Online now</span>
          </div>
        </motion.button>
      </div>

      {/* MOBILE STICKY ACTION BAR */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#003135]/95 backdrop-blur-xl border-t border-[#AFDDE5]/20 p-2.5 grid grid-cols-2 gap-2">
        <button onClick={() => openEnroll('Free Counselling Call')} className="py-2.5 rounded-xl bg-[#964734] text-white text-xs font-bold flex items-center justify-center gap-1.5">
          <Phone className="w-3.5 h-3.5" /> Free Call
        </button>
        <a href="https://wa.me/919220391856" target="_blank" rel="noreferrer" className="py-2.5 rounded-xl bg-[#0FA4AF] text-[#003135] text-xs font-bold flex items-center justify-center gap-1.5">
          <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Us
        </a>
      </div>

      {/* CERTIFICATE LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div onClick={() => setLightboxCert(null)} className="fixed inset-0 bg-[#003135]/85 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} className="relative z-10 max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-bold text-[#003135]">{lightboxCert.title}</h4>
                  <p className="text-xs text-[#024950]">{lightboxCert.subtitle}</p>
                </div>
                <button onClick={() => setLightboxCert(null)} className="p-2 rounded-full hover:bg-slate-100"><X className="w-5 h-5" /></button>
              </div>
              <img src={lightboxCert.url} alt={lightboxCert.title} className="w-full max-h-[70vh] object-contain rounded-xl bg-[#F2F9FA]" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* COURSE SYLLABUS SLIDE-OVER DRAWER */}
      <AnimatePresence>
        {selectedCourse && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div onClick={() => setSelectedCourse(null)} className="fixed inset-0 bg-[#003135]/60 backdrop-blur-sm" />
            <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="relative z-10 w-full max-w-lg bg-white h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#AFDDE5]/50 text-[#003135]">{selectedCourse.category}</span>
                  <button onClick={() => setSelectedCourse(null)} className="p-2 rounded-full hover:bg-slate-100"><X className="w-5 h-5" /></button>
                </div>
                <h3 className="font-display text-3xl text-[#003135] mb-3">{selectedCourse.title}</h3>
                <p className="text-sm text-slate-600 mb-6">{selectedCourse.summary}</p>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="rounded-xl bg-[#F2F9FA] p-3 text-center"><p className="text-[10px] text-slate-500">Duration</p><p className="text-sm font-bold text-[#003135]">{selectedCourse.duration}</p></div>
                  <div className="rounded-xl bg-[#F2F9FA] p-3 text-center"><p className="text-[10px] text-slate-500">Easy EMI</p><p className="text-sm font-bold text-[#964734]">{selectedCourse.emi}</p></div>
                  <div className="rounded-xl bg-[#F2F9FA] p-3 text-center"><p className="text-[10px] text-slate-500">Full Fee</p><p className="text-sm font-bold text-[#024950]">{selectedCourse.fullFee}</p></div>
                </div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#003135] mb-3">Module Breakdown</h4>
                <ul className="space-y-2 mb-6">
                  {selectedCourse.modules.map((m, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#003135] bg-[#F2F9FA] p-3 rounded-xl">
                      <span className="w-5 h-5 rounded-full bg-[#024950] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-xl bg-[#AFDDE5]/30 border border-[#0FA4AF]/30 p-4 mb-6">
                  <p className="text-[10px] font-bold uppercase text-[#024950]">Internship & Practicum</p>
                  <p className="text-xs text-[#003135] mt-1">{selectedCourse.internship}</p>
                </div>
              </div>
              <button onClick={() => { const t = selectedCourse.title; setSelectedCourse(null); openEnroll(t); }} className="w-full py-4 rounded-xl bg-[#964734] hover:bg-[#7d3929] text-white font-bold text-sm">
                1-Click Enroll / Request Syllabus
              </button>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* SESSION BOOKING DRAWER */}
      <AnimatePresence>
        {bookingPerson && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div onClick={() => setBookingPerson(null)} className="fixed inset-0 bg-[#003135]/60 backdrop-blur-sm" />
            <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="relative z-10 w-full max-w-md bg-white h-full p-7 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-[#0FA4AF]">Book 1-on-1 Session</span>
                <button onClick={() => setBookingPerson(null)} className="p-2 rounded-full hover:bg-slate-100"><X className="w-5 h-5" /></button>
              </div>
              {!bookingConfirmed ? (
                <div>
                  <h3 className="font-display text-3xl text-[#003135]">{bookingPerson.name}</h3>
                  <p className="text-xs text-[#964734] font-bold mb-6">{bookingPerson.fee}</p>
                  <p className="text-xs font-bold text-[#003135] mb-2">Choose Date</p>
                  <div className="grid grid-cols-3 gap-2 mb-5">
                    {['Today', 'Tomorrow', 'Weekend'].map((d) => (
                      <button key={d} onClick={() => setBookingDate(d)} className={`py-2.5 rounded-xl text-xs font-bold border ${bookingDate === d ? 'bg-[#003135] text-white' : 'border-[#024950]/15 text-[#003135]'}`}>{d}</button>
                    ))}
                  </div>
                  <p className="text-xs font-bold text-[#003135] mb-2">Choose Slot (IST)</p>
                  <div className="grid grid-cols-2 gap-2 mb-7">
                    {['11:00 AM', '02:30 PM', '05:00 PM', '07:30 PM'].map((s) => (
                      <button key={s} onClick={() => setBookingSlot(s)} className={`py-2.5 rounded-xl text-xs font-bold border ${bookingSlot === s ? 'bg-[#0FA4AF] text-white border-[#0FA4AF]' : 'border-[#024950]/15 text-[#003135]'}`}>{s}</button>
                    ))}
                  </div>
                  <button onClick={() => { setBookingConfirmed(true); showToast(`Slot requested with ${bookingPerson.name}`); }} className="w-full py-3.5 rounded-xl bg-[#964734] text-white font-bold text-sm">
                    Confirm Booking Request
                  </button>
                </div>
              ) : (
                <div className="text-center py-12">
                  <CheckCircle2 className="w-14 h-14 text-[#0FA4AF] mx-auto mb-3" />
                  <h4 className="font-display text-3xl text-[#003135] mb-2">Booking Confirmed</h4>
                  <p className="text-sm text-slate-600 mb-6">Meeting link for {bookingDate} at {bookingSlot} will be sent on WhatsApp.</p>
                  <button onClick={() => setBookingPerson(null)} className="px-6 py-2.5 rounded-xl bg-[#003135] text-white text-sm font-bold">Done</button>
                </div>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* DEMO MODAL */}
      <AnimatePresence>
        {demoModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div onClick={() => setDemoModalOpen(false)} className="fixed inset-0 bg-[#003135]/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} className="relative z-10 w-full max-w-2xl rounded-3xl bg-[#003135] text-white border border-[#AFDDE5]/25 overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#AFDDE5]/15">
                <span className="text-xs font-bold uppercase tracking-widest text-[#0FA4AF]">Free Demo Class</span>
                <button onClick={() => setDemoModalOpen(false)}><X className="w-5 h-5" /></button>
              </div>
              <div className="aspect-video flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#003135] to-[#024950]">
                <Play className="w-12 h-12 text-[#0FA4AF] mb-4" />
                <h4 className="font-display text-3xl mb-2">Practical Counselling Skills in Action</h4>
                <p className="text-sm text-[#AFDDE5] max-w-md mb-6">See how our faculty guides students through real Indian case studies.</p>
                <button onClick={() => { setDemoModalOpen(false); openEnroll('Free Demo Class Access'); }} className="px-6 py-3 rounded-xl bg-[#964734] text-white font-bold text-sm">
                  Unlock Full Recorded Session
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ENROLL MODAL */}
      <AnimatePresence>
        {enrollModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div onClick={() => setEnrollModalOpen(false)} className="fixed inset-0 bg-[#003135]/75 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} className="relative z-10 w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl">
              <button onClick={() => setEnrollModalOpen(false)} className="absolute right-5 top-5 p-1.5 rounded-full hover:bg-slate-100"><X className="w-5 h-5" /></button>
              {!enrollSubmitted ? (
                <form onSubmit={(e) => { e.preventDefault(); setEnrollSubmitted(true); showToast('Our counsellor will reach out on WhatsApp shortly.'); }}>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0FA4AF]">NuroSpark Admissions</span>
                  <h3 className="font-display text-3xl text-[#003135] mt-1 mb-1">{enrollCourseName}</h3>
                  <p className="text-xs text-slate-600 mb-5">Get your fee structure, EMI details, and free counselling call.</p>
                  <div className="space-y-3">
                    <input required type="text" placeholder="Full Name" value={enrollForm.name} onChange={(e) => setEnrollForm({ ...enrollForm, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-[#024950]/20 text-sm focus:outline-none focus:border-[#0FA4AF]" />
                    <input required type="tel" placeholder="WhatsApp / Phone Number" value={enrollForm.phone} onChange={(e) => setEnrollForm({ ...enrollForm, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-[#024950]/20 text-sm focus:outline-none focus:border-[#0FA4AF]" />
                    <input required type="email" placeholder="Email Address" value={enrollForm.email} onChange={(e) => setEnrollForm({ ...enrollForm, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-[#024950]/20 text-sm focus:outline-none focus:border-[#0FA4AF]" />
                  </div>
                  <button type="submit" className="w-full mt-5 py-3.5 rounded-xl bg-[#964734] text-white font-bold text-sm">
                    Request Free Counselling Call
                  </button>
                </form>
              ) : (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-12 h-12 text-[#0FA4AF] mx-auto mb-3" />
                  <h4 className="font-display text-3xl text-[#003135] mb-2">You're Enrolled!</h4>
                  <p className="text-sm text-slate-600 mb-5">Our counsellor will reach out on WhatsApp shortly.</p>
                  <button onClick={() => setEnrollModalOpen(false)} className="px-6 py-2.5 rounded-xl bg-[#003135] text-white text-sm font-bold">Done</button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#003135] text-white text-xs font-semibold shadow-xl border border-[#0FA4AF]">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}