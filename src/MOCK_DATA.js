export const MOCK_USER = {
    _id: "1",
    fullName: "John Doe",
    email: "john@cipher.com",
    role: "admin",
    profileImg: "https://ui-avatars.com/api/?name=John+Doe",
    aboutMe: "Full Stack Developer looking to learn and grow.",
    gitHub: "https://github.com/johndoe",
    linkedIn: "https://linkedin.com/in/johndoe",
    faceBook: "https://facebook.com/johndoe",
    twitter: "https://twitter.com/johndoe",
    instagram: "https://instagram.com/johndoe",
    website: "https://johndoe.com",
    highestEducation: "B.Tech Computer Science",
    currentStatus: "Student",
    intrest1: "Web Development",
    intrest2: "Machine Learning",
    intrest3: "Cloud Computing",
    intrest4: "Data Structures",
    followers: [],
    following: []
};

export const MOCK_USERS = [
    MOCK_USER,
    {
        _id: "2",
        fullName: "Jane Smith",
        email: "jane@cipher.com",
        role: "student",
        profileImg: "https://ui-avatars.com/api/?name=Jane+Smith",
        aboutMe: "Aspiring Data Scientist",
        gitHub: "https://github.com/janesmith",
        followers: [MOCK_USER],
        following: []
    },
    {
        _id: "3",
        fullName: "Bob Wilson",
        email: "bob@cipher.com",
        role: "student",
        profileImg: "https://ui-avatars.com/api/?name=Bob+Wilson",
        aboutMe: "Java Enthusiast",
        gitHub: "https://github.com/bobwilson",
        followers: [],
        following: [MOCK_USER]
    }
];

export const MOCK_COURSES = [
    { id: "c1", name: "Introduction to React", description: "Learn the basics of React.js including components, state, and props.", material: "#" },
    { id: "c2", name: "Advanced Node.js", description: "Deep dive into Node.js, Express, and Database integration.", material: "#" },
    { id: "c3", name: "Data Structures & Algorithms", description: "Master DSA with C++ and Java.", material: "#" }
];

export const MOCK_TESTS = [
  {
    id: 't1',
    title: 'React Basics Quiz',
    questions: [
      { question: 'What is a component?', options: ['Function', 'Variable', 'HTML'], answer: 'Function' },
      { question: 'What is state?', options: ['Data', 'Style', 'Markup'], answer: 'Data' }
    ]
  }
];

export const MOCK_CERTIFICATES = [
    { id: 1, course: 'Intro to React', date: new Date().toISOString(), score: 85, url: '#' }
];

export const MOCK_USER_DETAILS = { ...MOCK_USER, aboutMe: 'Passionate developer', gitHub: 'github.com/mock', linkedIn: 'linkedin.com/mock' };
