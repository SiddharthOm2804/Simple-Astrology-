// size 12
const zodiacNames = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces"
];
//Size 30
const compliments = [
  "You have an amazing personality.",
  "Your smile can brighten anyone’s day.",
  "You are more talented than you realize.",
  "People feel comfortable around you.",
  "You have a great sense of humor.",
  "You bring positive energy wherever you go.",
  "Your confidence is inspiring.",
  "You are a very kind-hearted person.",
  "You have a sharp and creative mind.",
  "You make difficult things look easy.",
  "Your presence makes a difference.",
  "You are naturally charming.",
  "You have a beautiful way of thinking.",
  "You are dependable and trustworthy.",
  "Your ideas are always interesting.",
  "You are more talented than you realize.",
  "You have a strong inner strength.",
  "You are appreciated more than you know.",
  "You handle challenges with grace.",
  "You are a quick learner.",
  "You make people feel valued.",
  "You have great leadership qualities.",
  "Your honesty is refreshing.",
  "You are full of potential.",
  "You have a calm and positive aura.",
  "Your creativity stands out.",
  "You are emotionally intelligent.",
  "You bring balance to any situation.",
  "Your dedication is admirable.",
  "You have a warm heart.",
  "You are meant for great things.",
];
// Size 30
const victimCompliments = [
  "You always give your best, even when no one notices.",
  "People often overlook your efforts, but they truly matter.",
  "You do so much for others and rarely get the appreciation you deserve.",
  "Your hard work goes unseen, but it never goes wasted.",
  "You stay strong even when recognition is missing.",
  "You carry more responsibility than people realize.",
  "You help others quietly without expecting praise.",
  "You deserve credit for how much you endure.",
  "You keep going, even when encouragement is absent.",
  "Your efforts are bigger than the appreciation you receive.",
  "You are often taken for granted, yet you remain kind.",
  "You give more than you ever ask for.",
  "People rely on you more than they acknowledge.",
  "You stay loyal even when it isn’t returned.",
  "Your sacrifices are deeper than anyone knows.",
  "You work hard behind the scenes without applause.",
  "You continue to care, even when you feel ignored.",
  "Your patience is tested more than it should be.",
  "You deserve more gratitude than you get.",
  "You show up even when no one shows up for you.",
  "Your strength is quiet but powerful.",
  "You handle disappointment with grace.",
  "You stay humble despite being undervalued.",
  "You keep believing even after being overlooked.",
  "Your effort speaks louder than the recognition you receive.",
  "You stay sincere in a world that often ignores sincerity.",
  "You are stronger than the neglect you face.",
  "You keep giving, even when appreciation is missing.",
  "Your worth is greater than how people treat you.",
  "You deserve to be seen and valued more.",
];
// Size 30
const recommendations = [
  "Trust your instincts more; they rarely lead you wrong.",
  "Take breaks when needed—rest is part of progress.",
  "Focus on consistency rather than perfection.",
  "Learn to say no without feeling guilty.",
  "Give yourself credit for how far you’ve come.",
  "Don’t hesitate to ask for help when needed.",
  "Protect your time and energy carefully.",
  "Follow through on ideas that excite you.",
  "Be patient with your own growth.",
  "Choose peace over unnecessary arguments.",
  "Work quietly and let results speak.",
  "Invest more time in things that truly matter to you.",
  "Let go of what you cannot control.",
  "Believe in your ability to figure things out.",
  "Surround yourself with people who support you.",
  "Take small steps toward big goals.",
  "Listen more to yourself and less to doubts.",
  "Accept change as part of your journey.",
  "Be kind to yourself on difficult days.",
  "Trust the process, even when it feels slow.",
  "Don’t compare your path with others.",
  "Spend time improving skills you value.",
  "Express your thoughts clearly and calmly.",
  "Keep your long-term vision in mind.",
  "Value progress, not just outcomes.",
  "Stay grounded during both success and failure.",
  "Focus on what you can improve today.",
  "Allow yourself to grow at your own pace.",
  "Maintain balance between work and personal life.",
  "Take care of your mental and emotional well-being."
];
//Size 30
const futurePredictions = [
  "A positive change is approaching in your life.",
  "New opportunities will open up sooner than you expect.",
  "Your efforts will start showing results in the near future.",
  "A meaningful conversation will bring clarity.",
  "Financial stability will gradually improve.",
  "You will gain confidence in an important decision.",
  "Someone will appreciate your efforts more openly.",
  "A small risk may lead to a rewarding outcome.",
  "You will feel more balanced and focused ahead.",
  "A new connection could influence your path positively.",
  "Your patience will be tested but rewarded.",
  "Growth will come through learning and adaptation.",
  "An old problem will find a simple solution.",
  "You will discover strength you didn’t know you had.",
  "Creative ideas will bring progress.",
  "A calm phase will replace recent stress.",
  "Your hard work will not go unnoticed.",
  "You may receive helpful advice at the right time.",
  "Confidence will help you overcome hesitation.",
  "A decision you make will shape upcoming success.",
  "Positive energy will surround your personal life.",
  "You will feel motivated to start something new.",
  "Past efforts will support future stability.",
  "Clarity will replace confusion soon.",
  "Your persistence will attract opportunities.",
  "You will find support when you need it most.",
  "A gradual improvement in health and mindset is indicated.",
  "Your focus will sharpen in the coming period.",
  "A long-term plan will begin to take shape.",
  "Optimism will guide you toward better outcomes."
];
const form = document.getElementById('astroForm');
form.addEventListener('submit',(event)=>{
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const surname = document.getElementById('surname').value;
    const Day = Number(document.getElementById('day').value);
    const month  = Number(document.getElementById('month').value);
    const Year = Number(document.getElementById('year').value);

    const result = document.getElementById('result');

    const First = `Hello ${name} ${surname} 🌟`;
    const Second = `Your Zodiac Sign is ${zodiacNames[month-1]}`;
    const Third = compliments[Day-1];

    let index = Math.floor(Math.random()*30);
    const Fourth = victimCompliments[index];
    
    index = (name.length * surname.length * Year)%30;
    const Fifth = `Our Recommendation For You : ${recommendations[index]}`;

    index = (Day*month*Year)%30;
    const Sixth = `Your Future Prediction Is : ${futurePredictions[index]}`;

    result.innerText = `${First} ${Second} ${Third} ${Fourth} ${Fifth} ${Sixth}`;

    document.getElementById("result").style.display = "block";
});