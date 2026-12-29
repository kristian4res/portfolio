export interface FeaturedItem {
  id: number
  title: string
  content: string
  link: string
}

export const featuredItems: FeaturedItem[] = [
  {
    id: 1,
    title: 'Solstice',
    content:
      'A mock travel booking platform using React, React-Router, TailwindCSS and Firebase. Developed as part of a user-centred development university course, although not perfect, the design is largely based on fundamental human-computer interaction and UI/UX principles and UI/UX, and was facilitated using the Design Sprint methodology.',
    link: 'https://github.com/kristian4res/ucwd-solstice',
  },
  {
    id: 2,
    title: 'Tickethund',
    content:
      'Scalable ticket marketplace built on microservices architecture. A course and project I worked on in my spare time, which introduced me to key system design concepts and industry-standard patterns.',
    link: 'https://github.com/kristian4res/tickethund-project',
  },
  {
    id: 3,
    title: 'A big milestone to cap of 2024',
    content:
      'I passed the GCP Associate Cloud Engineer certification exam at the end of 2024, which was another big milestone next to graduating university.',
    link: 'https://www.linkedin.com/posts/kristian4res_associate-cloud-engineer-certification-was-activity-7280002842029961216-DqgX?utm_source=share&utm_medium=member_desktop',
  },
  {
    id: 4,
    title: 'How to pass the GCP Associate Cloud Engineer certification exam in a month',
    content:
      'In December 2024, I studied and passed the GCP Associate Cloud Engineer certification exam. This is a step-by-step guide on how I did it.',
    link: 'https://a-developers-journal.hashnode.dev/how-to-pass-the-gcp-associate-cloud-engineer-certification-exam-in-a-month',
  },
  {
    id: 5,
    title: 'Climbing Movement Analysis',
    content:
      "React Native mobile app using TensorFlow's pose detection models to analyse climbing movements. This is an artefact I develop for my university dissertation on helping climbers improve their performance through computer vision assisted movement analysis.",
    link: 'https://github.com/kristian4res/climbing-movement-analysis-app',
  },
  {
    id: 6,
    title: 'Regalia',
    content:
      'Mock e-commerce clothing application using React, Redux, Firebase, and Stripe API for payments.',
    link: 'https://github.com/kristian4res/regalia',
  },
  {
    id: 7,
    title: 'Parcel Delivery Module',
    content:
      'Microservices module for managing parcel delivery for a mock large enterprise. Solely architected and developed this as part of a university group project.',
    link: 'https://github.com/kristian4res/parcel-delivery-module',
  },
  {
    id: 8,
    title: 'Noteworthy',
    content:
      'Kanban board for project and task management based on the principles of Deep Work (by Cal Newport) and the Eisenhower Matrix. One of my very first open projects that introduced me to the fundamentals of programming.',
    link: 'https://github.com/kristian4res/noteworthy-io',
  },
]
