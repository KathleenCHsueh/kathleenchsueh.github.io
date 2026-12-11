const asset = (file: string) => `/from-road-to-river/${file}`;

export const fromRoadToRiver = {
  title: "From Road To River",
  subtitle: "Documentary Film (2026)",
  trailer: "ZZ0DdsxJAG0",

  overview:
    "“From Road to River” is a family-friendly, part-animated educational documentary created for IAT 344 at SFU in Fall 2025. Working closely with CityStudio and interviewee Tim Rodgers, the film explores invisible pollution carried by rainwater — specifically 6PPD-quinone — and its impact on Vancouver’s aquatic ecosystems. Focusing on the St. George Rainway, showing how rainwater infrastructure helps manage polluted stormwater and reduce harm to surrounding environments.",

  context: [
    "Purpose & Timeframe: A Main School project for IAT 344 at SFU (Fall 2025), in collaboration with CityStudio",
    "Team: Team of three (working with interviewee Tim Rodgers)",
    "Personal Roles: Director & Point of Contact, Story Writer, Camera Operator, Video Editor, and Sound Designer",
  ],

  tools: [
    { name: "Final Cut Pro", icon: asset("final-cut-pro.png") },
    { name: "Procreate", icon: asset("procreate.png") },
  ],

  storyWriting: {
    heading: "Story Writing & Storyboarding:",
    shotList: asset("shot-list.webp"),
    shotListPages: [
      asset("shot-list-1.webp"),
      asset("shot-list-2.webp"),
      asset("shot-list-3.webp"),
    ],
    paragraphs: [
      "Our team of three brainstormed the overall direction of the film to be an educational, part-animated documentary for people of all ages on 6PPD-quinone and treatment through the St. George Rainway.",
      "Drawing on my background in videography and video editing, I revised the overall storyline based on my team’s research on the topic and interview questions, co-writing the first version of the shotlist (shaping the overall story flow) so my team could move on to storyboarding.",
      "While my team focused on creating the storyboards, I supported them by creating moodboards and communicating filming angles and what I could achieve with my editing skills.",
    ],
  },

  interviewing: {
    heading: "Interviewing & Rough Cut:",
    video: "tklA2mGdUOY",
    still: asset("interview-still.webp"),
    sketch: asset("interview-storyboard.webp"),
    paragraphs: [
      "Personally I had no prior experience with documentary film production I had to overcome the fact that from interview we will not be able to strictly follow what we planned in the shotlist and storyboarding.",
      "As video editor, I had to sort through over 40 minutes of original interview footage with Tim Rodgers and cut it down to under five minutes.",
      "Because of the amount of information we received from Tim Rodgers, I had to rearrange the storyline to fit what came out of the interview, and in-class feedback helped me see what could be further removed or revised.",
    ],
  },

  cinematography: {
    heading: "Cinematography & Film Setting:",
    video: asset("cinematography.mp4"),
    sideShots: [asset("cinematography-1.webp"), asset("cinematography-2.webp")],
    intro:
      "For our documentary, I focused heavily on the contrast between city and nature. As main camera operator, I chose to incorporate extreme close-ups and long shots throughout the film to create visual contrast, and I liked playing with focus within a still shot—which fit the film well by giving weight to the topic without making it too heavy to watch.",
    locations: [1, 2, 3, 4, 5, 6].map((n) => asset(`location-${n}.webp`)),
    outro:
      "Our team also traveled to Chilliwack to film the salmon run because salmon play a major role in our film, but due to weather changes, the salmon season ended earlier than expected, leaving us with footage of salmon at the end of their lifetime rather than a lively salmon run. In post-production, I had to work with that footage instead of the lively run we originally planned.",
  },

  editing: {
    heading: "Video Editing & Sound Design:",
    video: asset("editing.mp4"),
    intro:
      "Video and sound editing is where I took over the final look and story flow with our footage. I utilized as much footage as possible to showcase the city and nature, and how we as humans interact and thrive within them.",
    screenshots: [1, 2, 3].map((n) => asset(`editing-${n}.webp`)),
    tools:
      "I used Final Cut Pro and Procreate to edit the video and create transitions between graphic animation and live footage, and completed all colour grading and sound design within Final Cut Pro.",
    detailShots: [asset("editing-4.webp"), asset("editing-5.webp")],
    timeline: asset("timeline.webp"),
    sound:
      "For sound design, I decided to keep the speaker’s voice clear to create an educational film effect, and used nature and city sounds to capture the audience’s attention and support storytelling through sound.",
  },

  takeaways: {
    image: asset("takeaways.webp"),
    lead: "My overall technical takeaway was having my first interview-based filmmaking experience, where constantly adapting to unexpected answers and situations trained my ability to come up with solutions on the spot.",
    paragraphs: [
      "Through this project, I also gained a lot of soft skills in communicating and reaching out to clients and interviewees — as point of contact, I learned to communicate with a more formal tone while also keeping the conversation light and interesting and getting to know people in different settings.",
      "For future improvement, I would love to practice more of my videography skills; since I have been doing live concert filming, I want more growth in interview framing and still shot setups.",
    ],
  },
};
