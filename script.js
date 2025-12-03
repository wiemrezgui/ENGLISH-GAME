const students = [
    { name: "Assma Berkaya", choice: "Truth", question: "What is one belief you've held about yourself that you recently realized was limiting your growth, and how are you changing it?" },
    { name: "Tasnime Khelil", choice: "Dare", question: "send a message to someone who has positively influenced your personal growth." },
    { name: "Safa Douma", choice: "Truth", question: "Have you ever failed at something but learned an important lesson from it?" },
    { name: "Shadha Ammar", choice: "Truth", question: "What's a personal practice you've done that helped you confront your inner thoughts and led to meaningful self-reflection?" },
    { name: "Siwar Meryehi", choice: "Truth", question: "If you could remove one fear that’s holding you back right now, which one would it be — and what would you do immediately if that fear no longer existed?" },
    { name: "Eya Sari", choice: "Truth", question: "What part of yourself are you currently discovering or learning to accept — and how is that shaping the person you’re becoming?" },
    { name: "Achref Tlili", choice: "Truth", question: "If you could take away all expectations from others (family, society, even yourself) what do you think you’d truly want to do with your life?" },
    { name: "Ahmed Dachraoui", choice: "Truth", question: "What does self-discipline mean to you, and how do you practice it?" },
    { name: "Ahmed Dogez", choice: "Truth", question: "what belief about yourself no longer serves you, and what new perspective are you adopting?" },
    { name: "Amir Ben Rezgui", choice: "Truth", question: "What’s a moment you felt proud of yourself ?" },
    { name: "Wiem Rezgui", choice: "Truth", question: "What's something you're currently working on improving?" },
    { name: "Zeineb Zarrouk", choice: "Dare", question: "Share a piece of advice you'd give to your younger self." },
    { name: "Imen Miladi", choice: "Truth", question: "What is one habit you know is holding you back, and why haven't you changed it yet?" },
    { name: "Maher Ayachi", choice: "Truth", question: "What personal development lessons have you learned from taking on challenges where you didn’t have all the answers at the beginning?" },
    { name: "Maher Bouchrara", choice: "Dare", question: "Record a 15-second video looking yourself in the eyes and saying: \"You deserve good things, and you’re more capable than you think, King!\"" },
    { name: "Belhsan Sehli", choice: "Dare", question: "Do a “power pose” for 20 seconds and say, “I can achieve anything!”" },
    { name: "Chiheb Ellefi", choice: "Truth", question: "What’s a personal realization that quietly changed the way you choose the people you keep in your life?" },
    { name: "Rayen Fehri", choice: "Truth", question: "If your future self could warn you about one mistake you're making today, what would it be?" },
    { name: "Hadir Ben Khalfallah", choice: "Truth", question: "What's something new you'd like to try this year?" },
    { name: "Ibtihel Khemili", choice: "Truth", question: "how do you define success?" },
    { name: "Youssef Bey", choice: "Truth", question: "The importance of setting small goals to improve daily life?" },
    { name: "Wajd Harrar", choice: "Truth", question: "Think of a project you worked on within the last year. What would you do differently if you did it again?" },
    { name: "Mariem Bouchendira", choice: "Truth", question: "What's a compliment you've received that you didn't believe at the time — but now realize might be true?" },
    { name: "Mohamed Iheb Haddad", choice: "Truth", question: "How would you describe patience, and what daily habits strengthen it under pressure?​" },
    { name: "Oussama Souidi", choice: "Dare", question: "Stand up and introduce yourself as if you are a CEO of a big company" },
    { name: "Oussama Arfaoui", choice: "Truth", question: "What is the biggest distraction that steals your time and energy?" },
    { name: "Saifeddine Trabelsi", choice: "Truth", question: "What aspect of your old disciplined self disappeared over time, and what made you regain it?" },
    { name: "Hala Kallala", choice: "Truth", question: "What does “personal confidence” mean to you, and how do you build it?" },
    { name: "Nermine Charfeddine", choice: "Dare", question: "Draw a diagram of your ideal “personal development system architecture.” " },
    { name: "Aimen Abbassi", choice: "Dare", question: "Describe your perfect day of personal development." },
    { name: "Mohammed Amine Ben Ghorbal", choice: "Truth", question: "what is a quote that changed you for the better ?" },
    { name: "Hedi Cherni", choice: "Dare", question: "Share how you deal with setbacks." },
    { name: "Baha Farhati", choice: "Truth", question: "If you weren’t an IT engineer, what other career would you choose?" },
    { name: "Sabrine Ellough", choice: "Truth", question: "What’s a negative pattern you are trying to break, and how can you change it?" },
    { name: "Malak Ben Mabrouk", choice: "Dare", question: "Give a 2-minute solo motivational speech about personal growth" },
    { name: "Hazem Ben Madhi", choice: "Truth", question: "What’s one habit you want to improve to become a better version of yourself?" },
];

let availableStudents = [...students];
let answeredStudents = [];

function startGame() {
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('gameScreen').classList.add('active');
    nextRound();
}

function nextRound() {
    if (availableStudents.length === 0) {
        document.getElementById('gameScreen').classList.remove('active');
        document.getElementById('completeScreen').classList.add('active');
        return;
    }

    // Pick answerer from available students (who haven't answered yet)
    const answererIndex = Math.floor(Math.random() * availableStudents.length);
    const answerer = availableStudents[answererIndex];

    // Pick asker from ALL students EXCEPT the answerer
    const possibleAskers = students.filter(s => s.name !== answerer.name);
    const askerIndex = Math.floor(Math.random() * possibleAskers.length);
    const asker = possibleAskers[askerIndex];

    document.getElementById('askerName').textContent = asker.name;
    document.getElementById('answererName').textContent = answerer.name;
    document.getElementById('choice').textContent = answerer.choice;
    document.getElementById('question').textContent = answerer.question;

    // Remove only the answerer from available students
    availableStudents.splice(answererIndex, 1);
    answeredStudents.push(answerer);

    const progress = answeredStudents.length;
    const total = students.length;
    const percentage = (progress / total) * 100;

    document.getElementById('progressText').textContent = `${progress} / ${total}`;
    document.getElementById('progressFill').style.width = `${percentage}%`;
}

function restartGame() {
    availableStudents = [...students];
    answeredStudents = [];
    document.getElementById('completeScreen').classList.remove('active');
    document.getElementById('welcomeScreen').style.display = 'block';
}