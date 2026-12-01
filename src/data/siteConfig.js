export const siteConfig = {
  name: 'Harbour Health Collective', phone: '0491 570 156', phoneHref: 'tel:+61491570156',
  email: 'hello@harbourhealthcollective.example', area: 'Inner West Sydney',
  suburbs: ['Newtown', 'Balmain', 'Leichhardt', 'Marrickville', 'Rozelle', 'Annandale'],
  abn: '00 000 000 000', licence: 'SAMPLE',
  hours: ['Mon–Fri: 7:00 am – 7:00 pm', 'Sat: 8:00 am – 2:00 pm', 'After-hours support: call for options'],
  heroImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85',
  services: [
    { slug: 'general-practice', name: 'General practice', short: 'Thoughtful GP care for everyday health, prevention and ongoing support.', icon: 'Stethoscope', colour: 'blue', problems: ['Everyday health concerns', 'Preventive health checks', 'Ongoing care plans'], included: ['A calm, unrushed consultation', 'Clear next steps and referrals', 'Care that considers the whole person'] },
    { slug: 'dental-care', name: 'Dental care', short: 'Comfortable, practical dental care for check-ups, prevention and treatment.', icon: 'Smile', colour: 'orange', problems: ['Check-ups and cleans', 'Tooth pain and sensitivity', 'Restorative treatment plans'], included: ['Gentle, plain-English explanations', 'Prevention-focused advice', 'Options discussed before treatment'] },
    { slug: 'counselling', name: 'Counselling', short: 'A private, supportive space to talk through what’s happening and find a way forward.', icon: 'HeartHandshake', colour: 'red', problems: ['Stress and overwhelm', 'Anxiety and low mood', 'Life changes and relationships'], included: ['A confidential, respectful space', 'Evidence-informed approaches', 'Pace that works for you'] },
    { slug: 'physiotherapy', name: 'Physiotherapy', short: 'Move with more confidence through practical assessment, treatment and exercise.', icon: 'Accessibility', colour: 'cyan', problems: ['Back, neck and joint pain', 'Sports and workplace injuries', 'Strength and mobility goals'], included: ['Movement assessment', 'Hands-on and exercise options', 'A plan you can use at home'] },
    { slug: 'movement-studio', name: 'Movement studio', short: 'Small-group Pilates, mobility and strength sessions for real bodies and busy lives.', icon: 'PersonStanding', colour: 'sky', problems: ['Beginner movement sessions', 'Pilates and mobility', 'Strength and conditioning'], included: ['Small, supportive groups', 'Modifications for your level', 'Bookings that fit your routine'] }
  ],
  projects: [
    { title: 'A calmer first appointment', suburb: 'Newtown', type: 'General practice', image: '/images/general-practice-placeholder.svg', before: 'Unsure where to start', after: 'Clear care plan' },
    { title: 'A brighter dental visit', suburb: 'Balmain', type: 'Dental care', image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1000&q=80', before: 'Due for a check-up', after: 'Confident next steps' },
    { title: 'Space to talk', suburb: 'Leichhardt', type: 'Counselling', image: 'https://images.unsplash.com/photo-1573496799515-eebbb63814f2?auto=format&fit=crop&w=1000&q=80', before: 'Feeling overwhelmed', after: 'Supported and heard' },
    { title: 'Back to moving well', suburb: 'Marrickville', type: 'Physiotherapy', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=80', before: 'Limited movement', after: 'Practical progress' }
  ]
};
